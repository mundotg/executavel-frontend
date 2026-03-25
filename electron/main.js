const { app, BrowserWindow } = require("electron");
const { exec } = require("child_process");
const { startServer, stopServer } = require("./server");

let mainWindow;

// -------------------------
// 🧠 Detectar ambiente
// -------------------------
function isDev() {
  return !app.isPackaged;
}

// -------------------------
// 💀 Matar porta (mais seguro)
// -------------------------
function killPort(port) {
  return new Promise((resolve) => {
    exec(`netstat -ano | findstr :${port}`, (err, stdout) => {
      if (!stdout) return resolve();

      const lines = stdout.split("\n");

      const pids = new Set();

      lines.forEach((line) => {
        const parts = line.trim().split(/\s+/);
        const pid = parts[parts.length - 1];

        if (pid && pid !== "0") {
          pids.add(pid);
        }
      });

      if (pids.size === 0) return resolve();

      console.log(`💀 Matando processos na porta ${port}:`, [...pids]);

      pids.forEach((pid) => {
        exec(`taskkill /PID ${pid} /F`);
      });

      resolve();
    });
  });
}

// -------------------------
// 💥 Proteção global
// -------------------------
process.on("uncaughtException", (error) => {
  console.error("💥 Uncaught Exception:", error);
});

process.on("unhandledRejection", (reason) => {
  console.error("💥 Unhandled Rejection:", reason);
});

// -------------------------
// 🪟 Criar janela
// -------------------------
function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    show: false,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
    },
  });

  const url = "http://localhost:3000";

  console.log("🌐 Carregando:", url);

  mainWindow.loadURL(url);

  mainWindow.once("ready-to-show", () => {
    mainWindow.show();
  });

  // 🔥 DevTools só em DEV
  if (isDev()) {
    mainWindow.webContents.openDevTools();
  }
}

// -------------------------
// 🚀 App start
// -------------------------
app.whenReady().then(async () => {
  try {
    console.log("🚀 App iniciado");

    // 🔥 limpa portas antes de iniciar
    await killPort(8000);
    await killPort(3000);

    // 🚀 inicia backend + frontend
    await startServer(app);

    // ⏳ pequeno delay pra estabilizar (evita race condition)
    await new Promise((r) => setTimeout(r, 1000));

    createWindow();

  } catch (err) {
    console.error("💥 Erro ao iniciar app:", err);
    app.quit();
  }
});

// -------------------------
// 🧹 Cleanup
// -------------------------
app.on("window-all-closed", () => {
  stopServer();

  if (process.platform !== "darwin") {
    app.quit();
  }
});