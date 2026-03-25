(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/types/index.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DatabaseType",
    ()=>DatabaseType,
    "defaultNameCachesValue",
    ()=>defaultNameCachesValue
]);
var DatabaseType = /*#__PURE__*/ function(DatabaseType) {
    DatabaseType["DATE"] = "DATE";
    DatabaseType["DATETIME"] = "DATETIME";
    DatabaseType["TIMESTAMP"] = "TIMESTAMP";
    DatabaseType["VARCHAR"] = "VARCHAR";
    DatabaseType["TEXT"] = "TEXT";
    DatabaseType["TIME"] = "time";
    DatabaseType["TIMESTAMP_WITH_TZ"] = "time with time zone";
    DatabaseType["TIMESTAMP_WITH_LOCAL_TZ"] = "timestamp with local time zone";
    return DatabaseType;
}({});
const defaultNameCachesValue = {
    _thema: "_thema",
    _modal_Create_Open: "_modal_Create_Open",
    _modal_Edit_Open: "_modal_Edit_Open",
    consulta_showFilterColunas: "_consulta_showFilterColunas",
    consulta_showSortColunas: "_consulta_showSortColunas"
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/util/func.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "findIdentifierField",
    ()=>findIdentifierField,
    "formatDisplay",
    ()=>formatDisplay,
    "getDatabaseFormattedValue",
    ()=>getDatabaseFormattedValue,
    "getHTMLInputType",
    ()=>getHTMLInputType,
    "mapToForeignKeyOptions",
    ()=>mapToForeignKeyOptions,
    "parseErrorMessage",
    ()=>parseErrorMessage,
    "separatedSelectedTablesNameAndSchema",
    ()=>separatedSelectedTablesNameAndSchema
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$types$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/types/index.ts [app-client] (ecmascript)");
;
const findIdentifierField = (tableName, columnsInfo)=>{
    const table = columnsInfo.find((col)=>col.table_name === tableName);
    if (!table) return undefined;
    return table.colunas.find((c)=>c.is_primary_key) || table.colunas.find((c)=>c.is_unique) || table.colunas.find((c)=>!c.is_nullable) || table.colunas[0];
};
function mapToForeignKeyOptions(preview = [], referencedField) {
    if (!Array.isArray(preview)) return [];
    return preview.map((row)=>{
        const id = String(row?.[referencedField] ?? "");
        // pega todas as chaves, exceto o campo usado como ID
        const otherValues = Object.keys(row ?? {}).filter((key)=>key !== referencedField).map((key)=>String(row[key] ?? "").trim()).filter((val)=>val !== "");
        // pega só 1/3 dos campos (arredondando pra baixo)
        const maxValues = Math.floor(otherValues.length / 3) || otherValues.length;
        return {
            id,
            dados: otherValues.slice(0, maxValues).join(" | ")
        };
    });
}
const pad = (n)=>String(n).padStart(2, '0');
const formatDisplay = (date, format)=>{
    const y = date.getFullYear();
    const m = pad(date.getMonth() + 1);
    const d = pad(date.getDate());
    switch(format){
        case 'DD/MM/YYYY':
            return `${d}/${m}/${y}`;
        case 'MM/DD/YYYY':
            return `${m}/${d}/${y}`;
        case 'YYYY-MM-DD':
            return `${y}-${m}-${d}`;
        case 'DD-MM-YYYY':
            return `${d}-${m}-${y}`;
        case 'DD.MM.YYYY':
            return `${d}.${m}.${y}`;
        default:
            return `${y}-${m}-${d}`;
    }
};
const getHTMLInputType = (dbType)=>{
    switch(dbType){
        case __TURBOPACK__imported__module__$5b$project$5d2f$types$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DatabaseType"].DATETIME:
        case __TURBOPACK__imported__module__$5b$project$5d2f$types$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DatabaseType"].TIMESTAMP:
            return 'datetime-local';
        case __TURBOPACK__imported__module__$5b$project$5d2f$types$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DatabaseType"].DATE:
            return 'date';
        case __TURBOPACK__imported__module__$5b$project$5d2f$types$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DatabaseType"].TIME:
            return 'time';
        case __TURBOPACK__imported__module__$5b$project$5d2f$types$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DatabaseType"].VARCHAR:
        case __TURBOPACK__imported__module__$5b$project$5d2f$types$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DatabaseType"].TEXT:
            return 'text';
        default:
            return 'text';
    }
};
const getDatabaseFormattedValue = (value, dbType)=>{
    try {
        // VARCHAR/TEXT → retorna direto
        if (dbType === __TURBOPACK__imported__module__$5b$project$5d2f$types$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DatabaseType"].VARCHAR || dbType === __TURBOPACK__imported__module__$5b$project$5d2f$types$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DatabaseType"].TEXT) {
            return value;
        }
        // TIMESTAMP pode ser epoch
        if (dbType === __TURBOPACK__imported__module__$5b$project$5d2f$types$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DatabaseType"].TIMESTAMP && /^\d+$/.test(value)) {
            const epoch = Number(value);
            return isNaN(epoch) ? null : new Date(epoch * 1000).toISOString();
        }
        const date = new Date(value);
        if (isNaN(date.getTime())) return null;
        switch(dbType){
            case __TURBOPACK__imported__module__$5b$project$5d2f$types$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DatabaseType"].DATE:
                return date.toISOString().slice(0, 10); // YYYY-MM-DD
            case __TURBOPACK__imported__module__$5b$project$5d2f$types$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DatabaseType"].DATETIME:
                return date.toISOString().slice(0, 19).replace('T', ' '); // YYYY-MM-DD HH:mm:ss
            case __TURBOPACK__imported__module__$5b$project$5d2f$types$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DatabaseType"].TIMESTAMP:
                return Math.floor(date.getTime() / 1000); // Unix epoch
            case __TURBOPACK__imported__module__$5b$project$5d2f$types$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DatabaseType"].TIME:
                return date.toISOString().slice(11, 19); // HH:mm:ss
            case __TURBOPACK__imported__module__$5b$project$5d2f$types$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DatabaseType"].TIMESTAMP_WITH_TZ:
                return date.toISOString(); // UTC ISO completo
            case __TURBOPACK__imported__module__$5b$project$5d2f$types$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DatabaseType"].TIMESTAMP_WITH_LOCAL_TZ:
                return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ` + `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
            default:
                return value;
        }
    } catch  {
        return null;
    }
};
const parseErrorMessage = (err)=>err?.response?.data?.detail?.[0]?.msg || err?.response?.data?.detail?.[0] || err?.response?.data?.detail || err?.response?.data?.message || err?.response?.data || err?.message || "Erro inesperado. Tente novamente.";
const separatedSelectedTablesNameAndSchema = (tableList, getTableStructure)=>{
    // 1. Explicitly type the arrays so TypeScript doesn't assume they are 'never[]'
    const tables = [];
    const schemas = []; // Renamed to 'schemas' for consistency, change back to 'schema' if needed
    tableList.forEach((fullName)=>{
        const split = fullName.split(".");
        // 2. Logic fix: Standard SQL is "schema.table". 
        // If your input is actually "table.schema", swap the indices below.
        let tableName;
        let schemaName;
        if (split.length > 1) {
            schemaName = split[0];
            tableName = split[1];
        } else {
            tableName = split[0];
            schemaName = undefined;
        }
        // 3. Populate arrays
        if (schemaName) {
            schemas.push(schemaName);
            tables.push(tableName);
        } else {
            tables.push(tableName);
            // Fallback logic for missing schema
            const structure = getTableStructure(tableName);
            schemas.push(structure?.schema_name || "");
        }
    });
    // 4. Return the object AFTER the loop finishes
    return {
        tables,
        schema_name: schemas
    };
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/util/index.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Badge",
    ()=>Badge,
    "ColumnSkeleton",
    ()=>ColumnSkeleton,
    "ErrorDisplay",
    ()=>ErrorDisplay,
    "getColumnIcon",
    ()=>getColumnIcon,
    "validateField",
    ()=>validateField
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/circle-alert.js [app-client] (ecmascript) <export default as AlertCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Calendar$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/calendar.js [app-client] (ecmascript) <export default as Calendar>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$database$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Database$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/database.js [app-client] (ecmascript) <export default as Database>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$hash$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Hash$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/hash.js [app-client] (ecmascript) <export default as Hash>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$type$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Type$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/type.js [app-client] (ecmascript) <export default as Type>");
;
;
const ColumnSkeleton = ({ theme })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `animate-pulse p-3 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-100'}`,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-start gap-3",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: `w-5 h-5 rounded ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-200'}`
                }, void 0, false, {
                    fileName: "[project]/util/index.tsx",
                    lineNumber: 7,
                    columnNumber: 7
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex-1",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: `h-4 rounded mb-2 ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-200'}`
                        }, void 0, false, {
                            fileName: "[project]/util/index.tsx",
                            lineNumber: 9,
                            columnNumber: 9
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: `h-3 rounded w-2/3 ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-200'}`
                        }, void 0, false, {
                            fileName: "[project]/util/index.tsx",
                            lineNumber: 10,
                            columnNumber: 9
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/util/index.tsx",
                    lineNumber: 8,
                    columnNumber: 7
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/util/index.tsx",
            lineNumber: 6,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/util/index.tsx",
        lineNumber: 5,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
_c = ColumnSkeleton;
const ErrorDisplay = ({ error, theme })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `p-6 rounded-lg border-2 border-dashed ${theme === 'dark' ? 'border-red-800 bg-red-900/20 text-red-300' : 'border-red-200 bg-red-50 text-red-600'}`,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-3",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
                    className: "w-6 h-6"
                }, void 0, false, {
                    fileName: "[project]/util/index.tsx",
                    lineNumber: 23,
                    columnNumber: 7
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                            className: "font-semibold",
                            children: "Erro ao carregar colunas"
                        }, void 0, false, {
                            fileName: "[project]/util/index.tsx",
                            lineNumber: 25,
                            columnNumber: 9
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-sm opacity-75",
                            children: error
                        }, void 0, false, {
                            fileName: "[project]/util/index.tsx",
                            lineNumber: 26,
                            columnNumber: 9
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/util/index.tsx",
                    lineNumber: 24,
                    columnNumber: 7
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/util/index.tsx",
            lineNumber: 22,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/util/index.tsx",
        lineNumber: 18,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
_c1 = ErrorDisplay;
const getColumnIcon = (column, theme)=>{
    const iconClass = `w-5 h-5 flex-shrink-0 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`;
    switch(column.tipo.toLowerCase()){
        case 'varchar':
        case 'text':
        case 'string':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$type$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Type$3e$__["Type"], {
                className: iconClass
            }, void 0, false, {
                fileName: "[project]/util/index.tsx",
                lineNumber: 42,
                columnNumber: 14
            }, ("TURBOPACK compile-time value", void 0));
        case 'int':
        case 'integer':
        case 'bigint':
        case 'number':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$hash$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Hash$3e$__["Hash"], {
                className: iconClass
            }, void 0, false, {
                fileName: "[project]/util/index.tsx",
                lineNumber: 47,
                columnNumber: 14
            }, ("TURBOPACK compile-time value", void 0));
        case 'datetime':
        case 'timestamp':
        case 'date':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Calendar$3e$__["Calendar"], {
                className: iconClass
            }, void 0, false, {
                fileName: "[project]/util/index.tsx",
                lineNumber: 51,
                columnNumber: 14
            }, ("TURBOPACK compile-time value", void 0));
        default:
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$database$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Database$3e$__["Database"], {
                className: iconClass
            }, void 0, false, {
                fileName: "[project]/util/index.tsx",
                lineNumber: 53,
                columnNumber: 14
            }, ("TURBOPACK compile-time value", void 0));
    }
};
const Badge = ({ color, text, icon })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: `inline-flex items-center gap-1 text-xs px-2 py-1 rounded badge-base 
      ${color === 'green' && 'bg-green-50 text-green-600'}
      ${color === 'blue' && 'bg-blue-50 text-blue-600'}
      ${color === 'gray' && 'bg-gray-100 text-gray-600'}
      ${color === 'yellow' && 'bg-yellow-50 text-yellow-500'}
    `,
        children: [
            icon,
            text
        ]
    }, void 0, true, {
        fileName: "[project]/util/index.tsx",
        lineNumber: 58,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
_c2 = Badge;
const validateField = (columnType, value)=>{
    if (!value.trim()) return null;
    switch(columnType.toLowerCase()){
        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailRegex.test(value) ? null : 'Email inválido';
        case 'int':
        case 'integer':
            return isNaN(Number(value)) ? 'Deve ser um número inteiro' : null;
        case 'float':
        case 'decimal':
            return isNaN(Number(value)) ? 'Deve ser um número decimal' : null;
        case 'date':
            return isNaN(Date.parse(value)) ? 'Data inválida' : null;
        default:
            return null;
    }
};
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "ColumnSkeleton");
__turbopack_context__.k.register(_c1, "ErrorDisplay");
__turbopack_context__.k.register(_c2, "Badge");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/util/Joins_select.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "buildJoinClause",
    ()=>buildJoinClause,
    "detectInvalidJoinOrderAdvance",
    ()=>detectInvalidJoinOrderAdvance,
    "generateConditionId",
    ()=>generateConditionId,
    "generateJoinConditionSQL",
    ()=>generateJoinConditionSQL,
    "generateOnClause",
    ()=>generateOnClause,
    "generateOrderBySQL",
    ()=>generateOrderBySQL,
    "isDuplicateCondition",
    ()=>isDuplicateCondition,
    "reorderJoinsAdvance_Object",
    ()=>reorderJoinsAdvance_Object,
    "reorderJoinsAdvance_Object_p",
    ()=>reorderJoinsAdvance_Object_p
]);
function detectInvalidJoinOrderAdvance(baseTable, joins) {
    const usedTables = new Set([
        baseTable
    ]);
    const errors = [];
    Object.entries(joins).forEach(([table, join], index)=>{
        join.conditions.forEach((cond)=>{
            // Reconstrói a cláusula ON (simplificada)
            const onClause = cond.useValue ? `${cond.leftColumn} ${cond.operator} ${cond.rightValue}` : `${cond.leftColumn} ${cond.operator} ${cond.rightColumn}`;
            // Captura todos os "tabela.coluna"
            const matches = [
                ...onClause.matchAll(/([a-zA-Z_][\w]*)\.[a-zA-Z_][\w]*/g)
            ];
            const referencedTables = matches.map((m)=>m[1]);
            referencedTables.forEach((tbl)=>{
                if (!usedTables.has(tbl) && tbl !== table) {
                    errors.push(`❌ Join na posição ${index} (${table}) referencia tabela "${tbl}" antes dela existir`);
                }
            });
        });
        // Marca a tabela do join como já "usada" após todas as condições
        usedTables.add(table);
    });
    return errors;
}
function reorderJoinsAdvance_Object(baseTable, joins) {
    const pending = Object.entries(joins); // [table, AdvancedJoinOption]
    const ordered = {};
    const usedTables = new Set([
        baseTable
    ]);
    // remove duplicados por stringify
    const deduplicate = (conditions)=>{
        const seen = new Set();
        return conditions.filter((c)=>{
            const key = JSON.stringify({
                left: c.leftColumn,
                op: c.operator,
                right: c.useValue ? c.rightValue : c.rightColumn
            });
            if (seen.has(key)) return false;
            seen.add(key);
            return true;
        });
    };
    const extractTablesFromConditions = (conditions, self)=>{
        const referenced = [];
        for (const c of conditions){
            if (!c.useValue && c.rightColumn.includes(".")) {
                referenced.push(c.rightColumn.split(".")[0]);
            }
            if (c.leftColumn.includes(".")) {
                referenced.push(c.leftColumn.split(".")[0]);
            }
        }
        return [
            ...new Set(referenced)
        ].filter((tbl)=>tbl !== self);
    };
    while(pending.length > 0){
        let placedAny = false;
        for(let i = 0; i < pending.length; i++){
            const [table, join] = pending[i];
            const dedupedConditions = deduplicate(join.conditions);
            const referenced = extractTablesFromConditions(dedupedConditions, table);
            const allDepsResolved = referenced.every((tbl)=>usedTables.has(tbl));
            if (allDepsResolved) {
                ordered[table] = {
                    ...join,
                    conditions: dedupedConditions
                };
                usedTables.add(table);
                pending.splice(i, 1);
                placedAny = true;
                break;
            }
        }
        if (!placedAny) {
            const pendingInfo = pending.map(([t, j])=>`${t} -> [${extractTablesFromConditions(j.conditions, t).join(", ")}]`).join("; ");
            throw new Error(`❌ Não foi possível reordenar os JOINs — dependências não resolvidas ou ciclo detectado. Pending: ${pendingInfo}`);
        }
    }
    return ordered;
}
const generateOrderBySQL = (orderBy)=>{
    if (orderBy.length === 0) return '';
    const orderClauses = orderBy.filter((item)=>item.column).map((item)=>`${item.column} ${item.direction}`);
    return orderClauses.length > 0 ? `ORDER BY ${orderClauses.join(', ')}` : '';
};
function reorderJoinsAdvance_Object_p(baseTable, joins) {
    const pending = Object.entries(joins); // [table, AdvancedJoinOption]
    const ordered = {};
    const usedTables = new Set([
        baseTable
    ]);
    // remove duplicados por stringify
    const deduplicate = (conditions)=>{
        const seen = new Set();
        return conditions.filter((c)=>{
            const key = JSON.stringify({
                left: c.leftColumn,
                op: c.operator,
                right: c.useValue ? c.rightValue : c.rightColumn
            });
            if (seen.has(key)) return false;
            seen.add(key);
            return true;
        });
    };
    const extractTablesFromConditions = (conditions, self)=>{
        const referenced = [];
        for (const c of conditions){
            if (!c.useValue && c.rightColumn.includes(".")) {
                referenced.push(c.rightColumn.split(".")[0]);
            }
            if (c.leftColumn.includes(".")) {
                referenced.push(c.leftColumn.split(".")[0]);
            }
        }
        return [
            ...new Set(referenced)
        ].filter((tbl)=>tbl !== self);
    };
    while(pending.length > 0){
        let placedAny = false;
        for(let i = 0; i < pending.length; i++){
            const [table, join] = pending[i];
            const dedupedConditions = deduplicate(join.conditions);
            const referenced = extractTablesFromConditions(dedupedConditions, table);
            const allDepsResolved = referenced.every((tbl)=>usedTables.has(tbl));
            if (allDepsResolved) {
                ordered[table] = {
                    ...join,
                    conditions: dedupedConditions
                };
                usedTables.add(table);
                pending.splice(i, 1);
                placedAny = true;
                break;
            }
        }
        if (!placedAny) {
            const pendingInfo = pending.map(([t, j])=>`${t} -> [${extractTablesFromConditions(j.conditions, t).join(", ")}]`).join("; ");
            throw new Error(`❌ Não foi possível reordenar os JOINs — dependências não resolvidas ou ciclo detectado. Pending: ${pendingInfo}`);
        }
    }
    return ordered;
}
// Função auxiliar para formatar o lado direito da condição
function formatRightValue(cond) {
    if (!cond.useValue) return cond.rightColumn;
    if (!cond.rightValue) return "NULL";
    // Se já está entre aspas, retorna direto
    if (cond.rightValue.startsWith("'") && cond.rightValue.endsWith("'")) {
        return cond.rightValue;
    }
    // Se é número, não adiciona aspas
    if (/^\d+(\.\d+)?$/.test(cond.rightValue)) {
        return cond.rightValue;
    }
    // Default: adiciona aspas simples
    return `'${cond.rightValue}'`;
}
function buildJoinClause(conditions, defaultOperator = "AND") {
    if (conditions.length === 0) return "";
    return conditions.map((condition, index)=>{
        let clause = "";
        if (index > 0) {
            clause = ` ${condition.logicalOperator || defaultOperator} `;
        }
        const left = condition.leftColumn;
        const op = condition.operator;
        if (op === "IS NULL" || op === "IS NOT NULL") {
            clause += `${left} ${op}`;
        } else {
            const right = formatRightValue(condition);
            clause += `${left} ${op} ${right}`;
        }
        return clause;
    }).join("");
}
const generateJoinConditionSQL = (conditions)=>buildJoinClause(conditions);
const generateOnClause = (conditions)=>buildJoinClause(conditions);
const generateConditionId = ()=>`cond_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
const isDuplicateCondition = (conditions, newCondition, conditionId)=>{
    return conditions.some((c)=>c.id !== conditionId && c.leftColumn === newCondition.leftColumn && c.operator === newCondition.operator && c.useValue === newCondition.useValue && (c.useValue ? c.rightValue === newCondition.rightValue : c.rightColumn === newCondition.rightColumn));
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/util/query_build_util/convertAdvancedJoinOptionToPayload.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "convertAdvancedJoinOptionPayloadToOption",
    ()=>convertAdvancedJoinOptionPayloadToOption,
    "convertAdvancedJoinOptionToPayload",
    ()=>convertAdvancedJoinOptionToPayload,
    "convertSingleJoinOptionPayloadToOption",
    ()=>convertSingleJoinOptionPayloadToOption,
    "convertSingleJoinOptionToPayload",
    ()=>convertSingleJoinOptionToPayload
]);
const convertAdvancedJoinOptionToPayload = (joinOptions)=>{
    const result = {};
    for (const [key, joinOption] of Object.entries(joinOptions)){
        // 🚫 Ignora joins sem condições
        if (!joinOption.conditions || joinOption.conditions.length === 0) {
            continue;
        }
        // 🔹 Converter apenas condições que têm valor para query
        const conditionsPayload = joinOption.conditions.filter((condition)=>{
            // deve ter uma coluna à esquerda válida
            if (!condition.leftColumn) return false;
            // precisa ou de uma coluna à direita ou de um valor
            if (!condition.useValue && !condition.rightColumn) return false;
            if (condition.useValue && !condition.rightValue) return false;
            return true;
        }).map((condition)=>({
                table: condition.table,
                leftColumn: condition.leftColumn,
                operator: condition.operator,
                rightColumn: condition.rightColumn,
                valueColumnType: condition.valueColumnType,
                rightValue: condition.rightValue,
                useValue: condition.useValue,
                logicalOperator: condition.logicalOperator,
                caseSensitive: condition.caseSensitive,
                collation: condition.collation,
                functionLeft: condition.functionLeft,
                functionRight: condition.functionRight
            }));
        // 🚫 Ignora JOIN se, após validação, não sobrar nenhuma condição válida
        if (conditionsPayload.length === 0) {
            continue;
        }
        // ✅ Adiciona apenas joins aceitáveis
        result[key] = {
            conditions: conditionsPayload,
            alias: joinOption.alias,
            typeJoin: joinOption.typeJoin,
            groupStart: joinOption.groupStart,
            groupEnd: joinOption.groupEnd
        };
    }
    return result;
};
const convertAdvancedJoinOptionPayloadToOption = (joinPayloads)=>{
    const result = {};
    for (const [key, joinPayload] of Object.entries(joinPayloads)){
        const conditions = joinPayload.conditions.map((condition, index)=>({
                id: `condition-${key}-${index}-${Date.now()}`,
                table: condition.table,
                leftColumn: condition.leftColumn,
                operator: condition.operator,
                rightColumn: condition.rightColumn,
                valueColumnType: condition.valueColumnType,
                rightValue: condition.rightValue,
                useValue: condition.useValue,
                logicalOperator: condition.logicalOperator,
                caseSensitive: condition.caseSensitive,
                collation: condition.collation,
                functionLeft: condition.functionLeft,
                functionRight: condition.functionRight,
                enumValores: [] // Valor padrão, pode ser preenchido depois se necessário
            }));
        result[key] = {
            conditions: conditions,
            alias: joinPayload.alias,
            typeJoin: joinPayload.typeJoin,
            groupStart: joinPayload.groupStart,
            groupEnd: joinPayload.groupEnd
        };
    }
    return result;
};
const convertSingleJoinOptionToPayload = (joinOption)=>{
    const conditionsPayload = joinOption.conditions.map((condition)=>({
            table: condition.table,
            leftColumn: condition.leftColumn,
            operator: condition.operator,
            rightColumn: condition.rightColumn,
            valueColumnType: condition.valueColumnType,
            rightValue: condition.rightValue,
            useValue: condition.useValue,
            logicalOperator: condition.logicalOperator,
            caseSensitive: condition.caseSensitive,
            collation: condition.collation,
            functionLeft: condition.functionLeft,
            functionRight: condition.functionRight
        }));
    return {
        conditions: conditionsPayload,
        alias: joinOption.alias,
        typeJoin: joinOption.typeJoin,
        groupStart: joinOption.groupStart,
        groupEnd: joinOption.groupEnd
    };
};
const convertSingleJoinOptionPayloadToOption = (joinPayload)=>{
    const conditions = joinPayload.conditions.map((condition, index)=>({
            id: `condition-${index}-${Date.now()}`,
            table: condition.table,
            leftColumn: condition.leftColumn,
            operator: condition.operator,
            rightColumn: condition.rightColumn,
            valueColumnType: condition.valueColumnType,
            rightValue: condition.rightValue,
            useValue: condition.useValue,
            logicalOperator: condition.logicalOperator,
            caseSensitive: condition.caseSensitive,
            collation: condition.collation,
            functionLeft: condition.functionLeft,
            functionRight: condition.functionRight,
            enumValores: []
        }));
    return {
        conditions: conditions,
        alias: joinPayload.alias,
        typeJoin: joinPayload.typeJoin,
        groupStart: joinPayload.groupStart,
        groupEnd: joinPayload.groupEnd
    };
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/util/query_build_util/validateColumnExistence.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "sanitizeAdvancedConditions",
    ()=>sanitizeAdvancedConditions
]);
// 🔹 Função utilitária para validar colunas
const buildColumnMap = (columns)=>{
    const columnMap = new Map();
    columns.forEach((table)=>{
        columnMap.set(table.table_name, new Set(table.colunas.map((c)=>c.nome.toLowerCase())));
    });
    return columnMap;
};
const validateColumn = (fullColumnName, columnMap)=>{
    if (!fullColumnName) return false;
    let [tableName, columnName] = fullColumnName.split(".");
    columnName = columnName?.toLowerCase() ?? tableName?.toLowerCase();
    if (!columnName) return false;
    if (fullColumnName.includes(".")) {
        // validar em tabela específica
        return columnMap.get(tableName)?.has(columnName) ?? false;
    } else {
        // procurar em qualquer tabela
        return Array.from(columnMap.values()).some((cols)=>cols.has(columnName));
    }
};
const sanitizeAdvancedConditions = (prevCond, columns, baseTable, table_list)=>{
    let changed = false;
    const newCond = {};
    const removedJoins = [];
    const columnMap = buildColumnMap(columns);
    for (const [key, option] of Object.entries(prevCond)){
        const validConditions = option.conditions.filter((cond)=>{
            // remover condições que envolvem a tabela base (não pode ser join)
            if (cond.table && cond.table === baseTable) return false;
            // validar se tabela ainda existe
            const tableExists = cond.table ? table_list.includes(cond.table) : true;
            if (!tableExists) return false;
            const leftValid = validateColumn(cond.leftColumn, columnMap);
            let rightValid = true;
            if (!cond.useValue && cond.rightColumn) {
                rightValid = validateColumn(cond.rightColumn, columnMap);
            }
            return leftValid && rightValid;
        });
        if (validConditions.length === 0) {
            changed = true;
            removedJoins.push(key);
            continue;
        }
        if (validConditions.length !== option.conditions.length) {
            changed = true;
        }
        newCond[key] = {
            ...option,
            conditions: validConditions
        };
    }
    return {
        newCond,
        removedJoins,
        changed
    };
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/hook/useDatabaseMetadata.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useDatabaseMetadata",
    ()=>useDatabaseMetadata
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$services$2f$metadata_DB$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/services/metadata_DB.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$SessionContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/context/SessionContext.tsx [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function useDatabaseMetadata(op) {
    _s();
    const { user } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$SessionContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSession"])();
    const [metadata, setMetadata] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [initmetadata, setInitmetadata] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const fetchMetadata = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useDatabaseMetadata.useCallback[fetchMetadata]": async ()=>{
            setLoading(true);
            setError(null);
            let isCancelled = false;
            try {
                // 1. Busca informações gerais
                const baseMetadata = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$services$2f$metadata_DB$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fetchSyncMetadata"])();
                if (isCancelled) return;
                // 2. Busca lista de tabelas
                const tables = op ? [] : await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$services$2f$metadata_DB$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fetchTables"])();
                if (isCancelled) return;
                const initial = {
                    ...baseMetadata,
                    table_names: tables.map({
                        "useDatabaseMetadata.useCallback[fetchMetadata]": (t)=>({
                                name: t,
                                rowcount: -1
                            })
                    }["useDatabaseMetadata.useCallback[fetchMetadata]"])
                };
                setMetadata(initial);
            } catch (err) {
                if (!isCancelled) {
                    setError(err?.message || "Erro inesperado ao buscar metadados");
                }
            } finally{
                setInitmetadata(true);
                if (!isCancelled) {
                    setLoading(false);
                }
            }
            return ({
                "useDatabaseMetadata.useCallback[fetchMetadata]": ()=>{
                    isCancelled = true;
                }
            })["useDatabaseMetadata.useCallback[fetchMetadata]"];
        }
    }["useDatabaseMetadata.useCallback[fetchMetadata]"], []);
    // 🔹 Consome SSE para atualizar contagem de linhas das tabelas
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useDatabaseMetadata.useEffect": ()=>{
            console.info("aviso no ficheiro useDatabaseMetadata desabilitei a contagem de registro das tabelas por erros linha 59");
            let cancel = true;
            if ("TURBOPACK compile-time truthy", 1) return;
            //TURBOPACK unreachable
            ;
            const eventSource = undefined;
        }
    }["useDatabaseMetadata.useEffect"], [
        user,
        initmetadata,
        setMetadata
    ]);
    // 🔹 Busca inicial dos metadados
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useDatabaseMetadata.useEffect": ()=>{
            let cancel = false;
            ({
                "useDatabaseMetadata.useEffect": async ()=>{
                    if (!cancel) {
                        await fetchMetadata();
                    }
                }
            })["useDatabaseMetadata.useEffect"]();
            return ({
                "useDatabaseMetadata.useEffect": ()=>{
                    cancel = true;
                }
            })["useDatabaseMetadata.useEffect"];
        }
    }["useDatabaseMetadata.useEffect"], [
        fetchMetadata
    ]);
    return {
        metadata,
        setMetadata,
        loading,
        error,
        refresh: fetchMetadata
    };
}
_s(useDatabaseMetadata, "TZUN4U8fisKPHKdvoTUbndHzf6M=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$SessionContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSession"]
    ];
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/hook/localStoreUse.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "clearDataKey",
    ()=>clearDataKey,
    "clearOldData",
    ()=>clearOldData,
    "default",
    ()=>__TURBOPACK__default__export__
]);
// hooks/usePersistedState.ts
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
// Cache para instâncias do banco
const dbCache = new Map();
// Utilitário IndexedDB melhorado
async function openDB(dbName, storeName) {
    const cacheKey = `${dbName}_${storeName}`;
    if (dbCache.has(cacheKey)) {
        return dbCache.get(cacheKey);
    }
    return new Promise((resolve, reject)=>{
        const request = indexedDB.open(dbName, 1);
        request.onupgradeneeded = (event)=>{
            const db = event.target.result;
            if (!db.objectStoreNames.contains(storeName)) {
                db.createObjectStore(storeName, {
                    keyPath: "key"
                });
            }
        };
        request.onsuccess = ()=>{
            const db = request.result;
            dbCache.set(cacheKey, db);
            resolve(db);
        };
        request.onerror = ()=>reject(request.error);
    });
}
// ✅ Salvar em IndexedDB (tratando null e undefined)
// ===============================
// ===============================
// ✅ Salvar em IndexedDB (tratando Set, Map, Date, null e undefined)
// ===============================
async function saveBinary(dbName, storeName, key, data) {
    try {
        const db = await openDB(dbName, storeName);
        const tx = db.transaction(storeName, "readwrite");
        const store = tx.objectStore(storeName);
        // 🔹 Serializar com suporte a tipos especiais
        const json = JSON.stringify(data, replacer);
        // 🔹 Converter para binário antes de salvar
        const binary = new TextEncoder().encode(json);
        await new Promise((resolve, reject)=>{
            const request = store.put({
                key,
                value: binary,
                timestamp: Date.now()
            });
            request.onsuccess = ()=>resolve();
            request.onerror = ()=>reject(request.error);
        });
    } catch (error) {
        console.error(`Erro ao salvar ${key} no IndexedDB:`, error);
        throw error;
    }
}
// ===============================
// 🔁 Replacer customizado para JSON.stringify
// ===============================
function replacer(_key, value) {
    if (value instanceof Set) {
        return {
            __type: "Set",
            values: Array.from(value)
        };
    }
    if (value instanceof Map) {
        return {
            __type: "Map",
            entries: Array.from(value.entries())
        };
    }
    if (value instanceof Date) {
        return {
            __type: "Date",
            value: value.toISOString()
        };
    }
    if (value === null) {
        return {
            __type: "null"
        };
    }
    if (value === undefined) {
        return {
            __type: "undefined"
        };
    }
    return value;
}
// ===============================
// ✅ Ler do IndexedDB (reconvertendo null e undefined)
// ===============================
// ===============================
// ✅ Ler do IndexedDB (reconvertendo tipos especiais, null e undefined)
// ===============================
async function loadBinary(dbName, storeName, key, fallback) {
    try {
        const db = await openDB(dbName, storeName);
        const tx = db.transaction(storeName, "readonly");
        const store = tx.objectStore(storeName);
        return new Promise((resolve)=>{
            const request = store.get(key);
            request.onsuccess = ()=>{
                if (request.result?.value) {
                    try {
                        const json = new TextDecoder().decode(request.result.value);
                        const parsed = JSON.parse(json, reviver); // 👈 usar reviver customizado
                        resolve(parsed);
                    } catch (parseError) {
                        console.error(`Erro ao parsear dados de ${key}:`, parseError);
                        resolve(fallback);
                    }
                } else {
                    resolve(fallback);
                }
            };
            request.onerror = ()=>{
                console.error(`Erro ao carregar ${key} do IndexedDB:`, request.error);
                resolve(fallback);
            };
        });
    } catch (error) {
        console.error(`Erro ao acessar IndexedDB para ${key}:`, error);
        return fallback;
    }
}
// ===============================
// 🔁 Reviver customizado para JSON.parse
// ===============================
function reviver(_key, value) {
    if (value && typeof value === "object" && "__type" in value) {
        switch(value.__type){
            case "null":
                return null;
            case "undefined":
                return undefined;
            case "Set":
                return new Set(value.values);
            case "Map":
                return new Map(value.entries);
            case "Date":
                return new Date(value.value);
            default:
                return value;
        }
    }
    return value;
}
async function clearOldData(dbName, storeName, maxAge = 30 * 24 * 60 * 60 * 1000) {
    try {
        const db = await openDB(dbName, storeName);
        const tx = db.transaction(storeName, "readwrite");
        const store = tx.objectStore(storeName);
        const cutoffTime = Date.now() - maxAge;
        const request = store.openCursor();
        request.onsuccess = ()=>{
            const cursor = request.result;
            if (cursor) {
                if (cursor.value.timestamp < cutoffTime) {
                    cursor.delete();
                }
                cursor.continue();
            }
        };
    } catch (error) {
        console.error('Erro ao limpar dados antigos:', error);
    }
}
async function clearDataKey(dbName, storeName, key) {
    try {
        const db = await openDB(dbName, storeName);
        const tx = db.transaction(storeName, "readwrite");
        const store = tx.objectStore(storeName);
        await new Promise((resolve, reject)=>{
            const request = store.delete(key);
            request.onsuccess = ()=>{
                console.log(`🗑️ Dado com chave "${key}" removido de ${storeName}`);
                resolve();
            };
            request.onerror = ()=>{
                console.error(`Erro ao deletar chave "${key}" do IndexedDB:`, request.error);
                reject(request.error);
            };
        });
    } catch (error) {
        console.error("Erro ao limpar dado específico do IndexedDB:", error);
    }
}
// Hook persistente com IndexedDB
function usePersistedState(key, initialValue) {
    _s();
    const [state, setState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialValue);
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const isInitialMount = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(true);
    // Carregar dados na inicialização
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "usePersistedState.useEffect": ()=>{
            let mounted = true;
            const loadData = {
                "usePersistedState.useEffect.loadData": async ()=>{
                    try {
                        setIsLoading(true);
                        const data = await loadBinary("AppDB", "AppStore", key, initialValue);
                        if (mounted) {
                            setState(data);
                            setIsLoading(false);
                        }
                    } catch (error) {
                        console.error(`Erro ao carregar estado persistente ${key}:`, error);
                        if (mounted) {
                            setIsLoading(false);
                        }
                    }
                }
            }["usePersistedState.useEffect.loadData"];
            loadData();
            return ({
                "usePersistedState.useEffect": ()=>{
                    mounted = false;
                }
            })["usePersistedState.useEffect"];
        }
    }["usePersistedState.useEffect"], [
        key
    ]);
    const clearKey = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "usePersistedState.useCallback[clearKey]": ()=>{
            clearDataKey("AppDB", "AppStore", key);
        }
    }["usePersistedState.useCallback[clearKey]"], []);
    // Salvar dados quando o estado muda
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "usePersistedState.useEffect": ()=>{
            // Não salvar na montagem inicial
            if (isInitialMount.current) {
                isInitialMount.current = false;
                return;
            }
            // Debounce para evitar salvamentos muito frequentes
            const timeoutId = setTimeout({
                "usePersistedState.useEffect.timeoutId": ()=>{
                    saveBinary("AppDB", "AppStore", key, state).catch({
                        "usePersistedState.useEffect.timeoutId": (error)=>{
                            console.error(`Erro ao salvar estado ${key}:`, error);
                        }
                    }["usePersistedState.useEffect.timeoutId"]);
                }
            }["usePersistedState.useEffect.timeoutId"], 500);
            return ({
                "usePersistedState.useEffect": ()=>clearTimeout(timeoutId)
            })["usePersistedState.useEffect"];
        }
    }["usePersistedState.useEffect"], [
        key,
        state
    ]);
    return [
        state,
        setState,
        clearKey,
        isLoading,
        clearOldData
    ];
}
_s(usePersistedState, "1G46M1LhmcK0Szg5/ukGnRG5tIU=");
const __TURBOPACK__default__export__ = usePersistedState;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/hook/useTable.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useTableColumns",
    ()=>useTableColumns
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$constant$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/constant/index.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
;
const useTableColumns = (tables)=>{
    _s();
    const [searchTerm, setSearchTerm] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [filterType, setFilterType] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('all');
    const [sortBy, setSortBy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('nome');
    const [sortOrder, setSortOrder] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('asc');
    const [currentPage, setCurrentPage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(1);
    const filteredAndSortedColumns = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useTableColumns.useMemo[filteredAndSortedColumns]": ()=>{
            if (!tables || !Array.isArray(tables)) return [];
            const allColumns = [];
            for (const table of tables){
                const tableName = table.table_name ?? 'desconhecida';
                const colunasComTabela = new Set(table.colunas.map({
                    "useTableColumns.useMemo[filteredAndSortedColumns]": (col)=>({
                            ...col,
                            tableName
                        })
                }["useTableColumns.useMemo[filteredAndSortedColumns]"]));
                allColumns.push(...colunasComTabela);
            }
            const filtered = allColumns.filter({
                "useTableColumns.useMemo[filteredAndSortedColumns].filtered": (column)=>{
                    const matchesSearch = column.nome.toLowerCase().trim().includes(searchTerm.toLowerCase().trim()) || column.tableName.toLowerCase().trim().includes(searchTerm.toLowerCase().trim());
                    const matchesFilter = filterType === 'all' || filterType === 'primary' && column.is_primary_key || filterType === 'nullable' && column.is_nullable || filterType === 'enum' && column.enum_valores_encontrados?.length || __TURBOPACK__imported__module__$5b$project$5d2f$constant$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FILTER_TYPE_MAP"][filterType]?.includes(column?.tipo);
                    return matchesSearch && matchesFilter;
                }
            }["useTableColumns.useMemo[filteredAndSortedColumns].filtered"]);
            return filtered.sort({
                "useTableColumns.useMemo[filteredAndSortedColumns]": (a, b)=>{
                    const aVal = a[sortBy]?.toString().toLowerCase() ?? '';
                    const bVal = b[sortBy]?.toString().toLowerCase() ?? '';
                    const direction = sortOrder === 'asc' ? 1 : -1;
                    return aVal.localeCompare(bVal) * direction;
                }
            }["useTableColumns.useMemo[filteredAndSortedColumns]"]);
        }
    }["useTableColumns.useMemo[filteredAndSortedColumns]"], [
        tables,
        searchTerm,
        filterType,
        sortBy,
        sortOrder
    ]);
    return {
        searchTerm,
        setSearchTerm,
        filterType,
        setFilterType,
        sortBy,
        setSortBy,
        sortOrder,
        setSortOrder,
        currentPage,
        setCurrentPage,
        filteredAndSortedColumns
    };
};
_s(useTableColumns, "hIu0tzJw3pj81EjH8zRTat1C31Y=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/hook/useRelatorio.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useRelatorio",
    ()=>useRelatorio
]);
// import { useSessionTask } from '@/app/task/contexts/UserContext';
var __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$SessionContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/context/SessionContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$axios$40$1$2e$13$2e$5$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/axios@1.13.5/node_modules/axios/lib/axios.js [app-client] (ecmascript)"); // Importante para verificar se o erro é do Axios
var _s = __turbopack_context__.k.signature();
;
;
;
const useRelatorio = ()=>{
    _s();
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [success, setSuccess] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [progress, setProgress] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const { api } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$SessionContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSession"])();
    const reset = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useRelatorio.useCallback[reset]": ()=>{
            setError(null);
            setSuccess(false);
            setProgress(0);
        }
    }["useRelatorio.useCallback[reset]"], []);
    const baixarArquivo = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useRelatorio.useCallback[baixarArquivo]": (blob, filename = `relatorio_${Date.now()}.pdf`)=>{
            try {
                const url = URL.createObjectURL(blob);
                const link = document.createElement('a');
                link.href = url;
                link.download = filename;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                setTimeout({
                    "useRelatorio.useCallback[baixarArquivo]": ()=>URL.revokeObjectURL(url)
                }["useRelatorio.useCallback[baixarArquivo]"], 1000);
            } catch (err) {
                console.error('Erro ao baixar arquivo:', err);
                setError('Falha ao tentar baixar o arquivo gerado.');
            }
        }
    }["useRelatorio.useCallback[baixarArquivo]"], []);
    const gerarRelatorio = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useRelatorio.useCallback[gerarRelatorio]": async (payload)=>{
            if (!payload) {
                setError('Nenhum dado foi fornecido para gerar o relatório.');
                return;
            }
            reset();
            setIsLoading(true);
            setProgress(10);
            try {
                setProgress(25);
                const endpointMap = {
                    query: '/relatorio/gerar-relatorio-query',
                    metadados: '/relatorio/gerar-relatorio',
                    analises: '/relatorio/gerar-relatorio-analise',
                    projetos: '/relatorio/gerar-relatorio-projetos',
                    custom: '/relatorio/gerar-relatorio-custom',
                    tarefas: '/relatorio/gerar-relatorio-tarefas'
                };
                const endpoint = endpointMap[payload.tipo || 'metadados'];
                // 🚀 CORREÇÃO 1: Timeout aumentado para 60s (ou removido)
                const response = await api.post(endpoint, payload, {
                    responseType: 'blob',
                    timeout: 60000
                });
                setProgress(60);
                const blob = response.data;
                if (!blob || blob.size === 0) {
                    throw new Error('O arquivo retornado está vazio ou corrompido.');
                }
                // Extrai o nome do arquivo, se informado pelo backend
                const contentDisposition = response.headers['content-disposition'];
                let filename = `relatorio_${payload.tipo || 'generico'}_${Date.now()}.${payload.parametros?.formato || "pdf"}`;
                if (contentDisposition) {
                    const match = contentDisposition.match(/filename="?([^"]+)"?/);
                    if (match && match[1]) filename = match[1];
                }
                setProgress(90);
                baixarArquivo(blob, filename);
                setSuccess(true);
                setProgress(100);
            } catch (err) {
                console.error('Erro ao gerar relatório:', err);
                let errorMessage = 'Erro inesperado ao gerar relatório.';
                // 🚀 CORREÇÃO 2: Lidar com o Blob de erro do Axios
                if (__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$axios$40$1$2e$13$2e$5$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].isAxiosError(err) && err.response?.data instanceof Blob) {
                    try {
                        // Como pedimos um Blob, o Axios converteu o JSON de erro do backend num Blob. 
                        // Temos de o ler de volta para texto para mostrar ao utilizador!
                        const errorText = await err.response.data.text();
                        const parsedError = JSON.parse(errorText);
                        errorMessage = parsedError.mensagem || parsedError.erro || `Erro ${err.response.status}`;
                    } catch (parseErr) {
                        errorMessage = `Erro ${err.response?.status}: Falha na requisição.`;
                    }
                } else if (err instanceof Error) {
                    errorMessage = err.message;
                }
                setError(errorMessage);
                setSuccess(false);
            } finally{
                setIsLoading(false);
                setTimeout({
                    "useRelatorio.useCallback[gerarRelatorio]": ()=>setProgress(0)
                }["useRelatorio.useCallback[gerarRelatorio]"], 1500);
            }
        }
    }["useRelatorio.useCallback[gerarRelatorio]"], [
        api,
        baixarArquivo,
        reset
    ]);
    return {
        gerarRelatorio,
        baixarArquivo,
        isLoading,
        error,
        success,
        progress,
        reset
    };
};
_s(useRelatorio, "Pd00HEtqDX8b+GSZWPGGhsuayio=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$SessionContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSession"]
    ];
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/hook/useTransferStream.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useSSEStream",
    ()=>useSSEStream
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
const MAX_MESSAGES = 400; // evita explodir memória
function pushLimited(prev, msg) {
    const next = [
        ...prev,
        msg
    ];
    if (next.length <= MAX_MESSAGES) return next;
    return next.slice(next.length - MAX_MESSAGES);
}
function useSSEStream({ url, params = {}, autoStart = false, autoRetry = true, retryDelay = 2000 }) {
    _s();
    const [state, setState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        messages: [],
        isRunning: false,
        error: null
    });
    const eventSourceRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const retryTimeout = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    // marca se o fechamento foi intencional (cancel/done) para não auto-retry
    const manuallyStoppedRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const startedOnceRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    // params estável (evita reconectar por causa de objetos novos a cada render)
    const stableParams = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useSSEStream.useMemo[stableParams]": ()=>params
    }["useSSEStream.useMemo[stableParams]"], [
        JSON.stringify(params)
    ]);
    const buildUrl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useSSEStream.useCallback[buildUrl]": ()=>{
            const sp = new URLSearchParams();
            Object.entries(stableParams || {}).forEach({
                "useSSEStream.useCallback[buildUrl]": ([k, v])=>{
                    if (v === undefined || v === null) return;
                    sp.set(k, String(v));
                }
            }["useSSEStream.useCallback[buildUrl]"]);
            const qs = sp.toString();
            return qs ? `${url}?${qs}` : url;
        }
    }["useSSEStream.useCallback[buildUrl]"], [
        url,
        stableParams
    ]);
    const clearRetry = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useSSEStream.useCallback[clearRetry]": ()=>{
            if (retryTimeout.current) {
                clearTimeout(retryTimeout.current);
                retryTimeout.current = null;
            }
        }
    }["useSSEStream.useCallback[clearRetry]"], []);
    const stopStream = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useSSEStream.useCallback[stopStream]": ()=>{
            manuallyStoppedRef.current = true;
            clearRetry();
            eventSourceRef.current?.close();
            eventSourceRef.current = null;
            setState({
                "useSSEStream.useCallback[stopStream]": (prev)=>({
                        ...prev,
                        isRunning: false
                    })
            }["useSSEStream.useCallback[stopStream]"]);
        }
    }["useSSEStream.useCallback[stopStream]"], [
        clearRetry
    ]);
    const startStream = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useSSEStream.useCallback[startStream]": ()=>{
            // sempre que inicia manualmente, não é "stopped"
            manuallyStoppedRef.current = false;
            clearRetry();
            eventSourceRef.current?.close();
            eventSourceRef.current = null;
            const streamUrl = buildUrl();
            setState({
                messages: [],
                isRunning: true,
                error: null
            });
            const base = ("TURBOPACK compile-time value", "http://localhost:8000/") || "";
            const fullUrl = base + streamUrl;
            const es = new EventSource(fullUrl, {
                withCredentials: true
            });
            eventSourceRef.current = es;
            const pushMsg = {
                "useSSEStream.useCallback[startStream].pushMsg": (msg)=>{
                    setState({
                        "useSSEStream.useCallback[startStream].pushMsg": (prev)=>({
                                ...prev,
                                messages: pushLimited(prev.messages, msg)
                            })
                    }["useSSEStream.useCallback[startStream].pushMsg"]);
                }
            }["useSSEStream.useCallback[startStream].pushMsg"];
            const endOk = {
                "useSSEStream.useCallback[startStream].endOk": (msg)=>{
                    if (msg) pushMsg(msg);
                    es.close();
                    eventSourceRef.current = null;
                    manuallyStoppedRef.current = true; // evita retry depois de done
                    setState({
                        "useSSEStream.useCallback[startStream].endOk": (prev)=>({
                                ...prev,
                                isRunning: false
                            })
                    }["useSSEStream.useCallback[startStream].endOk"]);
                }
            }["useSSEStream.useCallback[startStream].endOk"];
            // ✅ Mensagem default (quando backend usa só `data:` sem `event:`)
            es.onmessage = ({
                "useSSEStream.useCallback[startStream]": (event)=>{
                    pushMsg(event.data);
                }
            })["useSSEStream.useCallback[startStream]"];
            // ✅ Eventos nomeados (quando backend usa `event: log/status/...`)
            es.addEventListener("status", {
                "useSSEStream.useCallback[startStream]": (e)=>{
                    const data = e.data;
                    pushMsg(`STATUS: ${data}`);
                }
            }["useSSEStream.useCallback[startStream]"]);
            es.addEventListener("log", {
                "useSSEStream.useCallback[startStream]": (e)=>{
                    const data = e.data;
                    pushMsg(data);
                }
            }["useSSEStream.useCallback[startStream]"]);
            es.addEventListener("warning", {
                "useSSEStream.useCallback[startStream]": (e)=>{
                    const data = e.data;
                    pushMsg(`⚠️ ${data}`);
                }
            }["useSSEStream.useCallback[startStream]"]);
            // ⚠️ "error" é especial no EventSource:
            // - Existe o es.onerror (evento de transporte)
            // - E pode existir "event: error" vindo do servidor
            es.addEventListener("error", {
                "useSSEStream.useCallback[startStream]": (e)=>{
                    const data = e.data;
                    setState({
                        "useSSEStream.useCallback[startStream]": (prev)=>({
                                ...prev,
                                error: data || "Erro no stream",
                                isRunning: false
                            })
                    }["useSSEStream.useCallback[startStream]"]);
                // não fecha aqui automaticamente, deixa o es.onerror gerir o transporte
                }
            }["useSSEStream.useCallback[startStream]"]);
            es.addEventListener("done", {
                "useSSEStream.useCallback[startStream]": (e)=>{
                    const data = e.data;
                    endOk(data || "done");
                }
            }["useSSEStream.useCallback[startStream]"]);
            es.addEventListener("final", {
                "useSSEStream.useCallback[startStream]": (e)=>{
                    const data = e.data;
                    endOk(data || "final");
                }
            }["useSSEStream.useCallback[startStream]"]);
            // ❌ erro de transporte / conexão
            es.onerror = ({
                "useSSEStream.useCallback[startStream]": ()=>{
                    es.close();
                    eventSourceRef.current = null;
                    setState({
                        "useSSEStream.useCallback[startStream]": (prev)=>({
                                ...prev,
                                isRunning: false,
                                error: prev.error ?? "Erro na conexão com o servidor"
                            })
                    }["useSSEStream.useCallback[startStream]"]);
                    // retry só se não foi cancelado e não terminou (done/final)
                    if (autoRetry && !manuallyStoppedRef.current) {
                        retryTimeout.current = setTimeout({
                            "useSSEStream.useCallback[startStream]": ()=>{
                                startStream();
                            }
                        }["useSSEStream.useCallback[startStream]"], retryDelay);
                    }
                }
            })["useSSEStream.useCallback[startStream]"];
            startedOnceRef.current = true;
        }
    }["useSSEStream.useCallback[startStream]"], [
        autoRetry,
        retryDelay,
        buildUrl,
        clearRetry
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useSSEStream.useEffect": ()=>{
            if (autoStart && !startedOnceRef.current) startStream();
            return ({
                "useSSEStream.useEffect": ()=>{
                    stopStream();
                }
            })["useSSEStream.useEffect"];
        // eslint-disable-next-line react-hooks/exhaustive-deps
        }
    }["useSSEStream.useEffect"], []); // mantém o comportamento: só autoStart 1x no mount
    return {
        ...state,
        startStream,
        stopStream
    };
}
_s(useSSEStream, "qcN3FrFU7q3BbPdFzkhGO2hpnfg=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/constant/index.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BUTTON_STYLES",
    ()=>BUTTON_STYLES,
    "CLASSNAME_BUTTON",
    ()=>CLASSNAME_BUTTON,
    "FILTER_OPTIONS",
    ()=>FILTER_OPTIONS,
    "FILTER_TYPE_MAP",
    ()=>FILTER_TYPE_MAP,
    "MOBILE_MENU_STYLES",
    ()=>MOBILE_MENU_STYLES,
    "Style_tabela_resultados",
    ()=>Style_tabela_resultados,
    "databases",
    ()=>databases,
    "operators",
    ()=>operators,
    "themeClassesMap",
    ()=>themeClassesMap,
    "tiposPorBanco",
    ()=>tiposPorBanco
]);
const databases = [
    {
        id: "postgresql",
        name: "PostgreSQL",
        icon: "🟣",
        color: "bg-purple-500",
        port: "5432"
    },
    {
        id: "mysql",
        name: "MySQL",
        icon: "🟠",
        color: "bg-orange-500",
        port: "3306"
    },
    {
        id: "sqlserver",
        name: "SQL Server",
        icon: "🔷",
        color: "bg-blue-500",
        port: "1433"
    },
    {
        id: "oracle",
        name: "Oracle",
        icon: "🔴",
        color: "bg-red-500",
        port: "1521"
    },
    {
        id: "mongodb",
        name: "MongoDB",
        icon: "🟢",
        color: "bg-green-500",
        port: "27017"
    },
    {
        id: "sqlite",
        name: "SQLite",
        icon: "⚫",
        color: "bg-gray-500",
        port: ""
    }
];
const BUTTON_STYLES = {
    base: "text-sm font-medium py-2 px-4 rounded-lg transition-all flex items-center gap-2",
    disabled: "disabled:bg-gray-400 disabled:cursor-not-allowed disabled:opacity-50",
    primary: "bg-gray-100 text-gray-700 border-gray-200 hover:bg-gray-200",
    selection: "bg-purple-100 text-purple-700 border-purple-200",
    danger: "bg-red-500 hover:bg-red-600 text-white",
    close: "bg-gray-100 hover:bg-gray-200 text-gray-800",
    report: `
    px-4 py-2 rounded-lg font-medium text-sm
    bg-gradient-to-r from-green-500 to-green-600 
    hover:from-green-600 hover:to-green-700
    text-white shadow-lg hover:shadow-xl
    transform hover:scale-105 active:scale-95
    transition-all duration-200 ease-in-out
    flex items-center gap-2
    border-0 outline-none focus:ring-4 focus:ring-green-200
  `
};
const MOBILE_MENU_STYLES = {
    button: "w-full text-left px-4 py-3 hover:bg-gray-50 flex items-center gap-3",
    disabled: "disabled:text-gray-400",
    danger: "text-red-600",
    divider: "border-t border-gray-100"
};
const operators = [
    {
        value: '=',
        label: 'Igual a',
        icon: '='
    },
    {
        value: '!=',
        label: 'Diferente de',
        icon: '≠'
    },
    {
        value: '>',
        label: 'Maior que',
        icon: '>'
    },
    {
        value: '<',
        label: 'Menor que',
        icon: '<'
    },
    {
        value: '>=',
        label: 'Maior ou igual',
        icon: '≥'
    },
    {
        value: '<=',
        label: 'Menor ou igual',
        icon: '≤'
    },
    {
        value: 'Antes de',
        label: 'Antes de',
        icon: '⏳'
    },
    {
        value: 'Depois de',
        label: 'Depois de',
        icon: '⏳'
    },
    {
        value: 'Contém',
        label: 'Contém (LIKE)',
        icon: '∋'
    },
    {
        value: 'Não Contém',
        label: 'Não contém',
        icon: '∌'
    },
    {
        value: 'IN',
        label: 'Está em (IN)',
        icon: '∈'
    },
    {
        value: 'NOT IN',
        label: 'Não está em',
        icon: '∉'
    },
    {
        value: 'IS NULL',
        label: 'É NULL',
        icon: '∅'
    },
    {
        value: 'IS NOT NULL',
        label: 'Não é NULL',
        icon: '∄'
    },
    {
        value: 'Entre',
        label: 'Entre',
        icon: '∈'
    }
];
const themeClassesMap = {
    dark: {
        container: 'bg-gray-900 border-gray-700 text-white',
        card: 'bg-gray-800 hover:bg-gray-700 border-gray-600',
        cardSelected: 'bg-blue-900/30 border-blue-600 ring-2 ring-blue-500/50',
        input: 'bg-gray-800 border-gray-600 text-white placeholder-gray-400',
        button: 'bg-gray-700 hover:bg-gray-600 text-white border-gray-600',
        selectButton: 'bg-blue-700 hover:bg-blue-600 text-white border-blue-600'
    },
    light: {
        container: 'bg-white border-gray-200 text-gray-800',
        card: 'bg-gray-50 hover:bg-gray-100 border-gray-200',
        cardSelected: 'bg-blue-50 border-blue-300 ring-2 ring-blue-200',
        input: 'bg-white border-gray-300 text-gray-900 placeholder-gray-500',
        button: 'bg-gray-100 hover:bg-gray-200 text-gray-700 border-gray-300',
        selectButton: 'bg-blue-100 hover:bg-blue-200 text-blue-700 border-blue-300'
    }
};
const tiposPorBanco = {
    postgresql: [
        'varchar',
        'char',
        'text',
        'boolean',
        'integer',
        'bigint',
        'smallint',
        'decimal',
        'numeric',
        'real',
        'double precision',
        'money',
        'date',
        'timestamp without time zone',
        'timestamp with time zone',
        'time',
        'uuid',
        'json',
        'jsonb',
        'bytea',
        'geometry',
        'geography',
        'point',
        'linestring',
        'polygon',
        'inet',
        'cidr',
        'macaddr',
        'citext',
        'tsvector',
        'tsquery',
        'vector'
    ],
    mysql: [
        'varchar',
        'char',
        'text',
        'tinytext',
        'mediumtext',
        'longtext',
        'int',
        'integer',
        'bigint',
        'smallint',
        'tinyint',
        'mediumint',
        'decimal',
        'double',
        'float',
        'date',
        'datetime',
        'timestamp',
        'time',
        'year',
        'json',
        'binary',
        'varbinary',
        'blob',
        'tinyblob',
        'mediumblob',
        'longblob',
        'enum',
        'set',
        'geometry',
        'point',
        'polygon'
    ],
    sqlite: [
        'text',
        'integer',
        'real',
        'numeric',
        'blob',
        'date',
        'datetime',
        'boolean'
    ],
    sqlserver: [
        'varchar',
        'nvarchar',
        'char',
        'nchar',
        'text',
        'int',
        'bigint',
        'smallint',
        'tinyint',
        'decimal',
        'numeric',
        'float',
        'real',
        'date',
        'datetime',
        'datetime2',
        'smalldatetime',
        'time',
        'bit',
        'uniqueidentifier',
        'xml',
        'varbinary',
        'binary',
        'image',
        'money',
        'smallmoney'
    ],
    oracle: [
        'varchar2',
        'nvarchar2',
        'char',
        'nchar',
        'clob',
        'nclob',
        'bfile',
        'number',
        'float',
        'binary_float',
        'binary_double',
        'date',
        'timestamp',
        'timestamp with time zone',
        'timestamp with local time zone',
        'blob',
        'raw',
        'long',
        'boolean',
        'xmltype'
    ],
    mongodb: [
        'string',
        'int',
        'long',
        'double',
        'decimal',
        'boolean',
        'date',
        'timestamp',
        'object',
        'array',
        'null',
        'objectId',
        'binary',
        'regex'
    ]
};
const FILTER_OPTIONS = [
    {
        value: "all",
        label: "Todos os tipos"
    },
    {
        value: "primary",
        label: "Chaves primárias"
    },
    {
        value: "nullable",
        label: "Aceita NULL"
    },
    {
        value: "enum",
        label: "Com ENUM"
    },
    {
        value: "varchar",
        label: "TEXT"
    },
    {
        value: "integer",
        label: "NUMÉRICO"
    },
    {
        value: "datetime",
        label: "DATETIME"
    }
];
const FILTER_TYPE_MAP = {
    varchar: [
        'varchar',
        'char',
        'text',
        'string'
    ],
    integer: [
        'int',
        'integer',
        'bigint',
        'smallint',
        'decimal',
        'numeric',
        'double',
        'float',
        'real'
    ],
    datetime: [
        'timestamp',
        'datetime',
        'date',
        'time',
        'time with time zone',
        'timestamp with local time zone'
    ]
};
const Style_tabela_resultados = `
        .scrollbar-thin::-webkit-scrollbar {
          width: 4px;
          height: 4px;
        }
        .scrollbar-thumb-gray-300::-webkit-scrollbar-thumb {
          background-color: #d1d5db;
          border-radius: 2px;
        }
        .scrollbar-track-gray-100::-webkit-scrollbar-track {
          background-color: #f3f4f6;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb:hover {
          background-color: #9ca3af;
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
      `;
const CLASSNAME_BUTTON = [
    `"
    p-2 
    rounded-lg 
    bg-white 
    hover:bg-green-50 
    active:bg-green-100
    border border-green-200 
    hover:border-green-300
    shadow-sm 
    hover:shadow-md 
    active:shadow-sm
    transition-all 
    duration-200 
    ease-in-out
    focus:outline-none 
    focus:ring-2 
    focus:ring-green-500 
    focus:ring-opacity-50
    group
    disabled:opacity-50
    disabled:cursor-not-allowed
    disabled:hover:bg-white
    disabled:hover:shadow-sm
  `,
    `
      w-4 h-4 
      text-green-600 
      group-hover:text-green-700
      group-active:text-green-800
      transition-colors 
      duration-200
    `
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_9e1d34f6._.js.map