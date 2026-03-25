(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/app/services/metadata_DB.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "clearCache",
    ()=>clearCache,
    "default",
    ()=>__TURBOPACK__default__export__,
    "fetchCacheInfo",
    ()=>fetchCacheInfo,
    "fetchHealthCheck",
    ()=>fetchHealthCheck,
    "fetchStructure",
    ()=>fetchStructure,
    "fetchStructures",
    ()=>fetchStructures,
    "fetchSyncMetadata",
    ()=>fetchSyncMetadata,
    "fetchTableCount",
    ()=>fetchTableCount,
    "fetchTableCountsStream",
    ()=>fetchTableCountsStream,
    "fetchTableStatistics",
    ()=>fetchTableStatistics,
    "fetchTables",
    ()=>fetchTables,
    "fetchTablesWithCount",
    ()=>fetchTablesWithCount
]);
// services/databaseService.ts
var __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$axioCuston$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/context/axioCuston.ts [app-client] (ecmascript)");
;
const fetchTables = async ()=>{
    const { data } = await __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$axioCuston$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get("/consu/tables", {
        withCredentials: true,
        timeout: 65000
    });
    return data?.data ?? [];
};
const fetchStructures = async ()=>{
    const { data } = await __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$axioCuston$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get("/consu/structures", {
        withCredentials: true,
        timeout: 65000
    });
    return data?.data ?? [];
};
const fetchStructure = async (tableName)=>{
    const { data } = await __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$axioCuston$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get(`/consu/structures/${tableName}`, {
        withCredentials: true,
        timeout: 65000
    });
    return data?.data ?? null;
};
const fetchTableCount = async (tableName)=>{
    const { data } = await __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$axioCuston$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get(`/consu/table/${tableName}/count`, {
        withCredentials: true,
        timeout: 65000
    });
    return data?.data ?? -1;
};
const fetchSyncMetadata = async ()=>{
    const { data } = await __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$axioCuston$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get("/consu/sync", {
        withCredentials: true,
        timeout: 65000
    });
    if (!data.success || !data.data) {
        throw new Error(data.error || "Erro ao sincronizar metadados.");
    }
    return data.data;
};
const fetchTablesWithCount = async ()=>{
    const { data } = await __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$axioCuston$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get("/consu/tables-with-count", {
        withCredentials: true
    });
    return data?.data ?? [];
};
const fetchTableCountsStream = async ()=>{
    try {
        const response = await fetch('/api/consu/stream/tables/counts', {
            credentials: 'include'
        });
        if (!response.body) {
            throw new Error('No response body');
        }
        return response.body;
    } catch (error) {
        console.error('Erro no stream de contagens:', error);
        return null;
    }
};
const clearCache = async ()=>{
    const { data } = await __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$axioCuston$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].post("/consu/cache/clear", {}, {
        withCredentials: true
    });
    if (!data.success || !data.data) {
        throw new Error(data.error || "Erro ao limpar cache.");
    }
    return data.data;
};
const fetchCacheInfo = async ()=>{
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data } = await __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$axioCuston$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get("/consu/cache/info", {
        withCredentials: true
    });
    return data?.data ?? {};
};
const fetchHealthCheck = async ()=>{
    const { data } = await __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$axioCuston$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get("/consu/health", {
        withCredentials: true
    });
    if (!data.success || !data.data) {
        throw new Error(data.error || "Erro no health check.");
    }
    return data.data;
};
const fetchTableStatistics = async (tableName)=>{
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data } = await __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$axioCuston$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get(`/consu/table/${tableName}/statistics`, {
        withCredentials: true
    });
    return data?.data ?? {};
};
/**
 * Busca informações de schema de uma tabela.
 */ // eslint-disable-next-line @typescript-eslint/no-explicit-any
const fetchTableSchema = async (tableName)=>{
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data } = await __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$axioCuston$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get(`/consu/table/${tableName}/schema`, {
        withCredentials: true
    });
    return data?.data ?? {};
};
// Serviços avançados para gerenciamento de estruturas
/**
 * Cria uma nova estrutura de tabela.
 */ // eslint-disable-next-line @typescript-eslint/no-explicit-any
const createStructure = async (structureData)=>{
    const { data } = await __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$axioCuston$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].post("/consu/structures", structureData, {
        withCredentials: true
    });
    if (!data.success || !data.data) {
        throw new Error(data.error || "Erro ao criar estrutura.");
    }
    return data.data;
};
/**
 * Atualiza uma estrutura de tabela existente.
 */ // eslint-disable-next-line @typescript-eslint/no-explicit-any
const updateStructure = async (structureId, structureData)=>{
    const { data } = await __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$axioCuston$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].put(`/consu/structures/${structureId}`, structureData, {
        withCredentials: true
    });
    if (!data.success || !data.data) {
        throw new Error(data.error || "Erro ao atualizar estrutura.");
    }
    return data.data;
};
/**
 * Deleta uma estrutura de tabela.
 */ const deleteStructure = async (structureId)=>{
    const { data } = await __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$axioCuston$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].delete(`/consu/structures/${structureId}`, {
        withCredentials: true
    });
    if (!data.success) {
        throw new Error(data.error || "Erro ao deletar estrutura.");
    }
};
// Serviços para campos (fields)
/**
 * Adiciona um campo a uma estrutura existente.
 */ // eslint-disable-next-line @typescript-eslint/no-explicit-any
