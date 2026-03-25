const path = require("path")
const { spawn, exec } = require("child_process")
const http = require("http")
const fs = require("fs")

let backendProcess = null
let backendReady = false
let frontendProcess = null
let backendRetries = 0
const MAX_RETRIES = 3

// -------------------------
// 🧠 Detectar ambiente
// -------------------------
function isDev(app) {
  return !app.isPackaged
}

// -------------------------
// 🌱 Carregar .env
// -------------------------
function loadEnv(app) {
  const dotenv = require("dotenv")

  const envPath = isDev(app)
    ? path.join(__dirname, "../.env")
    : path.join(process.resourcesPath, ".env")

  console.log("🌱 Carregando .env de:", envPath)

  dotenv.config({ path: envPath })
}

// -------------------------
// 🌐 Variáveis
// -------------------------
function getEnv() {
  return {
    BACKEND_URL: process.env.BACKEND_URL,
    FRONTEND_URL: process.env.FRONTEND_URL,
    BACKEND_TIMEOUT: Number(process.env.BACKEND_TIMEOUT || 60000),
  }
}

// -------------------------
// 💀 Kill backend
// -------------------------
function killBackendProcess() {
  if (!backendProcess) return

  console.log("💀 Matando backend...")

  try {
    if (backendProcess.pid) {
      exec(`taskkill /PID ${backendProcess.pid} /F /T`)
    } else {
      backendProcess.kill()
    }
  } catch (err) {
    console.error("Erro ao matar backend:", err)
  }

  backendProcess = null
  backendReady = false
}

// -------------------------
// 💀 Kill frontend
// -------------------------
function killFrontendProcess() {
  if (!frontendProcess) return

  console.log("💀 Matando frontend...")

  try {
    frontendProcess.kill()
  } catch (err) {
    console.error("Erro ao matar frontend:", err)
  }

  frontendProcess = null
}

// -------------------------
// ⏳ Esperar backend
// -------------------------
function waitForServerBackend(url, timeout = 60000, interval = 1000) {
  const start = Date.now()

  return new Promise((resolve, reject) => {
    function check() {
      const req = http.get(url, (res) => {
        if (res.statusCode === 200) {
          resolve(true)
        } else {
          retry()
        }
      })

      req.on("error", retry)
      req.end()
    }

    function retry() {
      if (Date.now() - start > timeout) {
        reject(new Error("Timeout esperando servidor: " + url))
      } else {
        setTimeout(check, interval)
      }
    }

    check()
  })
}

// -------------------------
// ⏳ Esperar frontend
// -------------------------
function waitForServerFrontend(url, timeout = 60000, interval = 1000) {
  const start = Date.now()

  return new Promise((resolve, reject) => {
    function check() {
      const req = http.get(url, (res) => {
        if (res.statusCode >= 200 && res.statusCode < 500) {
          resolve(true)
        } else {
          retry()
        }
      })

      req.on("error", retry)
      req.end()
    }

    function retry() {
      if (Date.now() - start > timeout) {
        reject(new Error("Timeout esperando servidor: " + url))
      } else {
        setTimeout(check, interval)
      }
    }

    check()
  })
}

// -------------------------
// 🚀 Backend
// -------------------------
function startBackend(app) {
  const { BACKEND_URL, BACKEND_TIMEOUT } = getEnv()

  return new Promise((resolve, reject) => {
    try {
      const backendPath = isDev(app)
        ? path.join(__dirname, "../backend/dist/main.exe")
        : path.join(process.resourcesPath, "backend", "dist", "main.exe")

      console.log("📦 Backend path:", backendPath)
      console.log("📁 Existe?", fs.existsSync(backendPath))

      if (!fs.existsSync(backendPath)) {
        return reject(new Error("❌ Backend não encontrado: " + backendPath))
      }

      const backendDir = path.dirname(backendPath)

      backendProcess = spawn(backendPath, [], {
        cwd: backendDir,
        shell: false,
        env: { ...process.env }
      })

      backendProcess.stdout?.on("data", (data) => {
        console.log("🟢 Backend:", data.toString())
      })

      backendProcess.stderr?.on("data", (data) => {
        console.error("🔴 Backend erro:", data.toString())
      })

      backendProcess.on("exit", (code) => {
        console.error("💥 Backend terminou com código:", code)
        backendReady = false
      })

      waitForServerBackend(BACKEND_URL, BACKEND_TIMEOUT)
        .then(() => {
          backendReady = true
          backendRetries = 0
          console.log("✅ Backend pronto")
        })
        .catch((err) => {
          console.error("❌ Backend não respondeu:", err.message)
          killBackendProcess()

          if (backendRetries >= MAX_RETRIES) {
            console.error("💀 Backend falhou definitivamente.")
            return
          }

          backendRetries++
          console.log(`🔄 Tentando reiniciar backend (${backendRetries}/${MAX_RETRIES})...`)

          setTimeout(() => startBackend(app), 3000)
        })

      resolve()

    } catch (err) {
      reject(err)
    }
  })
}

// -------------------------
// 🌐 Frontend
// -------------------------
async function startFrontend(app) {
  const { FRONTEND_URL } = getEnv()

  console.log("🚀 Iniciando frontend...")

  const frontendPath = isDev(app)
    ? path.join(__dirname, "../frontend")
    : path.join(process.resourcesPath, "frontend")

  // 🔥 DEV
  if (isDev(app)) {
    console.log("🧪 Frontend em DEV...")

    frontendProcess = spawn("npm", ["run", "dev"], {
      cwd: frontendPath,
      shell: true
    })

  } else {
    // 🔥 PRODUÇÃO
    const serverFile = path.join(frontendPath, "server.js")

    console.log("📁 Frontend path:", frontendPath)
    console.log("📁 server.js existe?", fs.existsSync(serverFile))

    if (!fs.existsSync(serverFile)) {
      throw new Error("❌ server.js não encontrado")
    }

    frontendProcess = spawn(process.execPath, [serverFile], {
      cwd: frontendPath,
      stdio: "pipe"
    })
  }

  frontendProcess.stdout.on("data", (data) => {
    console.log("🌐 Frontend:", data.toString())
  })

  frontendProcess.stderr.on("data", (data) => {
    console.error("🔴 Frontend erro:", data.toString())
  })

  frontendProcess.on("exit", (code) => {
    console.error("💥 Frontend terminou com código:", code)
  })

  await waitForServerFrontend(FRONTEND_URL)

  console.log("✅ Frontend pronto")
}

// -------------------------
// 🚀 Start geral
// -------------------------
async function startServer(app) {
  loadEnv(app)

  await startBackend(app)
  await startFrontend(app)

  console.log("🧠 App iniciado")
}

// -------------------------
function isBackendReady() {
  return backendReady
}

// -------------------------
function stopServer() {
  killBackendProcess()
  killFrontendProcess()
}

module.exports = {
  startServer,
  stopServer,
  isBackendReady,
}