const addFieldToStructure = async (structureId, fieldData)=>{
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data } = await __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$axioCuston$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].post(`/consu/structures/${structureId}/fields`, fieldData, {
        withCredentials: true
    });
    if (!data.success || !data.data) {
        throw new Error(data.error || "Erro ao adicionar campo.");
    }
    return data.data;
};
/**
 * Atualiza um campo específico.
 */ // eslint-disable-next-line @typescript-eslint/no-explicit-any
const updateField = async (structureId, fieldId, fieldData)=>{
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data } = await __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$axioCuston$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].put(`/consu/structures/${structureId}/fields/${fieldId}`, fieldData, {
        withCredentials: true
    });
    if (!data.success || !data.data) {
        throw new Error(data.error || "Erro ao atualizar campo.");
    }
    return data.data;
};
/**
 * Remove um campo de uma estrutura.
 */ const removeField = async (structureId, fieldId)=>{
    const { data } = await __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$axioCuston$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].delete(`/consu/structures/${structureId}/fields/${fieldId}`, {
        withCredentials: true
    });
    if (!data.success) {
        throw new Error(data.error || "Erro ao remover campo.");
    }
};
const __TURBOPACK__default__export__ = {
    fetchTables,
    fetchStructures,
    fetchStructure,
    fetchTableCount,
    fetchSyncMetadata,
    fetchTablesWithCount,
    fetchTableCountsStream,
    clearCache,
    fetchCacheInfo,
    fetchHealthCheck,
    fetchTableStatistics,
    fetchTableSchema,
    createStructure,
    updateStructure,
    deleteStructure,
    addFieldToStructure,
    updateField,
    removeField
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/services/useFetch.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useFetch",
    ()=>useFetch
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$axioCuston$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/context/axioCuston.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
function useFetch(url, options) {
    _s();
    const { initialData, autoFetch = true, method = "GET", body, config } = options || {};
    const [data, setData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialData ?? null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(autoFetch);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const fetchData = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useFetch.useCallback[fetchData]": async (overrideOptions)=>{
            if (!url) return;
            setLoading(true);
            setError(null);
            try {
                const finalMethod = overrideOptions?.method ?? method;
                const finalBody = overrideOptions?.body ?? body;
                const finalConfig = {
                    ...config || {},
                    ...overrideOptions?.config || {}
                };
                let res;
                switch(finalMethod){
                    case "POST":
                        res = await __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$axioCuston$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].post(url, finalBody, finalConfig);
                        break;
                    case "PUT":
                        res = await __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$axioCuston$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].put(url, finalBody, finalConfig);
                        break;
                    case "PATCH":
                        res = await __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$axioCuston$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].patch(url, finalBody, finalConfig);
                        break;
                    case "DELETE":
                        res = await __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$axioCuston$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].delete(url, finalConfig);
                        break;
                    default:
                        res = await __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$axioCuston$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get(url, finalConfig);
                        break;
                }
                setData(res.data);
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            } catch (err) {
                if (err.response) {
                    setError(new Error(`Erro HTTP: ${err.response.status} - ${err.response.statusText}`));
                } else if (err.request) {
                    setError(new Error("Sem resposta do servidor."));
                } else {
                    setError(err instanceof Error ? err : new Error("Erro desconhecido"));
                }
            } finally{
                setLoading(false);
            }
        }
    }["useFetch.useCallback[fetchData]"], [
        url,
        method,
        body,
        config
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useFetch.useEffect": ()=>{
            if (autoFetch) {
                fetchData();
            }
        }
    }["useFetch.useEffect"], [
        fetchData,
        autoFetch
    ]);
    return {
        data,
        loading,
        error,
        refetch: fetchData
    };
}
_s(useFetch, "rPlGSS5HCDmm0dq/aOcsX0/KMJE=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/services/index.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "exportToCSV",
    ()=>exportToCSV,
    "extrairTipoBase",
    ()=>extrairTipoBase,
    "getOperatorsForType",
    ()=>getOperatorsForType,
    "mapColumnTypeToDbType",
    ()=>mapColumnTypeToDbType
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$constant$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/constant/index.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$types$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/types/index.ts [app-client] (ecmascript)");
;
;
const exportToCSV = (columns, tableName)=>{
    const headers = [
        'Nome',
        'Tipo',
        'Chave Primária',
        'Aceita NULL',
        'Valor Padrão',
        'Valores ENUM'
    ];
    const rows = columns.map((col)=>[
            col.nome,
            col.tipo,
            col.is_primary_key ? 'Sim' : 'Não',
            col.is_nullable ? 'Sim' : 'Não',
            col.default || '',
            col.enum_valores_encontrados?.join(', ') || ''
        ]);
    const csvContent = [
        headers,
        ...rows
    ].map((row)=>row.map((cell)=>`"${cell}"`).join(',')).join('\n');
    const blob = new Blob([
        csvContent
    ], {
        type: 'text/csv;charset=utf-8;'
    });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${tableName}_colunas.csv`;
    link.click();
};
function extrairTipoBase(tipo) {
    return tipo.split('(')[0].trim().toLowerCase();
}
function mapColumnTypeToDbType(columnType) {
    const type = columnType?.toLowerCase() || '';
    if (type.includes('timestamp')) return __TURBOPACK__imported__module__$5b$project$5d2f$types$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DatabaseType"].TIMESTAMP;
    if (type.includes('datetime')) return __TURBOPACK__imported__module__$5b$project$5d2f$types$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DatabaseType"].DATETIME;
    if (type.includes('date')) return __TURBOPACK__imported__module__$5b$project$5d2f$types$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DatabaseType"].DATE;
    if (type.includes('varchar') || type.includes('char')) return __TURBOPACK__imported__module__$5b$project$5d2f$types$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DatabaseType"].VARCHAR;
    if (type.includes('text')) return __TURBOPACK__imported__module__$5b$project$5d2f$types$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DatabaseType"].TEXT;
    return __TURBOPACK__imported__module__$5b$project$5d2f$types$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DatabaseType"].DATE; // fallback padrão
}
function getOperatorsForType(rawType, is_nullable) {
    const type = rawType.toLowerCase();
    const isText = [
        'varchar',
        'char',
        'text',
        'string',
        'nchar',
        'nvarchar',
        'tinytext',
        'mediumtext',
        'longtext'
    ].some((t)=>type.includes(t));
    const isNumber = [
        'int',
        'integer',
        'bigint',
        'smallint',
        'tinyint',
        'mediumint',
        'decimal',
        'numeric',
        'double',
        'float',
        'real',
        'money',
        'smallmoney'
    ].some((t)=>type.includes(t));
    const isDate = [
        'date',
        'datetime',
        'timestamp',
        'time',
        'year'
    ].some((t)=>type.includes(t));
    const isBoolean = [
        'boolean',
        'bit',
        'tinyint(1)'
    ].some((t)=>type.includes(t));
    const isEnum = type.includes('enum');
    function addNullableOps(ops) {
        if (is_nullable) {
            return [
                ...ops,
                ...__TURBOPACK__imported__module__$5b$project$5d2f$constant$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["operators"].filter((op)=>[
                        'IS NULL',
                        'IS NOT NULL'
                    ].includes(op.value))
            ];
        }
        return ops;
    }
    // console.log(isNumber,isText,isDate,isBoolean,isEnum)
    if (isBoolean) {
        return addNullableOps(__TURBOPACK__imported__module__$5b$project$5d2f$constant$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["operators"].filter((op)=>[
                '=',
                '!='
            ].includes(op.value)));
    }
    if (isNumber) {
        return addNullableOps(__TURBOPACK__imported__module__$5b$project$5d2f$constant$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["operators"].filter((op)=>[
                '=',
                '!=',
                '>',
                '<',
                '>=',
                '<=',
                'Não Contém',
                'Contém',
                'IN',
                'NOT IN',
                'Entre'
            ].includes(op.value)));
    }
    if (isDate) {
        return addNullableOps(__TURBOPACK__imported__module__$5b$project$5d2f$constant$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["operators"].filter((op)=>[
                '=',
                '!=',
                '>=',
                '<=',
                'Não Contém',
                'Contém',
                'Antes de',
                'Depois de',
                'Entre',
                'IN',
                'NOT IN'
            ].includes(op.value)));
    }
    if (isText || isEnum) {
        return addNullableOps(__TURBOPACK__imported__module__$5b$project$5d2f$constant$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["operators"].filter((op)=>[
                '=',
                '!=',
                'Não Contém',
                'Contém',
                'IN',
                'NOT IN'
            ].includes(op.value)));
    }
    // fallback: todos
    return addNullableOps(__TURBOPACK__imported__module__$5b$project$5d2f$constant$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["operators"].filter((op)=>[
            '=',
            '!=',
            '>',
            '<',
            '>=',
            '<=',
            'Não Contém',
            'Contém'
        ].includes(op.value)));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/services/useRelatorio.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useRelatorioAvancado",
    ()=>useRelatorioAvancado
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$useRelatorio$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/hook/useRelatorio.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
const useRelatorioAvancado = ()=>{
    _s();
    const [cancelarController, setCancelarController] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [tempoEstimado, setTempoEstimado] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [dadosRelatorio, setDadosRelatorio] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        totalItens: 0
    });
    const relatorioBase = (0, __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$useRelatorio$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRelatorio"])();
    const cancelarGeracao = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useRelatorioAvancado.useCallback[cancelarGeracao]": ()=>{
            if (cancelarController) {
                cancelarController.abort();
                setCancelarController(null);
                relatorioBase.reset();
                console.info('🚫 Geração de relatório cancelada pelo usuário.');
            }
        }
    }["useRelatorioAvancado.useCallback[cancelarGeracao]"], [
        cancelarController,
        relatorioBase
    ]);
    const gerarRelatorioAvancado = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useRelatorioAvancado.useCallback[gerarRelatorioAvancado]": async (payload)=>{
            const controller = new AbortController();
            setCancelarController(controller);
            // Detecta total de itens dinamicamente
            const body = payload.body;
            const totalItens = Array.isArray(body) ? body.length : typeof body === 'object' ? Object.keys(body || {}).length : 1;
            setDadosRelatorio({
                "useRelatorioAvancado.useCallback[gerarRelatorioAvancado]": (prev)=>({
                        ...prev,
                        totalItens
                    })
            }["useRelatorioAvancado.useCallback[gerarRelatorioAvancado]"]);
            // Tempo estimado adaptável conforme tamanho do payload
            const estimativa = Math.max(5, totalItens * 1.5);
            setTempoEstimado(estimativa);
            const start = performance.now();
            try {
                await relatorioBase.gerarRelatorio(payload);
                const end = performance.now();
                const duracaoSegundos = Number(((end - start) / 1000).toFixed(2));
                setDadosRelatorio({
                    totalItens,
                    geradoEm: new Date(),
                    duracaoSegundos,
                    tamanhoArquivo: `${Math.max(1, Math.round(totalItens * 0.2))} MB`
                });
                console.info(`✅ Relatório gerado com sucesso em ${duracaoSegundos}s`);
            } catch (err) {
                if (controller.signal.aborted) {
                    console.warn('⚠️ Geração de relatório foi cancelada.');
                } else {
                    console.error('❌ Erro ao gerar relatório:', err);
                }
            } finally{
                setCancelarController(null);
                setTempoEstimado(0);
            }
        }
    }["useRelatorioAvancado.useCallback[gerarRelatorioAvancado]"], [
        relatorioBase
    ]);
    return {
        ...relatorioBase,
        gerarRelatorio: gerarRelatorioAvancado,
        cancelarGeracao,
        tempoEstimado,
        dadosRelatorio
    };
};
_s(useRelatorioAvancado, "7NKyDVlDGwMEFSFGIkHOgVsH/JM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$useRelatorio$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRelatorio"]
    ];
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/services/ReportButton.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FORMATS",
    ()=>FORMATS,
    "ReportButton",
    ()=>ReportButton
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/file-text.js [app-client] (ecmascript) <export default as FileText>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/loader-circle.js [app-client] (ecmascript) <export default as Loader2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/chevron-down.js [app-client] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$spreadsheet$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileSpreadsheet$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/file-spreadsheet.js [app-client] (ecmascript) <export default as FileSpreadsheet>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$code$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileCode$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/file-code.js [app-client] (ecmascript) <export default as FileCode>");
var __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/context/I18nContext.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
const FORMATS = [
    {
        value: "pdf",
        labelKey: "reports.formatPdf",
        descriptionKey: "reports.descPdf",
        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
            className: "w-4 h-4"
        }, void 0, false, {
            fileName: "[project]/app/services/ReportButton.tsx",
            lineNumber: 20,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        value: "excel",
        labelKey: "reports.formatCsv",
        descriptionKey: "reports.descCsv",
        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$spreadsheet$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileSpreadsheet$3e$__["FileSpreadsheet"], {
            className: "w-4 h-4"
        }, void 0, false, {
            fileName: "[project]/app/services/ReportButton.tsx",
            lineNumber: 26,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        value: "json",
        labelKey: "reports.formatJson",
        descriptionKey: "reports.descJson",
        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$code$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileCode$3e$__["FileCode"], {
            className: "w-4 h-4"
        }, void 0, false, {
            fileName: "[project]/app/services/ReportButton.tsx",
            lineNumber: 32,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0))
    }
];
const ReportButton = ({ onGenerate, formats, hasResults = true, isLoading = false, className = "" })=>{
    _s();
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useI18n"])();
    const [showDropdown, setShowDropdown] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const dropdownRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const handleClickOutside = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ReportButton.useCallback[handleClickOutside]": (e)=>{
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setShowDropdown(false);
            }
        }
    }["ReportButton.useCallback[handleClickOutside]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ReportButton.useEffect": ()=>{
            document.addEventListener("mousedown", handleClickOutside);
            return ({
                "ReportButton.useEffect": ()=>document.removeEventListener("mousedown", handleClickOutside)
            })["ReportButton.useEffect"];
        }
    }["ReportButton.useEffect"], [
        handleClickOutside
    ]);
    if (!hasResults) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative inline-block",
        ref: dropdownRef,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: ()=>setShowDropdown(!showDropdown),
                disabled: isLoading,
                className: `flex items-center gap-2 bg-white border border-gray-300 hover:bg-gray-50 
          text-gray-700 font-medium text-sm py-2 px-4 rounded-lg shadow-sm transition-all duration-200 
          focus:ring-2 focus:ring-blue-500/50 disabled:opacity-50 disabled:cursor-not-allowed
          ${className}`,
                title: t("reports.generateReport") || "Gerar Relatório",
                "aria-label": "Abrir menu de relatórios",
                "aria-expanded": showDropdown,
                children: [
                    isLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                        className: "w-4 h-4 animate-spin text-blue-600",
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/app/services/ReportButton.tsx",
                        lineNumber: 83,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                        className: "w-4 h-4 text-gray-500",
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/app/services/ReportButton.tsx",
                        lineNumber: 85,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "hidden sm:inline",
                        children: isLoading ? t("reports.generating1") || "Gerando..." : t("reports.generateReport") || "Gerar Relatório"
                    }, void 0, false, {
                        fileName: "[project]/app/services/ReportButton.tsx",
                        lineNumber: 87,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    !isLoading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                        className: "w-4 h-4 text-gray-400",
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/app/services/ReportButton.tsx",
                        lineNumber: 90,
                        columnNumber: 24
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/app/services/ReportButton.tsx",
                lineNumber: 71,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            showDropdown && !isLoading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute right-0 mt-2 w-56 bg-white border border-gray-200    rounded-xl shadow-lg z-30 animate-in fade-in slide-in-from-top-2 duration-200",
                role: "menu",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "py-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "px-4 py-2 text-xs font-bold text-gray-500 uppercase tracking-wider border-b border-gray-100",
                            children: t("reports.chooseFormat") || "Escolha o formato"
                        }, void 0, false, {
                            fileName: "[project]/app/services/ReportButton.tsx",
                            lineNumber: 101,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        formats.map((formato)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: async ()=>{
                                    setShowDropdown(false);
                                    await onGenerate(formato.value);
                                },
                                className: "w-full text-left px-4 py-3 hover:bg-gray-50 flex items-start gap-3 transition-colors border-b border-gray-50 last:border-0",
                                role: "menuitem",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-0.5 text-blue-600 p-1.5 bg-blue-50 rounded-md",
                                        children: formato.icon
                                    }, void 0, false, {
                                        fileName: "[project]/app/services/ReportButton.tsx",
                                        lineNumber: 114,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex-1 min-w-0",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "font-semibold text-sm text-gray-900 truncate",
                                                children: t(formato.labelKey) || formato.labelKey
                                            }, void 0, false, {
                                                fileName: "[project]/app/services/ReportButton.tsx",
                                                lineNumber: 118,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-xs text-gray-500 font-medium",
                                                children: t(formato.descriptionKey) || formato.descriptionKey
                                            }, void 0, false, {
                                                fileName: "[project]/app/services/ReportButton.tsx",
                                                lineNumber: 121,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/services/ReportButton.tsx",
                                        lineNumber: 117,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, formato.value, true, {
                                fileName: "[project]/app/services/ReportButton.tsx",
                                lineNumber: 105,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0)))
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/services/ReportButton.tsx",
                    lineNumber: 100,
                    columnNumber: 11
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/app/services/ReportButton.tsx",
                lineNumber: 95,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/app/services/ReportButton.tsx",
        lineNumber: 69,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(ReportButton, "Y0hSlW0kUih7lfBYNSDp4pRfsNk=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useI18n"]
    ];
});
_c = ReportButton;
var _c;
__turbopack_context__.k.register(_c, "ReportButton");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/task/components/componentDoSelect/index.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Dropdown",
    ()=>Dropdown,
    "OptionItem",
    ()=>OptionItem,
    "SelectButton",
    ()=>SelectButton
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/chevron-down.js [app-client] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/loader-circle.js [app-client] (ecmascript) <export default as Loader2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/search.js [app-client] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
;
;
// Componentes separados para melhor performance
const SelectButton = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].forwardRef(_c = ({ isOpen, disabled, displayText, placeholder, autoWidth, buttonClassName, onToggle }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        ref: ref,
        type: "button",
        onClick: onToggle,
        disabled: disabled,
        className: `
    inline-flex items-center justify-between
    rounded-md transition-all duration-200 text-sm px-3 py-2
    border focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
    ${disabled ? "bg-gray-100 border-gray-200 cursor-not-allowed text-gray-400" : isOpen ? "border-blue-500 shadow-lg ring-2 ring-blue-500/20 bg-white" : "border-gray-300 hover:border-gray-400 hover:shadow-sm bg-white"}
    ${displayText !== placeholder ? "text-gray-900" : "text-gray-500"}
    ${autoWidth ? "w-auto min-w-[160px]" : "w-full"}
    ${buttonClassName}
  `,
        role: "combobox",
        "aria-haspopup": "listbox",
        "aria-controls": "id-da-lista",
        "aria-expanded": isOpen,
        "aria-label": placeholder,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "flex-1 truncate text-left mr-2",
                title: displayText,
                children: displayText
            }, void 0, false, {
                fileName: "[project]/app/task/components/componentDoSelect/index.tsx",
                lineNumber: 50,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                size: 16,
                className: `transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`
            }, void 0, false, {
                fileName: "[project]/app/task/components/componentDoSelect/index.tsx",
                lineNumber: 53,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/app/task/components/componentDoSelect/index.tsx",
        lineNumber: 26,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
_c1 = SelectButton;
SelectButton.displayName = 'SelectButton';
const Dropdown = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].forwardRef(_c2 = ({ position, autoWidth, dropdownClassName, searchable, searchTerm, onSearchChange, searchInputRef, statusText, loading, optionsLength, renderedOptions, hasMore, loadingMore, loadMoreRef }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        className: `
      fixed z-[9999] bg-white border border-gray-200 rounded-lg shadow-xl
      max-h-80 overflow-hidden flex flex-col
      animate-in fade-in-0 zoom-in-95 duration-100
      ${dropdownClassName}
    `,
        style: {
            top: `${position.top}px`,
            left: `${position.left}px`,
            width: autoWidth ? 'max-content' : `${position.width}px`,
            minWidth: `${Math.min(position.width, 200)}px`
        },
        role: "listbox",
        children: [
            searchable && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "p-2 border-b border-gray-100 bg-gray-50",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "relative",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                            className: "absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400"
                        }, void 0, false, {
                            fileName: "[project]/app/task/components/componentDoSelect/index.tsx",
                            lineNumber: 116,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                            ref: searchInputRef,
                            type: "text",
                            placeholder: "Buscar...",
                            value: searchTerm,
                            onChange: onSearchChange,
                            className: "w-full pl-8 pr-3 py-2 border border-gray-300 rounded text-sm    focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500   bg-white"
                        }, void 0, false, {
                            fileName: "[project]/app/task/components/componentDoSelect/index.tsx",
                            lineNumber: 117,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/task/components/componentDoSelect/index.tsx",
                    lineNumber: 115,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/app/task/components/componentDoSelect/index.tsx",
                lineNumber: 114,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "px-3 py-1 bg-gray-50 border-b border-gray-100",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-xs text-gray-500 truncate",
                    children: statusText
                }, void 0, false, {
                    fileName: "[project]/app/task/components/componentDoSelect/index.tsx",
                    lineNumber: 132,
                    columnNumber: 7
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/app/task/components/componentDoSelect/index.tsx",
                lineNumber: 131,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1 overflow-y-auto",
                children: loading && optionsLength === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(LoadingState, {}, void 0, false, {
                    fileName: "[project]/app/task/components/componentDoSelect/index.tsx",
                    lineNumber: 139,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)) : optionsLength === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(EmptyState, {
                    text: statusText
                }, void 0, false, {
                    fileName: "[project]/app/task/components/componentDoSelect/index.tsx",
                    lineNumber: 141,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        renderedOptions,
                        hasMore && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(LoadMoreTrigger, {
                            ref: loadMoreRef,
                            loadingMore: loadingMore
                        }, void 0, false, {
                            fileName: "[project]/app/task/components/componentDoSelect/index.tsx",
                            lineNumber: 146,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true)
            }, void 0, false, {
                fileName: "[project]/app/task/components/componentDoSelect/index.tsx",
                lineNumber: 137,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/app/task/components/componentDoSelect/index.tsx",
        lineNumber: 97,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
_c3 = Dropdown;
Dropdown.displayName = 'Dropdown';
const OptionItem = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].memo(_c4 = ({ option, isSelected, onSelect, optionRenderer })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        onClick: ()=>onSelect(option.value),
        className: `
      w-full flex items-center px-3 py-2 text-sm text-left 
      transition-colors duration-150 border-b border-gray-50
      hover:bg-blue-50 hover:text-blue-700
      ${isSelected ? "bg-blue-50 text-blue-700 font-medium border-r-2 border-blue-500" : "text-gray-700"}
    `,
        role: "option",
        "aria-selected": isSelected,
        children: [
            optionRenderer ? optionRenderer(option, isSelected) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "truncate flex-1",
                children: option.label
            }, void 0, false, {
                fileName: "[project]/app/task/components/componentDoSelect/index.tsx",
                lineNumber: 179,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            isSelected && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-2 h-2 bg-blue-500 rounded-full ml-2 flex-shrink-0"
            }, void 0, false, {
                fileName: "[project]/app/task/components/componentDoSelect/index.tsx",
                lineNumber: 184,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/app/task/components/componentDoSelect/index.tsx",
        lineNumber: 165,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
_c5 = OptionItem;
OptionItem.displayName = 'OptionItem';
const LoadingState = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].memo(()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex items-center justify-center py-8",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                className: "h-5 w-5 animate-spin text-gray-400 mr-2"
            }, void 0, false, {
                fileName: "[project]/app/task/components/componentDoSelect/index.tsx",
                lineNumber: 193,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "text-sm text-gray-500",
                children: "Carregando..."
            }, void 0, false, {
                fileName: "[project]/app/task/components/componentDoSelect/index.tsx",
                lineNumber: 194,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/app/task/components/componentDoSelect/index.tsx",
        lineNumber: 192,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
_c6 = LoadingState;
LoadingState.displayName = 'LoadingState';
const EmptyState = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].memo(({ text })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "p-4 text-center text-gray-500 text-sm",
        children: text
    }, void 0, false, {
        fileName: "[project]/app/task/components/componentDoSelect/index.tsx",
        lineNumber: 201,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
_c7 = EmptyState;
EmptyState.displayName = 'EmptyState';
const LoadMoreTrigger = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].forwardRef(({ loadingMore }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        className: "flex justify-center py-2",
        children: loadingMore ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center text-sm text-gray-500",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                    className: "h-4 w-4 animate-spin mr-2"
                }, void 0, false, {
                    fileName: "[project]/app/task/components/componentDoSelect/index.tsx",
                    lineNumber: 213,
                    columnNumber: 11
                }, ("TURBOPACK compile-time value", void 0)),
                "Carregando mais..."
            ]
        }, void 0, true, {
            fileName: "[project]/app/task/components/componentDoSelect/index.tsx",
            lineNumber: 212,
            columnNumber: 9
        }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "h-4"
        }, void 0, false, {
            fileName: "[project]/app/task/components/componentDoSelect/index.tsx",
            lineNumber: 217,
            columnNumber: 9
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/app/task/components/componentDoSelect/index.tsx",
        lineNumber: 210,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0)));
_c8 = LoadMoreTrigger;
LoadMoreTrigger.displayName = 'LoadMoreTrigger';
;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8;
__turbopack_context__.k.register(_c, "SelectButton$React.forwardRef");
__turbopack_context__.k.register(_c1, "SelectButton");
__turbopack_context__.k.register(_c2, "Dropdown$React.forwardRef");
__turbopack_context__.k.register(_c3, "Dropdown");
__turbopack_context__.k.register(_c4, "OptionItem$React.memo");
__turbopack_context__.k.register(_c5, "OptionItem");
__turbopack_context__.k.register(_c6, "LoadingState");
__turbopack_context__.k.register(_c7, "EmptyState");
__turbopack_context__.k.register(_c8, "LoadMoreTrigger");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/task/components/select_Component.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "JoinSelect",
    ()=>JoinSelect
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$task$2f$components$2f$componentDoSelect$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/task/components/componentDoSelect/index.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
// components/JoinSelect.tsx
"use client";
;
;
const JoinSelectComponent = ({ value, onChange, fetchOptions, placeholder = "Selecione uma opção", disabled = false, searchable = true, className = "", buttonClassName = "", dropdownClassName = "", optionRenderer, autoWidth = true, debounceMs = 300 })=>{
    _s();
    // States
    const [isOpen, setIsOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [searchTerm, setSearchTerm] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [options, setOptions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [loadingMore, setLoadingMore] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [currentPage, setCurrentPage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(1);
    const [hasMore, setHasMore] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [total, setTotal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [dropdownPosition, setDropdownPosition] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        top: 0,
        left: 0,
        width: 0
    });
    // Refs
    const dropdownRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const buttonRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const searchInputRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const observerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const loadMoreRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const debounceRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const fetchingRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const deferredSearchTerm = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useDeferredValue"])(searchTerm);
    // Selected option
    const selectedOption = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "JoinSelectComponent.useMemo[selectedOption]": ()=>options.find({
                "JoinSelectComponent.useMemo[selectedOption]": (opt)=>opt.value === value
            }["JoinSelectComponent.useMemo[selectedOption]"])
    }["JoinSelectComponent.useMemo[selectedOption]"], [
        options,
        value
    ]);
    const displayText = selectedOption?.label || value || placeholder;
    // Debounce search
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "JoinSelectComponent.useEffect": ()=>{
            if (debounceRef.current) {
                clearTimeout(debounceRef.current);
                debounceRef.current = null;
            }
            debounceRef.current = setTimeout({
                "JoinSelectComponent.useEffect": ()=>{
                    setSearchTerm(deferredSearchTerm);
                    setCurrentPage(1);
                }
            }["JoinSelectComponent.useEffect"], debounceMs);
            return ({
                "JoinSelectComponent.useEffect": ()=>{
                    if (debounceRef.current) {
                        clearTimeout(debounceRef.current);
                        debounceRef.current = null;
                    }
                }
            })["JoinSelectComponent.useEffect"];
        }
    }["JoinSelectComponent.useEffect"], [
        deferredSearchTerm,
        debounceMs
    ]);
    // Fetch data
    const fetchData = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "JoinSelectComponent.useCallback[fetchData]": async ()=>{
            if (!fetchOptions || fetchingRef.current) return;
            fetchingRef.current = true;
            setLoading(true);
            try {
                const result = await fetchOptions(1, searchTerm);
                setOptions(result.options);
                setHasMore(result.hasMore);
                setTotal(result.total ?? 0);
                setCurrentPage(1);
            } catch (error) {
                console.error("Erro ao buscar opções:", error);
                setOptions([]);
                setHasMore(false);
            } finally{
                fetchingRef.current = false;
                setLoading(false);
            }
        }
    }["JoinSelectComponent.useCallback[fetchData]"], [
        searchTerm
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "JoinSelectComponent.useEffect": ()=>{
            fetchData();
        }
    }["JoinSelectComponent.useEffect"], [
        searchTerm
    ]);
    // Load more
    const loadMore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "JoinSelectComponent.useCallback[loadMore]": async ()=>{
            if (!fetchOptions || loadingMore || !hasMore) return;
            setLoadingMore(true);
            try {
                const nextPage = currentPage + 1;
                const result = await fetchOptions(nextPage, searchTerm);
                setOptions({
                    "JoinSelectComponent.useCallback[loadMore]": (prev)=>{
                        const newItems = result.options.filter({
                            "JoinSelectComponent.useCallback[loadMore].newItems": (o)=>!prev.some({
                                    "JoinSelectComponent.useCallback[loadMore].newItems": (p)=>p.value === o.value
                                }["JoinSelectComponent.useCallback[loadMore].newItems"])
                        }["JoinSelectComponent.useCallback[loadMore].newItems"]);
                        return [
                            ...prev,
                            ...newItems
                        ];
                    }
                }["JoinSelectComponent.useCallback[loadMore]"]);
                setHasMore(result.hasMore);
                setCurrentPage(nextPage);
            } catch (err) {
                console.error("Erro ao carregar mais:", err);
            } finally{
                setLoadingMore(false);
            }
        }
    }["JoinSelectComponent.useCallback[loadMore]"], [
        fetchOptions,
        hasMore,
        loadingMore,
        currentPage,
        searchTerm
    ]);
    // Infinite Scroll observer
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "JoinSelectComponent.useEffect": ()=>{
            if (!isOpen || !hasMore || loadingMore) return;
            observerRef.current = new IntersectionObserver({
                "JoinSelectComponent.useEffect": (entries)=>entries[0].isIntersecting && loadMore()
            }["JoinSelectComponent.useEffect"], {
                threshold: 0.1
            });
            if (loadMoreRef.current) {
                observerRef.current.observe(loadMoreRef.current);
            }
            return ({
                "JoinSelectComponent.useEffect": ()=>observerRef.current?.disconnect()
            })["JoinSelectComponent.useEffect"];
        }
    }["JoinSelectComponent.useEffect"], [
        isOpen,
        hasMore,
        loadingMore,
        loadMore
    ]);
    // Dropdown position
    const calculateDropdownPosition = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "JoinSelectComponent.useCallback[calculateDropdownPosition]": ()=>{
            if (!buttonRef.current) return;
            const rect = buttonRef.current.getBoundingClientRect();
            const viewportHeight = window.innerHeight;
            let top = rect.bottom + window.scrollY + 4;
            const width = autoWidth ? Math.max(rect.width, 200) : rect.width;
            if (rect.bottom + 300 > viewportHeight) {
                top = rect.top + window.scrollY - 300 - 4;
            }
            setDropdownPosition({
                top,
                left: rect.left + window.scrollX,
                width
            });
        }
    }["JoinSelectComponent.useCallback[calculateDropdownPosition]"], [
        autoWidth
    ]);
    // Listeners
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "JoinSelectComponent.useEffect": ()=>{
            if (!isOpen) return;
            const handleClickOutside = {
                "JoinSelectComponent.useEffect.handleClickOutside": (evt)=>{
                    if (!dropdownRef.current?.contains(evt.target) && !buttonRef.current?.contains(evt.target)) {
                        setIsOpen(false);
                        setSearchTerm("");
                    }
                }
            }["JoinSelectComponent.useEffect.handleClickOutside"];
            document.addEventListener("mousedown", handleClickOutside);
            window.addEventListener("scroll", calculateDropdownPosition, {
                passive: true
            });
            window.addEventListener("resize", calculateDropdownPosition, {
                passive: true
            });
            return ({
                "JoinSelectComponent.useEffect": ()=>{
                    document.removeEventListener("mousedown", handleClickOutside);
                    window.removeEventListener("scroll", calculateDropdownPosition);
                    window.removeEventListener("resize", calculateDropdownPosition);
                }
            })["JoinSelectComponent.useEffect"];
        }
    }["JoinSelectComponent.useEffect"], [
        isOpen,
        calculateDropdownPosition
    ]);
    // Focus on search
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "JoinSelectComponent.useEffect": ()=>{
            if (isOpen && searchable) setTimeout({
                "JoinSelectComponent.useEffect": ()=>searchInputRef.current?.focus()
            }["JoinSelectComponent.useEffect"], 100);
        }
    }["JoinSelectComponent.useEffect"], [
        isOpen,
        searchable
    ]);
    // Recalculate on open
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "JoinSelectComponent.useEffect": ()=>{
            if (isOpen) calculateDropdownPosition();
        }
    }["JoinSelectComponent.useEffect"], [
        isOpen,
        calculateDropdownPosition
    ]);
    // Option click
    const handleOptionClick = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "JoinSelectComponent.useCallback[handleOptionClick]": (val)=>{
            onChange(val);
            setIsOpen(false);
            setSearchTerm("");
        }
    }["JoinSelectComponent.useCallback[handleOptionClick]"], [
        onChange
    ]);
    const renderedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "JoinSelectComponent.useMemo[renderedOptions]": ()=>options.map({
                "JoinSelectComponent.useMemo[renderedOptions]": (opt)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$task$2f$components$2f$componentDoSelect$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["OptionItem"], {
                        option: opt,
                        isSelected: opt.value === value,
                        onSelect: handleOptionClick,
                        optionRenderer: optionRenderer
                    }, opt.value, false, {
                        fileName: "[project]/app/task/components/select_Component.tsx",
                        lineNumber: 255,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
            }["JoinSelectComponent.useMemo[renderedOptions]"])
    }["JoinSelectComponent.useMemo[renderedOptions]"], [
        options,
        value,
        handleOptionClick,
        optionRenderer
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `${className} relative inline-block`,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$task$2f$components$2f$componentDoSelect$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SelectButton"], {
                    ref: buttonRef,
                    isOpen: isOpen,
                    disabled: disabled,
                    displayText: displayText,
                    placeholder: placeholder,
                    autoWidth: autoWidth,
                    buttonClassName: buttonClassName,
                    onToggle: ()=>!disabled && setIsOpen((p)=>!p)
                }, void 0, false, {
                    fileName: "[project]/app/task/components/select_Component.tsx",
                    lineNumber: 269,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/app/task/components/select_Component.tsx",
                lineNumber: 268,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            isOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$task$2f$components$2f$componentDoSelect$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Dropdown"], {
                ref: dropdownRef,
                position: dropdownPosition,
                autoWidth: autoWidth,
                dropdownClassName: dropdownClassName,
                searchable: searchable,
                searchTerm: searchTerm,
                onSearchChange: (e)=>setSearchTerm(e.target.value),
                searchInputRef: searchInputRef,
                statusText: loading ? "Carregando..." : options.length === 0 ? searchTerm ? "Nenhuma opção encontrada" : "Nenhuma opção disponível" : `${options.length} de ${total} opções`,
                loading: loading,
                optionsLength: options.length,
                renderedOptions: renderedOptions,
                hasMore: hasMore,
                loadingMore: loadingMore,
                loadMoreRef: loadMoreRef
            }, void 0, false, {
                fileName: "[project]/app/task/components/select_Component.tsx",
                lineNumber: 282,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true);
};
_s(JoinSelectComponent, "yN3HGLcPoecvZFAvubAnxcYgOUI=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useDeferredValue"]
    ];
});
_c = JoinSelectComponent;
const JoinSelect = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].memo(JoinSelectComponent);
_c1 = JoinSelect;
var _c, _c1;
__turbopack_context__.k.register(_c, "JoinSelectComponent");
__turbopack_context__.k.register(_c1, "JoinSelect");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=app_a9c86db0._.js.map