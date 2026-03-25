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
"[project]/app/component/date-input-component.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$types$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/types/index.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$func$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/util/func.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
const DatabaseDateInput = ({ value = '', onChange, dbType = __TURBOPACK__imported__module__$5b$project$5d2f$types$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DatabaseType"].DATE, displayFormat = 'YYYY-MM-DD', label = 'Data', required = false, placeholder = '', className = '', disabled = false, name = '', minDate, maxDate })=>{
    _s();
    const [inputValue, setInputValue] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DatabaseDateInput.useEffect": ()=>{
            if (value) {
                try {
                    const d = new Date(value);
                    if (!isNaN(d.getTime())) {
                        const local = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
                        const iso = local.toISOString();
                        switch((0, __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$func$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getHTMLInputType"])(dbType)){
                            case 'datetime-local':
                                setInputValue(iso.slice(0, 16));
                                break;
                            case 'date':
                                setInputValue(iso.slice(0, 10));
                                break;
                            default:
                                setInputValue(value);
                        }
                    } else {
                        setInputValue(value); // Para TEXT/VARCHAR ou formato inválido
                    }
                } catch  {
                    setInputValue(value);
                }
            }
        }
    }["DatabaseDateInput.useEffect"], [
        value,
        dbType
    ]);
    const handleChange = (e)=>{
        const raw = e.target.value;
        setInputValue(raw);
        let parsedDate = null;
        let currentError = '';
        if (dbType === __TURBOPACK__imported__module__$5b$project$5d2f$types$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DatabaseType"].VARCHAR || dbType === __TURBOPACK__imported__module__$5b$project$5d2f$types$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DatabaseType"].TEXT) {
            parsedDate = null;
            currentError = required && !raw ? 'Campo obrigatório' : '';
        } else {
            try {
                parsedDate = new Date(raw);
                if (!raw && required) {
                    currentError = 'Campo obrigatório';
                } else if (isNaN(parsedDate.getTime())) {
                    currentError = 'Data inválida';
                } else {
                    const min = minDate ? new Date(minDate) : null;
                    const max = maxDate ? new Date(maxDate) : null;
                    if (min && parsedDate < min) {
                        currentError = `Data mínima: ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$func$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatDisplay"])(min, displayFormat)}`;
                    } else if (max && parsedDate > max) {
                        currentError = `Data máxima: ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$func$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatDisplay"])(max, displayFormat)}`;
                    }
                }
            } catch  {
                currentError = 'Data inválida';
            }
        }
        setError(currentError);
        if (onChange) {
            onChange({
                target: {
                    name,
                    value: raw
                },
                isValid: currentError === '',
                rawValue: raw,
                databaseValue: (0, __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$func$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDatabaseFormattedValue"])(raw, dbType),
                databaseType: dbType
            });
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `w-full ${className}`,
        children: [
            label && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                htmlFor: name,
                className: "block text-sm font-medium text-gray-700 mb-1",
                children: [
                    label,
                    " ",
                    required && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-red-500",
                        children: "*"
                    }, void 0, false, {
                        fileName: "[project]/app/component/date-input-component.tsx",
                        lineNumber: 123,
                        columnNumber: 32
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/app/component/date-input-component.tsx",
                lineNumber: 122,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                id: name,
                name: name,
                type: (0, __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$func$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getHTMLInputType"])(dbType),
                value: inputValue,
                onChange: handleChange,
                placeholder: placeholder || displayFormat,
                disabled: disabled,
                min: minDate ? String(minDate) : undefined,
                max: maxDate ? String(maxDate) : undefined,
                className: `w-full px-3 py-2 border rounded-md shadow-sm
          focus:outline-none focus:ring-2 focus:ring-blue-500
          ${error ? 'border-red-400' : 'border-gray-300'}
          ${disabled ? 'bg-gray-100 cursor-not-allowed' : ''}`
            }, void 0, false, {
                fileName: "[project]/app/component/date-input-component.tsx",
                lineNumber: 127,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-sm text-red-600 mt-1 flex items-center gap-1",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "⚠️"
                    }, void 0, false, {
                        fileName: "[project]/app/component/date-input-component.tsx",
                        lineNumber: 145,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    " ",
                    error
                ]
            }, void 0, true, {
                fileName: "[project]/app/component/date-input-component.tsx",
                lineNumber: 144,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/app/component/date-input-component.tsx",
        lineNumber: 120,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(DatabaseDateInput, "IagXVXfMUbHfeJLpq1urFsCmq88=");
_c = DatabaseDateInput;
const __TURBOPACK__default__export__ = DatabaseDateInput;
var _c;
__turbopack_context__.k.register(_c, "DatabaseDateInput");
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
"[project]/app/component/DynamicInputByTypeWithNullable.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>DynamicInputByTypeWithNullable
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$date$2d$input$2d$component$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/component/date-input-component.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$services$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/services/index.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
var InputType = /*#__PURE__*/ function(InputType) {
    InputType["TEXT"] = "text";
    InputType["NUMBER"] = "number";
    InputType["DATE"] = "date";
    InputType["CHECKBOX"] = "checkbox";
    InputType["SELECT"] = "select";
    return InputType;
}(InputType || {});
function DynamicInputByTypeWithNullable({ type, value, onChange, placeholder, disabled, enum_values, is_nullable }) {
    _s();
    const input = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "DynamicInputByTypeWithNullable.useMemo[input]": ()=>{
            const lowerType = type.toLowerCase();
            if (enum_values && enum_values.length > 0) return "select";
            if (/boolean|tinyint\(1\)|bit|bool/.test(lowerType)) return "checkbox";
            if (/int/.test(lowerType) && !/float|decimal/.test(lowerType)) return "number";
            if (/float|double|decimal|numeric/.test(lowerType)) return "number";
            if (/date|timestamp|datetime/.test(lowerType)) return "date";
            if (/char|text|string/.test(lowerType)) return "text";
            return "text";
        }
    }["DynamicInputByTypeWithNullable.useMemo[input]"], [
        type,
        enum_values
    ]);
    const formatDecimal = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DynamicInputByTypeWithNullable.useCallback[formatDecimal]": (val)=>{
            const cleaned = val.replace(/[^\d.,]/g, '').replace(',', '.');
            const num = parseFloat(cleaned);
            return isNaN(num) ? '' : cleaned;
        }
    }["DynamicInputByTypeWithNullable.useCallback[formatDecimal]"], []);
    /** 🧹 Permite limpar valor quando o campo for nulo */ const renderNullableOption = (currentValue)=>{
        if (!is_nullable) return null;
        const isEmpty = currentValue === '' || currentValue === null || currentValue === undefined;
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            disabled: disabled,
            onClick: ()=>onChange(''),
            className: `text-xs text-gray-500 ml-2 underline hover:text-blue-600 ${isEmpty ? 'opacity-50' : ''}`,
            children: "NULL"
        }, void 0, false, {
            fileName: "[project]/app/component/DynamicInputByTypeWithNullable.tsx",
            lineNumber: 58,
            columnNumber: 7
        }, this);
    };
    switch(input){
        case "checkbox":
            {
                const isNumber = typeof value === 'number';
                const normalizedValue = isNumber ? value === 1 : String(value).toLowerCase() === 'true';
                const handleChange = (e)=>{
                    const selected = e.target.value === 'true';
                    if (isNumber) onChange(selected ? '1' : '0');
                    else onChange(String(selected));
                };
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                            disabled: disabled,
                            value: normalizedValue ? 'true' : 'false',
                            onChange: handleChange,
                            className: "w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                    value: "true",
                                    children: "Sim"
                                }, void 0, false, {
                                    fileName: "[project]/app/component/DynamicInputByTypeWithNullable.tsx",
                                    lineNumber: 90,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                    value: "false",
                                    children: "Não"
                                }, void 0, false, {
                                    fileName: "[project]/app/component/DynamicInputByTypeWithNullable.tsx",
                                    lineNumber: 91,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/component/DynamicInputByTypeWithNullable.tsx",
                            lineNumber: 84,
                            columnNumber: 11
                        }, this),
                        renderNullableOption(value)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/component/DynamicInputByTypeWithNullable.tsx",
                    lineNumber: 83,
                    columnNumber: 9
                }, this);
            }
        case "date":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$date$2d$input$2d$component$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        label: "",
                        name: "",
                        dbType: (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$services$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mapColumnTypeToDbType"])(type),
                        value: String(value),
                        onChange: (e)=>onChange(e.target.value),
                        disabled: disabled,
                        displayFormat: "YYYY-MM-DD"
                    }, void 0, false, {
                        fileName: "[project]/app/component/DynamicInputByTypeWithNullable.tsx",
                        lineNumber: 101,
                        columnNumber: 11
                    }, this),
                    renderNullableOption(value)
                ]
            }, void 0, true, {
                fileName: "[project]/app/component/DynamicInputByTypeWithNullable.tsx",
                lineNumber: 100,
                columnNumber: 9
            }, this);
        case "select":
            {
                const stringValue = String(value);
                const hasValue = stringValue && stringValue !== '';
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center w-full",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                            disabled: disabled,
                            value: hasValue ? stringValue : '',
                            onChange: (e)=>onChange(e.target.value),
                            className: "w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                    value: "",
                                    disabled: hasValue ? true : undefined,
                                    children: placeholder || 'Selecione uma opção'
                                }, void 0, false, {
                                    fileName: "[project]/app/component/DynamicInputByTypeWithNullable.tsx",
                                    lineNumber: 125,
                                    columnNumber: 13
                                }, this),
                                enum_values?.map((enumValue, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: enumValue,
                                        children: enumValue
                                    }, `${index}-${enumValue}`, false, {
                                        fileName: "[project]/app/component/DynamicInputByTypeWithNullable.tsx",
                                        lineNumber: 129,
                                        columnNumber: 15
                                    }, this))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/component/DynamicInputByTypeWithNullable.tsx",
                            lineNumber: 119,
                            columnNumber: 11
                        }, this),
                        renderNullableOption(value)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/component/DynamicInputByTypeWithNullable.tsx",
                    lineNumber: 118,
                    columnNumber: 9
                }, this);
            }
        case "number":
            if (/float|decimal|double|numeric/.test(type)) {
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                            disabled: disabled,
                            type: "text",
                            value: String(value),
                            onChange: (e)=>onChange(formatDecimal(e.target.value)),
                            placeholder: "0.00",
                            className: "w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        }, void 0, false, {
                            fileName: "[project]/app/component/DynamicInputByTypeWithNullable.tsx",
                            lineNumber: 143,
                            columnNumber: 13
                        }, this),
                        renderNullableOption(value)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/component/DynamicInputByTypeWithNullable.tsx",
                    lineNumber: 142,
                    columnNumber: 11
                }, this);
            }
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        disabled: disabled,
                        type: "number",
                        value: String(value),
                        onChange: (e)=>onChange(e.target.value),
                        className: "w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    }, void 0, false, {
                        fileName: "[project]/app/component/DynamicInputByTypeWithNullable.tsx",
                        lineNumber: 158,
                        columnNumber: 11
                    }, this),
                    renderNullableOption(value)
                ]
            }, void 0, true, {
                fileName: "[project]/app/component/DynamicInputByTypeWithNullable.tsx",
                lineNumber: 157,
                columnNumber: 9
            }, this);
        case "text":
        default:
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        disabled: disabled,
                        type: "text",
                        value: String(value),
                        onChange: (e)=>onChange(e.target.value),
                        placeholder: placeholder || 'Digite um valor',
                        className: "w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500",
                        maxLength: type.includes('char') ? 255 : undefined
                    }, void 0, false, {
                        fileName: "[project]/app/component/DynamicInputByTypeWithNullable.tsx",
                        lineNumber: 173,
                        columnNumber: 11
                    }, this),
                    renderNullableOption(value)
                ]
            }, void 0, true, {
                fileName: "[project]/app/component/DynamicInputByTypeWithNullable.tsx",
                lineNumber: 172,
                columnNumber: 9
            }, this);
    }
}
_s(DynamicInputByTypeWithNullable, "Wc2ntFK2e2PInknHiQh1wWJcQZ4=");
_c = DynamicInputByTypeWithNullable;
var _c;
__turbopack_context__.k.register(_c, "DynamicInputByTypeWithNullable");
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
"[project]/app/component/ResultadosQueryComponent/FieldEditor.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FieldEditor",
    ()=>FieldEditor
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$DynamicInputByTypeWithNullable$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/component/DynamicInputByTypeWithNullable.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/util/index.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/circle-alert.js [app-client] (ecmascript) <export default as AlertCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$key$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Key$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/key.js [app-client] (ecmascript) <export default as Key>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/lock.js [app-client] (ecmascript) <export default as Lock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pencil$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pencil$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/pencil.js [app-client] (ecmascript) <export default as Pencil>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/search.js [app-client] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/context/I18nContext.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
;
;
;
// Componente para campo individual
const FieldEditor = /*#__PURE__*/ _s(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].memo(_c = _s(({ qualifiedName, col, metadata, editedField, isEnabled, hasError, onFieldChange, onToggleEdit, onViewReference })=>{
    _s();
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useI18n"])(); // 👈 Adicionado para os textos internacionalizados
    const hasChanged = editedField.hasChanged; // 👈 Derivado da prop
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `bg-gray-50 rounded-xl p-4 border transition-colors ${hasChanged ? "border-blue-300 bg-blue-50/30 ring-2 ring-blue-50" : "border-gray-200"}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                htmlFor: qualifiedName || "",
                className: "flex flex-wrap items-center gap-2 mb-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: `text-sm ${hasChanged ? "text-blue-700 font-bold" : "text-gray-900 font-semibold"}`,
                        children: [
                            col.nome.substring(col.nome.indexOf(".") + 1),
                            !col.is_nullable && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-red-500 ml-0.5",
                                children: "*"
                            }, void 0, false, {
                                fileName: "[project]/app/component/ResultadosQueryComponent/FieldEditor.tsx",
                                lineNumber: 45,
                                columnNumber: 79
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/component/ResultadosQueryComponent/FieldEditor.tsx",
                        lineNumber: 44,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    col.is_primary_key && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$util$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
                        color: "yellow",
                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$key$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Key$3e$__["Key"], {
                            className: "w-3.5 h-3.5"
                        }, void 0, false, {
                            fileName: "[project]/app/component/ResultadosQueryComponent/FieldEditor.tsx",
                            lineNumber: 49,
                            columnNumber: 39
                        }, void 0),
                        text: "PK"
                    }, void 0, false, {
                        fileName: "[project]/app/component/ResultadosQueryComponent/FieldEditor.tsx",
                        lineNumber: 49,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    col.is_foreign_key && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-1.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$util$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
                                color: "green",
                                icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$key$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Key$3e$__["Key"], {
                                    className: "w-3.5 h-3.5"
                                }, void 0, false, {
                                    fileName: "[project]/app/component/ResultadosQueryComponent/FieldEditor.tsx",
                                    lineNumber: 56,
                                    columnNumber: 21
                                }, void 0),
                                text: `→ ${col.referenced_table}.${col.field_references}`
                            }, void 0, false, {
                                fileName: "[project]/app/component/ResultadosQueryComponent/FieldEditor.tsx",
                                lineNumber: 54,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "p-1 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500/50 disabled:opacity-50 disabled:cursor-not-allowed",
                                disabled: !editedField.value,
                                onClick: ()=>{
                                    onViewReference(col.referenced_table, col.field_references, editedField.value, `${metadata.table_name}_${col.nome}_to_${col.referenced_table}_${col.field_references}`);
                                },
                                "aria-label": `${t("actions.viewRef") || "Ver referência de"} ${col.referenced_table}.${col.field_references}`,
                                title: `${t("actions.openRefTable") || "Abrir tabela de referência:"} ${col.referenced_table}.${col.field_references}`,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                    className: "w-3.5 h-3.5"
                                }, void 0, false, {
                                    fileName: "[project]/app/component/ResultadosQueryComponent/FieldEditor.tsx",
                                    lineNumber: 74,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/app/component/ResultadosQueryComponent/FieldEditor.tsx",
                                lineNumber: 59,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/component/ResultadosQueryComponent/FieldEditor.tsx",
                        lineNumber: 53,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$util$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
                        color: "gray",
                        text: col.tipo
                    }, void 0, false, {
                        fileName: "[project]/app/component/ResultadosQueryComponent/FieldEditor.tsx",
                        lineNumber: 79,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    hasChanged && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$util$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
                        color: "blue",
                        text: t("common.changed") || "Alterado"
                    }, void 0, false, {
                        fileName: "[project]/app/component/ResultadosQueryComponent/FieldEditor.tsx",
                        lineNumber: 82,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/app/component/ResultadosQueryComponent/FieldEditor.tsx",
                lineNumber: 40,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-start gap-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-1",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$DynamicInputByTypeWithNullable$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                enum_values: col.enum_valores_encontrados,
                                type: col.tipo,
                                is_nullable: col.is_nullable,
                                value: editedField.value,
                                onChange: (newVal)=>onFieldChange(qualifiedName || "", newVal, metadata.table_name, col.tipo, col.is_nullable) // 👈 Corrigido: usando as props mapeadas
                                ,
                                disabled: !isEnabled,
                                "aria-invalid": !!hasError
                            }, void 0, false, {
                                fileName: "[project]/app/component/ResultadosQueryComponent/FieldEditor.tsx",
                                lineNumber: 88,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            hasError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-red-500 text-xs font-medium mt-1.5 flex items-center gap-1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
                                        className: "w-3.5 h-3.5"
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/ResultadosQueryComponent/FieldEditor.tsx",
                                        lineNumber: 101,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    hasError
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/component/ResultadosQueryComponent/FieldEditor.tsx",
                                lineNumber: 100,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/component/ResultadosQueryComponent/FieldEditor.tsx",
                        lineNumber: 87,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        disabled: col.is_auto_increment,
                        onClick: ()=>onToggleEdit(qualifiedName || ""),
                        className: `p-2 rounded-lg transition-all focus:outline-none focus:ring-2 shadow-sm
            ${col.is_auto_increment ? "bg-gray-100 text-gray-400 border border-gray-200 cursor-not-allowed" : isEnabled ? "bg-red-50 border border-red-200 text-red-600 hover:bg-red-100 focus:ring-red-500/50" : "bg-white border border-gray-300 text-gray-600 hover:bg-gray-50 hover:text-blue-600 focus:ring-blue-500/50"}`,
                        title: col.is_auto_increment ? t("forms.errAutoIncrement") || "Não podes modificar porque é um autoincremento" : isEnabled ? t("actions.disableEdit") || "Bloquear edição" : t("actions.enableEdit") || "Habilitar edição",
                        children: col.is_auto_increment ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__["Lock"], {
                            className: "w-4 h-4 opacity-50"
                        }, void 0, false, {
                            fileName: "[project]/app/component/ResultadosQueryComponent/FieldEditor.tsx",
                            lineNumber: 127,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)) : isEnabled ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__["Lock"], {
                            className: "w-4 h-4"
                        }, void 0, false, {
                            fileName: "[project]/app/component/ResultadosQueryComponent/FieldEditor.tsx",
                            lineNumber: 129,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pencil$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pencil$3e$__["Pencil"], {
                            className: "w-4 h-4"
                        }, void 0, false, {
                            fileName: "[project]/app/component/ResultadosQueryComponent/FieldEditor.tsx",
                            lineNumber: 131,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/app/component/ResultadosQueryComponent/FieldEditor.tsx",
                        lineNumber: 107,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/app/component/ResultadosQueryComponent/FieldEditor.tsx",
                lineNumber: 86,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, qualifiedName, true, {
        fileName: "[project]/app/component/ResultadosQueryComponent/FieldEditor.tsx",
        lineNumber: 34,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
}, "82N5KF9nLzZ6+2WH7KIjzIXRkLw=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useI18n"]
    ];
})), "82N5KF9nLzZ6+2WH7KIjzIXRkLw=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useI18n"]
    ];
});
_c1 = FieldEditor;
FieldEditor.displayName = 'FieldEditor';
;
var _c, _c1;
__turbopack_context__.k.register(_c, "FieldEditor$React.memo");
__turbopack_context__.k.register(_c1, "FieldEditor");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/services/popups.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "usePopupReference",
    ()=>usePopupReference
]);
// hooks/usePopupReference.ts
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
function usePopupReference() {
    _s();
    const openReferencePopup = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "usePopupReference.useCallback[openReferencePopup]": // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (params, options = {})=>{
            const { width = 900, height = 600, scrollbars = true, resizable = true, name } = options;
            // Evita loop infinito: só aceita objetos "simples"
            if (typeof params !== "object" || params === null) {
                throw new Error("Parâmetros devem ser um objeto válido");
            }
            // Converte o objeto para query string
            const query = new URLSearchParams();
            for(const key in params){
                if (Object.prototype.hasOwnProperty.call(params, key)) {
                    const value = params[key];
                    // Garante que valores não-serializáveis não quebrem
                    query.append(key, String(value));
                }
            }
            const features = [
                `width=${width}`,
                `height=${height}`,
                `scrollbars=${scrollbars ? "yes" : "no"}`,
                `resizable=${resizable ? "yes" : "no"}`
            ].join(",");
            // Nome único baseado nos parâmetros ou nome custom
            const popupName = name || `referencePopup_${Object.keys(params).join("_")}`;
            const url = `/referencia?${query.toString()}`;
            const popup = window.open(url, popupName, features);
            return popup;
        }
    }["usePopupReference.useCallback[openReferencePopup]"], []);
    return {
        openReferencePopup
    };
}
_s(usePopupReference, "VWvHjneVD8eL3bzHNr748fLXHDk=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/util/logger.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Níveis de log disponíveis
__turbopack_context__.s([
    "LogLevel",
    ()=>LogLevel,
    "createLogger",
    ()=>createLogger,
    "default",
    ()=>__TURBOPACK__default__export__,
    "logger",
    ()=>logger
]);
var LogLevel = /*#__PURE__*/ function(LogLevel) {
    LogLevel[LogLevel["TRACE"] = 0] = "TRACE";
    LogLevel[LogLevel["DEBUG"] = 1] = "DEBUG";
    LogLevel[LogLevel["INFO"] = 2] = "INFO";
    LogLevel[LogLevel["WARN"] = 3] = "WARN";
    LogLevel[LogLevel["ERROR"] = 4] = "ERROR";
    LogLevel[LogLevel["FATAL"] = 5] = "FATAL";
    LogLevel[LogLevel["NONE"] = 6] = "NONE";
    return LogLevel;
}({});
// Cores para console
const colors = {
    reset: '\x1b[0m',
    bright: '\x1b[1m',
    dim: '\x1b[2m',
    red: '\x1b[31m',
    green: '\x1b[32m',
    yellow: '\x1b[33m',
    blue: '\x1b[34m',
    magenta: '\x1b[35m',
    cyan: '\x1b[36m',
    white: '\x1b[37m',
    gray: '\x1b[90m'
};
// Ícones e labels para cada nível
const levelConfig = {
    [0]: {
        icon: '🔎',
        label: 'TRACE',
        color: colors.gray
    },
    [1]: {
        icon: '🐛',
        label: 'DEBUG',
        color: colors.cyan
    },
    [2]: {
        icon: 'ℹ️',
        label: 'INFO',
        color: colors.blue
    },
    [3]: {
        icon: '⚠️',
        label: 'WARN',
        color: colors.yellow
    },
    [4]: {
        icon: '❌',
        label: 'ERROR',
        color: colors.red
    },
    [5]: {
        icon: '💀',
        label: 'FATAL',
        color: colors.red + colors.bright
    }
};
class Logger {
    config;
    context;
    performanceMarks = new Map();
    constructor(config = {}, initialContext = {}){
        this.config = {
            level: 2,
            showTimestamp: true,
            showLevel: true,
            showContext: true,
            colors: true,
            maxContextLength: 20,
            enablePerformance: true,
            environment: 'development',
            appName: 'MyApp',
            appVersion: '1.0.0',
            ...config
        };
        this.context = {
            appName: this.config.appName,
            appVersion: this.config.appVersion,
            environment: this.config.environment,
            ...initialContext
        };
    }
    // ============ CONFIGURAÇÃO ============
    setConfig(config) {
        this.config = {
            ...this.config,
            ...config
        };
        // Atualiza contexto com novas configurações
        this.context.appName = this.config.appName;
        this.context.appVersion = this.config.appVersion;
        this.context.environment = this.config.environment;
    }
    setContext(context) {
        this.context = {
            ...this.context,
            ...context
        };
    }
    getContext() {
        return {
            ...this.context
        };
    }
    // ============ UTILITÁRIOS PRIVADOS ============
    getTimestamp() {
        return new Date().toISOString();
    }
    formatDuration(ms) {
        if (ms < 1000) return `${ms}ms`;
        if (ms < 60000) return `${(ms / 1000).toFixed(2)}s`;
        return `${(ms / 60000).toFixed(2)}m`;
    }
    truncateText(text, maxLength) {
        if (text.length <= maxLength) return text;
        return text.substring(0, maxLength - 3) + '...';
    }
    formatContext(context) {
        if (!this.config.showContext) return '';
        const relevantContext = {
            ...context
        };
        delete relevantContext.appName;
        delete relevantContext.appVersion;
        delete relevantContext.environment;
        const contextParts = Object.entries(relevantContext).filter(([_, value])=>value !== undefined && value !== null && value !== '').map(([key, value])=>{
            const formattedValue = typeof value === 'string' ? this.truncateText(value, this.config.maxContextLength) : value;
            return `${key}=${formattedValue}`;
        });
        return contextParts.length > 0 ? `[${contextParts.join(' ')}]` : '';
    }
    formatMessage(level, message, context) {
        const parts = [];
        // Timestamp
        if (this.config.showTimestamp) {
            const timestamp = new Date().toLocaleTimeString();
            if (this.config.colors) {
                parts.push(`${colors.dim}${timestamp}${colors.reset}`);
            } else {
                parts.push(`[${timestamp}]`);
            }
        }
        // Nível do log
        if (this.config.showLevel) {
            const { icon, label, color } = levelConfig[level];
            if (this.config.colors) {
                parts.push(`${color}${icon} ${label}${colors.reset}`);
            } else {
                parts.push(`[${icon} ${label}]`);
            }
        }
        // Contexto da aplicação
        if (this.config.showContext) {
            const appContext = `[${this.config.appName}@${this.config.appVersion}]`;
            if (this.config.colors) {
                parts.push(`${colors.magenta}${appContext}${colors.reset}`);
            } else {
                parts.push(appContext);
            }
        }
        // Contexto específico
        const specificContext = this.formatContext(context);
        if (specificContext && this.config.colors) {
            parts.push(`${colors.cyan}${specificContext}${colors.reset}`);
        } else if (specificContext) {
            parts.push(specificContext);
        }
        // Mensagem
        parts.push(message);
        return parts.join(' ');
    }
    createLogEntry(level, message, data, error, duration) {
        return {
            timestamp: this.getTimestamp(),
            level,
            message,
            context: {
                ...this.context
            },
            data,
            error,
            duration,
            stackTrace: level >= 4 ? this.getStackTrace() : undefined
        };
    }
    getStackTrace() {
        const stack = new Error().stack;
        if (!stack) return '';
        // Remove as linhas do próprio logger
        return stack.split('\n').slice(3) // Remove Error, getStackTrace e log method
        .filter((line)=>!line.includes('node_modules') && !line.includes('Logger.')).join('\n');
    }
    shouldLog(level) {
        return level >= this.config.level;
    }
    // ============ MÉTODOS DE LOG PRINCIPAIS ============
    log(level, message, data, error, duration) {
        if (!this.shouldLog(level)) return;
        const logEntry = this.createLogEntry(level, message, data, error, duration);
        const formattedMessage = this.formatMessage(level, message, this.context);
        // Log para console
        switch(level){
            case 0:
            case 1:
                console.debug(formattedMessage, data || '', error || '');
                break;
            case 2:
                console.info(formattedMessage, data || '');
                break;
            case 3:
                console.warn(formattedMessage, data || '', error || '');
                break;
            case 4:
            case 5:
                console.error(formattedMessage, data || '', error || '');
                if (error && typeof error === 'object' && 'stack' in error) {
                    console.error('Stack Trace:', error.stack);
                }
                break;
        }
        // Em produção, você pode enviar para um serviço de logging
        this.sendToLogService(logEntry);
    }
    // ============ MÉTODOS PÚBLICOS DE LOG ============
    trace(message, data, context) {
        this.withContext(context, ()=>this.log(0, message, data));
    }
    debug(message, data, context) {
        this.withContext(context, ()=>this.log(1, message, data));
    }
    info(message, data, context, columns) {
        this.withContext(context, ()=>this.log(2, message, data));
    }
    warn(message, data, error, context) {
        this.withContext(context, ()=>this.log(3, message, data, error));
    }
    error(message, error, data, context) {
        this.withContext(context, ()=>this.log(4, message, data, error));
    }
    fatal(message, error, data, context) {
        this.withContext(context, ()=>this.log(5, message, data, error));
    }
    success(message, data, context) {
        this.withContext(context, ()=>{
            const formattedMessage = `✅ ${message}`;
            this.log(2, formattedMessage, data);
        });
    }
    // ============ LOGGING COM CONTEXTO TEMPORÁRIO ============
    withContext(context, callback) {
        if (!context) {
            return callback();
        }
        const originalContext = {
            ...this.context
        };
        try {
            this.context = {
                ...this.context,
                ...context
            };
            return callback();
        } finally{
            this.context = originalContext;
        }
    }
    createChildLogger(context) {
        return new Logger(this.config, {
            ...this.context,
            ...context
        });
    }
    // ============ PERFORMANCE MONITORING ============
    startTimer(operation) {
        if (this.config.enablePerformance) {
            this.performanceMarks.set(operation, performance.now());
            this.debug(`⏱️  Started: ${operation}`, undefined, {
                operation
            });
        }
    }
    endTimer(operation) {
        if (!this.config.enablePerformance) return 0;
        const startTime = this.performanceMarks.get(operation);
        if (startTime) {
            const duration = performance.now() - startTime;
            this.performanceMarks.delete(operation);
            const durationFormatted = this.formatDuration(duration);
            this.debug(`⏱️  Completed: ${operation}`, {
                duration: durationFormatted
            }, {
                operation,
                durationMs: Math.round(duration)
            });
            return duration;
        }
        this.warn(`Timer not found for operation: ${operation}`);
        return 0;
    }
    async measure(operation, fn, context) {
        return this.withContext(context, async ()=>{
            this.startTimer(operation);
            try {
                const result = await fn();
                this.endTimer(operation);
                return result;
            } catch (error) {
                this.endTimer(operation);
                throw error;
            }
        });
    }
    measureSync(operation, fn, context) {
        let result;
        this.withContext(context, ()=>{
            this.startTimer(operation);
            try {
                result = fn();
                this.endTimer(operation);
            } catch (error) {
                this.endTimer(operation);
                throw error;
            }
        });
        return result;
    }
    // ============ UTILITÁRIOS AVANÇADOS ============
    table(data, title) {
        if (this.shouldLog(1)) {
            if (title) {
                console.group(`📊 ${title}`);
            }
            console.table(data);
            if (title) {
                console.groupEnd();
            }
        }
    }
    group(label, callback, collapsed = false) {
        if (this.shouldLog(1)) {
            if (collapsed) {
                console.groupCollapsed(`📁 ${label}`);
            } else {
                console.group(`📁 ${label}`);
            }
            callback();
            console.groupEnd();
        }
    }
    // ============ INTEGRAÇÃO COM SERVIÇOS EXTERNOS ============
    sendToLogService(entry) {
        // Em produção, implemente o envio para seu serviço de logging preferido
        // Ex: LogRocket, Sentry, DataDog, ElasticSearch, etc.
        if (this.config.environment === 'production') {
            // Exemplo de implementação para um serviço HTTP
            this.sendToHttpService(entry);
        }
    }
    async sendToHttpService(entry) {
        try {
            // Implemente a lógica de envio para seu backend
            if (entry.level >= 4) {
                // Envie erros imediatamente
                await fetch('/api/logs', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(entry)
                });
            }
        } catch (error) {
            // Não quebre a aplicação se o logging falhar
            console.error('Failed to send log to service:', error);
        }
    }
    // ============ METADADAS E ESTATÍSTICAS ============
    getStats() {
        return {
            level: levelConfig[this.config.level].label,
            environment: this.config.environment,
            contextKeys: Object.keys(this.context)
        };
    }
}
// ============ INSTÂNCIAS PRÉ-CONFIGURADAS ============
// Logger global padrão
const defaultLogger = new Logger();
const createLogger = (context, config = {})=>{
    return new Logger(config, context);
};
const logger = {
    // Logger padrão
    ...defaultLogger,
    // Loggers de domínio específico
    app: createLogger({
        component: 'App'
    }),
    api: createLogger({
        component: 'API'
    }),
    database: createLogger({
        component: 'Database'
    }),
    auth: createLogger({
        component: 'Auth'
    }),
    ui: createLogger({
        component: 'UI'
    }),
    delete: createLogger({
        component: 'DeleteOperations'
    }),
    query: createLogger({
        component: 'QueryExecution'
    }),
    validation: createLogger({
        component: 'Validation'
    }),
    // Utilitários
    create: createLogger,
    setConfig: defaultLogger.setConfig.bind(defaultLogger),
    setGlobalContext: defaultLogger.setContext.bind(defaultLogger)
};
const __TURBOPACK__default__export__ = logger;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/hook/getPrimarykeyValorOfRow.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "usePrimaryKeyExtractor",
    ()=>usePrimaryKeyExtractor
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$func$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/util/func.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$logger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/util/logger.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
;
const logger = (0, __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$logger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createLogger"])({
    hook: "usePrimaryKeyExtractor"
});
const usePrimaryKeyExtractor = (selectedTables)=>{
    _s();
    const buildPayloadFromRow = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "usePrimaryKeyExtractor.useCallback[buildPayloadFromRow]": (row, tablesForDelete)=>{
            return logger.measureSync("Extrair informações da chave primária", {
                "usePrimaryKeyExtractor.useCallback[buildPayloadFromRow]": ()=>{
                    logger.debug("Iniciando extração de chaves primárias", {
                        hasRow: !!row,
                        selectedTablesCount: selectedTables.length,
                        rowIndex: row?.index,
                        tableNames: row?.tableName,
                        tablesForDelete
                    });
                    if (!row || !row.row || selectedTables.length === 0) {
                        const error = new Error("Dados insuficientes para identificar o registro");
                        logger.error("Falha na validação inicial", error, {
                            row: row ? Object.keys(row.row || {}) : null,
                            selectedTablesCount: selectedTables.length
                        });
                        throw error;
                    }
                    const payload = {
                        tableForDelete: tablesForDelete,
                        rowDeletes: {}
                    };
                    const rowData = row.row || {};
                    tablesForDelete.forEach({
                        "usePrimaryKeyExtractor.useCallback[buildPayloadFromRow]": (targetTable)=>{
                            const defaultDelete = {
                                index: row.index ?? -1
                            };
                            const tableMeta = selectedTables.find({
                                "usePrimaryKeyExtractor.useCallback[buildPayloadFromRow].tableMeta": (t)=>t.table_name === targetTable || t.table_name.split(".").pop() === targetTable.split(".").pop()
                            }["usePrimaryKeyExtractor.useCallback[buildPayloadFromRow].tableMeta"]);
                            if (!tableMeta) {
                                payload.rowDeletes[targetTable] = defaultDelete;
                                logger.warn(`Metadados não encontrados para a tabela ${targetTable}. Usando fallback.`);
                                return;
                            }
                            const pkField = (0, __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$func$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findIdentifierField"])(tableMeta.table_name, selectedTables);
                            if (!pkField) {
                                payload.rowDeletes[targetTable] = {
                                    ...defaultDelete,
                                    primaryKey: "id",
                                    primaryKeyValue: undefined,
                                    isPrimarykeyOrUnique: false
                                };
                                logger.warn(`Não foi encontrada PK/Unique para a tabela ${targetTable}. Retornando fallback com primaryKey='id'.`);
                                return;
                            }
                            const justTable = tableMeta.table_name.includes(".") ? tableMeta.table_name.split(".").pop() : tableMeta.table_name;
                            const targetTableJustName = targetTable.includes(".") ? targetTable.split(".").pop() : targetTable;
                            const keyWithSchema = `${tableMeta.table_name}.${pkField.nome}`;
                            const keyWithTargetTable = `${targetTable}.${pkField.nome}`;
                            const keyWithTable = `${justTable}.${pkField.nome}`;
                            const keyWithTargetJustTable = `${targetTableJustName}.${pkField.nome}`;
                            const keyJustColumn = pkField.nome;
                            const possibleKeys = [
                                keyWithSchema,
                                keyWithTargetTable,
                                keyWithTable,
                                keyWithTargetJustTable,
                                keyJustColumn
                            ];
                            let correctKey = possibleKeys.find({
                                "usePrimaryKeyExtractor.useCallback[buildPayloadFromRow]": (key)=>Object.prototype.hasOwnProperty.call(rowData, key)
                            }["usePrimaryKeyExtractor.useCallback[buildPayloadFromRow]"]) ?? null;
                            if (!correctKey) {
                                const rowKeys = Object.keys(rowData);
                                correctKey = rowKeys.find({
                                    "usePrimaryKeyExtractor.useCallback[buildPayloadFromRow]": (key)=>key === `${targetTable}.${pkField.nome}`
                                }["usePrimaryKeyExtractor.useCallback[buildPayloadFromRow]"]) || rowKeys.find({
                                    "usePrimaryKeyExtractor.useCallback[buildPayloadFromRow]": (key)=>key === `${tableMeta.table_name}.${pkField.nome}`
                                }["usePrimaryKeyExtractor.useCallback[buildPayloadFromRow]"]) || rowKeys.find({
                                    "usePrimaryKeyExtractor.useCallback[buildPayloadFromRow]": (key)=>key.endsWith(`.${pkField.nome}`) && key.includes(justTable)
                                }["usePrimaryKeyExtractor.useCallback[buildPayloadFromRow]"]) || rowKeys.find({
                                    "usePrimaryKeyExtractor.useCallback[buildPayloadFromRow]": (key)=>key.endsWith(`.${pkField.nome}`) && key.includes(targetTableJustName)
                                }["usePrimaryKeyExtractor.useCallback[buildPayloadFromRow]"]) || rowKeys.find({
                                    "usePrimaryKeyExtractor.useCallback[buildPayloadFromRow]": (key)=>key.split(".").pop() === pkField.nome
                                }["usePrimaryKeyExtractor.useCallback[buildPayloadFromRow]"]) || null;
                            }
                            console.log("rowData:", rowData);
                            console.log("possibleKeys:", possibleKeys);
                            console.log("correctKey:", correctKey);
                            const isPrimarykeyOrUnique = !!(pkField.is_primary_key || pkField.is_unique);
                            if (!correctKey) {
                                payload.rowDeletes[targetTable] = {
                                    ...defaultDelete,
                                    primaryKey: pkField.nome,
                                    primaryKeyValue: undefined,
                                    keyType: pkField.tipo,
                                    isPrimarykeyOrUnique
                                };
                                logger.warn(`Campo identificador '${pkField.nome}' não encontrado na row para a tabela ${targetTable}.`);
                                return;
                            }
                            const pkValue = rowData[correctKey];
                            payload.rowDeletes[targetTable] = {
                                ...defaultDelete,
                                primaryKey: pkField.nome,
                                primaryKeyValue: pkValue !== null && pkValue !== undefined ? String(pkValue) : undefined,
                                keyType: pkField.tipo,
                                isPrimarykeyOrUnique
                            };
                        }
                    }["usePrimaryKeyExtractor.useCallback[buildPayloadFromRow]"]);
                    logger.debug("Extração concluída com sucesso", {
                        payload
                    });
                    return payload;
                }
            }["usePrimaryKeyExtractor.useCallback[buildPayloadFromRow]"]);
        }
    }["usePrimaryKeyExtractor.useCallback[buildPayloadFromRow]"], [
        selectedTables
    ]);
    const getPrimaryKeyInfo = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "usePrimaryKeyExtractor.useCallback[getPrimaryKeyInfo]": (row, tablesForDelete)=>{
            if (!row) {
                throw new Error("Nenhum registro selecionado.");
            }
            return buildPayloadFromRow(row, tablesForDelete);
        }
    }["usePrimaryKeyExtractor.useCallback[getPrimaryKeyInfo]"], [
        buildPayloadFromRow
    ]);
    const getPrimaryKeysInfo = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "usePrimaryKeyExtractor.useCallback[getPrimaryKeysInfo]": (rows, tablesForDelete)=>{
            if (!rows || rows.length === 0) {
                return [];
            }
            return rows.map({
                "usePrimaryKeyExtractor.useCallback[getPrimaryKeysInfo]": (row)=>buildPayloadFromRow(row, tablesForDelete)
            }["usePrimaryKeyExtractor.useCallback[getPrimaryKeysInfo]"]);
        }
    }["usePrimaryKeyExtractor.useCallback[getPrimaryKeysInfo]"], [
        buildPayloadFromRow
    ]);
    return {
        getPrimaryKeyInfo,
        getPrimaryKeysInfo
    };
};
_s(usePrimaryKeyExtractor, "hItwfnEWF+IIJUSXAjCyrwr81KU=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/hook/useRowDelete.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useRowDelete",
    ()=>useRowDelete
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$logger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/util/logger.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$getPrimarykeyValorOfRow$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/hook/getPrimarykeyValorOfRow.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
;
const logger = (0, __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$logger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createLogger"])({
    hook: "useRowDelete"
});
const useRowDelete = ({ row, responseModal, selectedTables, onDelete, onClose })=>{
    _s();
    const [showDeleteConfirm, setShowDeleteConfirm] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isDeleting, setIsDeleting] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const { getPrimaryKeyInfo } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$getPrimarykeyValorOfRow$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePrimaryKeyExtractor"])(selectedTables);
    const tablesForDelete = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useRowDelete.useMemo[tablesForDelete]": ()=>responseModal ?? []
    }["useRowDelete.useMemo[tablesForDelete]"], [
        responseModal
    ]);
    const handleDelete = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useRowDelete.useCallback[handleDelete]": async ()=>{
            if (!onDelete || !row) {
                logger.warn("Operação de delete cancelada - condições não atendidas", {
                    hasOnDelete: !!onDelete,
                    hasRow: !!row,
                    rowIndex: row?.index
                });
                return;
            }
            const confirmed = window.confirm("Tens a certeza que queres ELIMINAR este registro? Esta ação não pode ser desfeita.");
            if (!confirmed) {
                logger.debug("Usuário cancelou a eliminação na confirmação", {
                    rowIndex: row.index
                });
                return;
            }
            return logger.measure("Eliminação de registro via modal", {
                "useRowDelete.useCallback[handleDelete]": async ()=>{
                    logger.info("Iniciando processo de eliminação", {
                        rowIndex: row.index,
                        tableNames: row.tableName,
                        selectedTablesCount: selectedTables.length,
                        tablesForDelete
                    });
                    setIsDeleting(true);
                    try {
                        const primaryKeyInfo = getPrimaryKeyInfo(row, tablesForDelete);
                        logger.debug("Payload de delete montado", {
                            payloadStructure: {
                                tables: Object.keys(primaryKeyInfo.rowDeletes),
                                tablesWithIdentifier: Object.entries(primaryKeyInfo.rowDeletes).map({
                                    "useRowDelete.useCallback[handleDelete]": ([tableName, config])=>({
                                            tableName,
                                            primaryKey: config.primaryKey,
                                            primaryKeyValue: config.primaryKeyValue,
                                            isPrimarykeyOrUnique: config.isPrimarykeyOrUnique,
                                            index: config.index
                                        })
                                }["useRowDelete.useCallback[handleDelete]"])
                            }
                        });
                        await onDelete(primaryKeyInfo, row.index ?? -1);
                        logger.success("Registro eliminado com sucesso", {
                            rowIndex: row.index,
                            tables: Object.keys(primaryKeyInfo.rowDeletes),
                            tablesWithValues: Object.entries(primaryKeyInfo.rowDeletes).filter({
                                "useRowDelete.useCallback[handleDelete]": ([_, config])=>config.primaryKeyValue !== undefined
                            }["useRowDelete.useCallback[handleDelete]"]).map({
                                "useRowDelete.useCallback[handleDelete]": ([tableName])=>tableName
                            }["useRowDelete.useCallback[handleDelete]"])
                        });
                        onClose();
                    } catch (error) {
                        let errorMessage = "Erro desconhecido ao eliminar registro";
                        let logLevel = "error";
                        const errorContext = {
                            rowIndex: row.index,
                            tablesForDelete
                        };
                        if (error instanceof Error) {
                            if (error.message.includes("chave única")) {
                                errorMessage = "Não foi possível identificar unicamente este registro para eliminação. O registro pode ter campos insuficientes para identificação única.";
                                logLevel = "warn";
                                errorContext.issue = "missing_unique_identifier";
                            } else if (error.message.includes("Dados insuficientes")) {
                                errorMessage = "Dados insuficientes para realizar a eliminação. Verifique se o registro está completo.";
                                logLevel = "warn";
                                errorContext.issue = "insufficient_data";
                            } else {
                                errorMessage = error.message;
                                errorContext.originalError = error.message;
                            }
                        }
                        if (logLevel === "warn") {
                            logger.warn("Falha na eliminação do registro", {
                                error,
                                errorContext
                            });
                        } else {
                            logger.error("Falha na eliminação do registro", error, {
                                errorContext
                            });
                        }
                        alert(`Erro ao eliminar registro: ${errorMessage}`);
                    } finally{
                        setIsDeleting(false);
                        setShowDeleteConfirm(false);
                        logger.debug("Estado de deleção resetado", {
                            isDeleting: false,
                            showDeleteConfirm: false
                        });
                    }
                }
            }["useRowDelete.useCallback[handleDelete]"], {
                operation: "modal_row_delete",
                rowIndex: row.index
            });
        }
    }["useRowDelete.useCallback[handleDelete]"], [
        onDelete,
        row,
        getPrimaryKeyInfo,
        onClose,
        selectedTables.length,
        tablesForDelete
    ]);
    const setShowDeleteConfirmWrapper = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useRowDelete.useCallback[setShowDeleteConfirmWrapper]": (show)=>{
            logger.debug("Alterando estado de confirmação de delete", {
                show,
                rowIndex: row?.index
            });
            setShowDeleteConfirm(show);
        }
    }["useRowDelete.useCallback[setShowDeleteConfirmWrapper]"], [
        row?.index
    ]);
    return {
        handleDelete,
        showDeleteConfirm,
        setShowDeleteConfirm: setShowDeleteConfirmWrapper,
        isDeleting
    };
};
_s(useRowDelete, "fW99CRmSxRkljBsBCTrKHJ61AZw=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$getPrimarykeyValorOfRow$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePrimaryKeyExtractor"]
    ];
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/component/ConfirmDeleteModal.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ConfirmDeleteModal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/triangle-alert.js [app-client] (ecmascript) <export default as AlertTriangle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/trash-2.js [app-client] (ecmascript) <export default as Trash2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/loader-circle.js [app-client] (ecmascript) <export default as Loader2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$info$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Info$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/info.js [app-client] (ecmascript) <export default as Info>");
var __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/context/I18nContext.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function ConfirmDeleteModal({ isOpen, type, total, lista = [], isDeleting, onClose, onConfirm }) {
    _s();
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useI18n"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ConfirmDeleteModal.useEffect": ()=>{
            if (!isOpen || isDeleting) return;
            const handleEscape = {
                "ConfirmDeleteModal.useEffect.handleEscape": (event)=>{
                    if (event.key === "Escape") {
                        onClose();
                    }
                }
            }["ConfirmDeleteModal.useEffect.handleEscape"];
            window.addEventListener("keydown", handleEscape);
            return ({
                "ConfirmDeleteModal.useEffect": ()=>window.removeEventListener("keydown", handleEscape)
            })["ConfirmDeleteModal.useEffect"];
        }
    }["ConfirmDeleteModal.useEffect"], [
        isOpen,
        isDeleting,
        onClose
    ]);
    const safeTotal = total ?? lista.length ?? 0;
    const getMessage = ()=>{
        switch(type){
            case "all":
                return (t("modals.deleteAllMsg") || "Tem certeza que deseja eliminar todos os {{total}} registros? Esta ação não pode ser desfeita.").replace("{{total}}", String(safeTotal));
            case "select":
                return (t("modals.deleteSelectedMsg") || "Tem certeza que deseja eliminar os {{total}} registros selecionados? Esta ação não pode ser desfeita.").replace("{{total}}", String(safeTotal));
            case "single":
            default:
                return t("modals.deleteSingleMsg") || "Tem certeza que deseja eliminar este registro? Esta ação não pode ser desfeita.";
        }
    };
    const getTitle = ()=>{
        switch(type){
            case "all":
                return t("modals.deleteAllTitle") || "Eliminar Todos os Registros";
            case "select":
                return t("modals.deleteSelectedTitle") || "Eliminar Registros Selecionados";
            case "single":
            default:
                return t("modals.deleteSingleTitle") || "Eliminar Registro";
        }
    };
    const formatPreviewItem = (item, fallbackIndex)=>{
        const entries = Object.entries(item.rowDeletes || {});
        if (entries.length === 0) {
            return `${t("common.record") || "Registro"} #${fallbackIndex + 1}`;
        }
        return entries.slice(0, 3).map(([tableName, config])=>{
            console.log("primaryKey:", config?.primaryKey, "primaryKeyValue:", config?.primaryKeyValue);
            const pk = config?.primaryKey || "id";
            const value = config?.primaryKeyValue ?? "undefined";
            const uniqueFlag = config?.isPrimarykeyOrUnique === true ? "PK/Unique" : config?.isPrimarykeyOrUnique === false ? "Sem PK/Unique" : "Não identificado";
            return `${tableName}.${pk}: ${value} (${uniqueFlag})`;
        }).join(" • ");
    };
    const shouldShowPreview = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ConfirmDeleteModal.useMemo[shouldShowPreview]": ()=>{
            return lista.length > 0 && (type === "select" || type === "single");
        }
    }["ConfirmDeleteModal.useMemo[shouldShowPreview]"], [
        lista.length,
        type
    ]);
    const renderRecordsPreview = ()=>{
        if (!shouldShowPreview) return null;
        const previewItems = type === "single" ? lista.slice(0, 1) : lista.slice(0, 3);
        const hasMore = type !== "single" && lista.length > 3;
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mt-5 p-4 bg-gray-50 rounded-xl border border-gray-200",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-xs font-bold uppercase tracking-wider text-gray-500 mb-2.5",
                    children: [
                        t("modals.recordsToDelete") || "Registros a eliminar",
                        " (",
                        lista.length,
                        "):"
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/component/ConfirmDeleteModal.tsx",
                    lineNumber: 120,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "space-y-2 max-h-32 overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-gray-200",
                    children: [
                        previewItems.map((item, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-xs text-gray-700 p-2 bg-white rounded-lg border border-gray-200 shadow-sm truncate flex gap-2",
                                title: JSON.stringify(item.rowDeletes, null, 2),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-bold text-gray-400",
                                        children: [
                                            "#",
                                            idx + 1
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/component/ConfirmDeleteModal.tsx",
                                        lineNumber: 131,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-medium truncate",
                                        children: formatPreviewItem(item, idx)
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/ConfirmDeleteModal.tsx",
                                        lineNumber: 132,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, `delete-${idx}`, true, {
                                fileName: "[project]/app/component/ConfirmDeleteModal.tsx",
                                lineNumber: 126,
                                columnNumber: 13
                            }, this)),
                        hasMore && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-xs font-medium text-gray-400 text-center pt-2",
                            children: [
                                "... ",
                                t("common.andMore") || "e mais",
                                " ",
                                lista.length - 3,
                                " ",
                                t("common.records") || "registros"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/component/ConfirmDeleteModal.tsx",
                            lineNumber: 139,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/component/ConfirmDeleteModal.tsx",
                    lineNumber: 124,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/component/ConfirmDeleteModal.tsx",
            lineNumber: 119,
            columnNumber: 7
        }, this);
    };
    const progressPercent = isDeleting && safeTotal > 0 ? Math.min(100, lista.length / safeTotal * 100) : 0;
    if (!isOpen) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 bg-gray-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4",
        onClick: !isDeleting ? onClose : undefined,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-white rounded-2xl shadow-2xl max-w-md w-full relative flex flex-col animate-in fade-in zoom-in-95 duration-200",
            onClick: (e)=>e.stopPropagation(),
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: onClose,
                    disabled: isDeleting,
                    className: "absolute top-4 right-4 text-gray-400 hover:text-gray-700 hover:bg-gray-100 p-1.5 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-gray-300 disabled:opacity-50 disabled:cursor-not-allowed",
                    "aria-label": t("actions.close") || "Fechar",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                        className: "w-5 h-5"
                    }, void 0, false, {
                        fileName: "[project]/app/component/ConfirmDeleteModal.tsx",
                        lineNumber: 171,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/app/component/ConfirmDeleteModal.tsx",
                    lineNumber: 165,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "p-6 pb-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-start gap-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex-shrink-0 w-12 h-12 bg-red-100 border border-red-200 rounded-xl flex items-center justify-center shadow-sm",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__["AlertTriangle"], {
                                        className: "w-6 h-6 text-red-600"
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/ConfirmDeleteModal.tsx",
                                        lineNumber: 177,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/app/component/ConfirmDeleteModal.tsx",
                                    lineNumber: 176,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex-1 min-w-0 pt-1",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "text-lg font-bold text-gray-900 leading-tight",
                                            children: getTitle()
                                        }, void 0, false, {
                                            fileName: "[project]/app/component/ConfirmDeleteModal.tsx",
                                            lineNumber: 181,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-sm font-medium text-gray-500 mt-1.5 leading-relaxed pr-6",
                                            children: getMessage()
                                        }, void 0, false, {
                                            fileName: "[project]/app/component/ConfirmDeleteModal.tsx",
                                            lineNumber: 184,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/component/ConfirmDeleteModal.tsx",
                                    lineNumber: 180,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/component/ConfirmDeleteModal.tsx",
                            lineNumber: 175,
                            columnNumber: 11
                        }, this),
                        renderRecordsPreview(),
                        isDeleting && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-5 p-4 bg-gray-50 border border-gray-200 rounded-xl",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex justify-between text-xs font-bold text-gray-500 mb-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "flex items-center gap-1.5",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                                    className: "w-3.5 h-3.5 animate-spin text-red-500"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/component/ConfirmDeleteModal.tsx",
                                                    lineNumber: 196,
                                                    columnNumber: 19
                                                }, this),
                                                t("actions.processing") || "Processando..."
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/component/ConfirmDeleteModal.tsx",
                                            lineNumber: 195,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: [
                                                Math.min(lista.length, safeTotal),
                                                " ",
                                                t("common.of") || "de",
                                                " ",
                                                safeTotal
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/component/ConfirmDeleteModal.tsx",
                                            lineNumber: 199,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/component/ConfirmDeleteModal.tsx",
                                    lineNumber: 194,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-full bg-gray-200 rounded-full h-1.5 overflow-hidden",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "bg-red-500 h-full rounded-full transition-all duration-300",
                                        style: {
                                            width: `${progressPercent}%`
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/ConfirmDeleteModal.tsx",
                                        lineNumber: 205,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/app/component/ConfirmDeleteModal.tsx",
                                    lineNumber: 204,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/component/ConfirmDeleteModal.tsx",
                            lineNumber: 193,
                            columnNumber: 13
                        }, this),
                        !isDeleting && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-5 p-3 bg-amber-50 border border-amber-200 rounded-xl flex gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$info$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Info$3e$__["Info"], {
                                    className: "w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5"
                                }, void 0, false, {
                                    fileName: "[project]/app/component/ConfirmDeleteModal.tsx",
                                    lineNumber: 215,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xs font-medium text-amber-800 leading-relaxed",
                                    children: t("modals.irreversibleWarning") || "Esta ação é irreversível. Certifique-se de que os dados não são mais necessários antes de confirmar."
                                }, void 0, false, {
                                    fileName: "[project]/app/component/ConfirmDeleteModal.tsx",
                                    lineNumber: 216,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/component/ConfirmDeleteModal.tsx",
                            lineNumber: 214,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/component/ConfirmDeleteModal.tsx",
                    lineNumber: 174,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "p-4 bg-gray-50 border-t border-gray-100 rounded-b-2xl flex gap-3 justify-end",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: onClose,
                            disabled: isDeleting,
                            className: "px-5 py-2.5 text-sm font-bold text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl transition-all shadow-sm focus:outline-none focus:ring-2 focus:ring-gray-300",
                            children: t("actions.cancel") || "Cancelar"
                        }, void 0, false, {
                            fileName: "[project]/app/component/ConfirmDeleteModal.tsx",
                            lineNumber: 225,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: onConfirm,
                            disabled: isDeleting,
                            className: "px-5 py-2.5 text-sm font-bold text-white bg-red-600 border border-red-600 hover:bg-red-700 disabled:bg-red-400 disabled:border-red-400 disabled:cursor-not-allowed rounded-xl transition-all shadow-sm flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-red-500/50",
                            children: isDeleting ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                        className: "w-4 h-4 animate-spin"
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/ConfirmDeleteModal.tsx",
                                        lineNumber: 240,
                                        columnNumber: 17
                                    }, this),
                                    t("actions.deleting") || "Eliminando..."
                                ]
                            }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__["Trash2"], {
                                        className: "w-4 h-4"
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/ConfirmDeleteModal.tsx",
                                        lineNumber: 245,
                                        columnNumber: 17
                                    }, this),
                                    type === "select" || type === "all" ? `${t("actions.delete") || "Eliminar"} ${safeTotal}` : t("actions.delete") || "Eliminar"
                                ]
                            }, void 0, true)
                        }, void 0, false, {
                            fileName: "[project]/app/component/ConfirmDeleteModal.tsx",
                            lineNumber: 233,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/component/ConfirmDeleteModal.tsx",
                    lineNumber: 224,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/component/ConfirmDeleteModal.tsx",
            lineNumber: 161,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/component/ConfirmDeleteModal.tsx",
        lineNumber: 157,
        columnNumber: 5
    }, this);
}
_s(ConfirmDeleteModal, "z/7usjYQG+kc2Bk9LPVvHT5YQl4=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useI18n"]
    ];
});
_c = ConfirmDeleteModal;
var _c;
__turbopack_context__.k.register(_c, "ConfirmDeleteModal");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/component/ResultadosQueryComponent/ModalFooter.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ModalFooter
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/trash-2.js [app-client] (ecmascript) <export default as Trash2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$save$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Save$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/save.js [app-client] (ecmascript) <export default as Save>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/loader-circle.js [app-client] (ecmascript) <export default as Loader2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/context/I18nContext.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function ModalFooter({ onDelete, onCancel, onSave, isDeleting = false, isSaving = false, isLoading = false, disableSave = false, deleteText, cancelText, saveText, savingText }) {
    _s();
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useI18n"])();
    const isAnyActionRunning = isLoading || isDeleting || isSaving;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
        className: "flex flex-col sm:flex-row justify-between items-center gap-4 p-5 border-t border-gray-200 bg-gray-50 rounded-b-2xl",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-full sm:w-auto",
                children: onDelete && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: onDelete,
                    disabled: isAnyActionRunning,
                    className: "w-full sm:w-auto px-5 py-2.5 text-sm font-bold rounded-xl bg-white border border-red-200 text-red-600 hover:bg-red-50 hover:border-red-300 transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-red-500/50",
                    title: t("actions.deleteRecord") || "Eliminar este registro",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__["Trash2"], {
                            className: "w-4 h-4"
                        }, void 0, false, {
                            fileName: "[project]/app/component/ResultadosQueryComponent/ModalFooter.tsx",
                            lineNumber: 55,
                            columnNumber: 13
                        }, this),
                        deleteText || t("actions.delete") || "Eliminar"
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/component/ResultadosQueryComponent/ModalFooter.tsx",
                    lineNumber: 49,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/component/ResultadosQueryComponent/ModalFooter.tsx",
                lineNumber: 47,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex w-full sm:w-auto gap-3 justify-end",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: onCancel,
                        disabled: isAnyActionRunning,
                        className: "flex-1 sm:flex-none px-5 py-2.5 text-sm font-bold rounded-xl bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-300 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed",
                        children: cancelText || t("actions.cancel") || "Cancelar"
                    }, void 0, false, {
                        fileName: "[project]/app/component/ResultadosQueryComponent/ModalFooter.tsx",
                        lineNumber: 63,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: onSave,
                        disabled: disableSave || isAnyActionRunning,
                        className: "flex-1 sm:flex-none px-6 py-2.5 text-sm font-bold rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-blue-500/50",
                        children: isSaving ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                    className: "w-4 h-4 animate-spin"
                                }, void 0, false, {
                                    fileName: "[project]/app/component/ResultadosQueryComponent/ModalFooter.tsx",
                                    lineNumber: 78,
                                    columnNumber: 15
                                }, this),
                                savingText || t("actions.saving") || "Salvando..."
                            ]
                        }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$save$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Save$3e$__["Save"], {
                                    className: "w-4 h-4"
                                }, void 0, false, {
                                    fileName: "[project]/app/component/ResultadosQueryComponent/ModalFooter.tsx",
                                    lineNumber: 83,
                                    columnNumber: 15
                                }, this),
                                saveText || t("actions.saveChanges") || "Salvar Alterações"
                            ]
                        }, void 0, true)
                    }, void 0, false, {
                        fileName: "[project]/app/component/ResultadosQueryComponent/ModalFooter.tsx",
                        lineNumber: 71,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/component/ResultadosQueryComponent/ModalFooter.tsx",
                lineNumber: 62,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/component/ResultadosQueryComponent/ModalFooter.tsx",
        lineNumber: 44,
        columnNumber: 5
    }, this);
}
_s(ModalFooter, "82N5KF9nLzZ6+2WH7KIjzIXRkLw=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useI18n"]
    ];
});
_c = ModalFooter;
var _c;
__turbopack_context__.k.register(_c, "ModalFooter");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/referencia/component/ReferencePopup.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ReferencePopup",
    ()=>ReferencePopup
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/circle-alert.js [app-client] (ecmascript) <export default as AlertCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$database$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Database$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/database.js [app-client] (ecmascript) <export default as Database>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$refresh$2d$cw$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RefreshCw$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/refresh-cw.js [app-client] (ecmascript) <export default as RefreshCw>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$ResultadosQueryComponent$2f$FieldEditor$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/component/ResultadosQueryComponent/FieldEditor.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$services$2f$popups$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/services/popups.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$axioCuston$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/context/axioCuston.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/util/index.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$func$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/util/func.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$useRowDelete$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/hook/useRowDelete.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/context/I18nContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$ConfirmDeleteModal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/component/ConfirmDeleteModal.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$ResultadosQueryComponent$2f$ModalFooter$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/component/ResultadosQueryComponent/ModalFooter.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
;
;
;
;
;
;
;
;
;
;
const FieldSkeleton = ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "bg-white rounded-lg p-4 border border-gray-200 animate-pulse",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "h-4 bg-gray-200 rounded mb-2"
            }, void 0, false, {
                fileName: "[project]/app/referencia/component/ReferencePopup.tsx",
                lineNumber: 22,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "h-10 bg-gray-200 rounded"
            }, void 0, false, {
                fileName: "[project]/app/referencia/component/ReferencePopup.tsx",
                lineNumber: 23,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/app/referencia/component/ReferencePopup.tsx",
        lineNumber: 21,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
_c = FieldSkeleton;
const ReferencePopup = ()=>{
    _s();
    const searchParams = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"])();
    const table = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ReferencePopup.useMemo[table]": ()=>searchParams.get("table")
    }["ReferencePopup.useMemo[table]"], [
        searchParams
    ]);
    const field = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ReferencePopup.useMemo[field]": ()=>searchParams.get("field")
    }["ReferencePopup.useMemo[field]"], [
        searchParams
    ]);
    const value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ReferencePopup.useMemo[value]": ()=>searchParams.get("value")
    }["ReferencePopup.useMemo[value]"], [
        searchParams
    ]);
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useI18n"])();
    // Estados principais
    const [informacaosOftables, setInformacaosOftables] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [row, setRow] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        row: {},
        nameColumns: []
    });
    const [selectColumns, setSelectColumns] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    // Estados de edição
    const [editedFields, setEditedFields] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    const [enabledFields, setEnabledFields] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    const [errors, setErrors] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    // Estados de UI
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isSaving, setIsSaving] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [loadError, setLoadError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const { openReferencePopup: viewReferenceTable } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$services$2f$popups$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePopupReference"])();
    // Dados computados
    const selectedTables = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ReferencePopup.useMemo[selectedTables]": ()=>{
            return informacaosOftables.filter({
                "ReferencePopup.useMemo[selectedTables]": (t_meta)=>selectColumns.some({
                        "ReferencePopup.useMemo[selectedTables]": (col)=>col.startsWith(`${t_meta.table_name}.`)
                    }["ReferencePopup.useMemo[selectedTables]"])
            }["ReferencePopup.useMemo[selectedTables]"]);
        }
    }["ReferencePopup.useMemo[selectedTables]"], [
        selectColumns,
        informacaosOftables
    ]);
    const hasChanges = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ReferencePopup.useMemo[hasChanges]": ()=>{
            return Object.values(editedFields).some({
                "ReferencePopup.useMemo[hasChanges]": (f)=>f.hasChanged
            }["ReferencePopup.useMemo[hasChanges]"]);
        }
    }["ReferencePopup.useMemo[hasChanges]"], [
        editedFields
    ]);
    const hasValidationErrors = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ReferencePopup.useMemo[hasValidationErrors]": ()=>{
            return Object.values(errors).some({
                "ReferencePopup.useMemo[hasValidationErrors]": (error)=>error
            }["ReferencePopup.useMemo[hasValidationErrors]"]);
        }
    }["ReferencePopup.useMemo[hasValidationErrors]"], [
        errors
    ]);
    const changedFieldsCount = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ReferencePopup.useMemo[changedFieldsCount]": ()=>{
            return Object.values(editedFields).filter({
                "ReferencePopup.useMemo[changedFieldsCount]": (f)=>f.hasChanged
            }["ReferencePopup.useMemo[changedFieldsCount]"]).length;
        }
    }["ReferencePopup.useMemo[changedFieldsCount]"], [
        editedFields
    ]);
    // Carregamento inicial dos dados
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ReferencePopup.useEffect": ()=>{
            if (!table || !field || !value) {
                setLoadError(t("referencePopup.invalidParams") || 'Parâmetros inválidos: table, field e value são obrigatórios');
                return;
            }
            const controller = new AbortController();
            const fetchData = {
                "ReferencePopup.useEffect.fetchData": async ()=>{
                    try {
                        setIsLoading(true);
                        setLoadError('');
                        // Buscar metadados da tabela
                        const metadataResponse = await __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$axioCuston$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get(`/consu/metadata_fieds/${encodeURIComponent(table)}`, {
                            withCredentials: true,
                            signal: controller.signal
                        });
                        const metadata = metadataResponse.data;
                        const selectCols = metadata.colunas.reduce({
                            "ReferencePopup.useEffect.fetchData.selectCols": (acc, col)=>{
                                acc[`${table}.${col.nome}`] = `${table}.${col.nome}`;
                                return acc;
                            }
                        }["ReferencePopup.useEffect.fetchData.selectCols"], {});
                        // Construir query para buscar o registro
                        const query = {
                            baseTable: table,
                            aliaisTables: selectCols,
                            table_list: [
                                table
                            ],
                            joins: {},
                            where: [
                                {
                                    table_name_fil: table,
                                    column: field,
                                    operator: "=",
                                    value,
                                    logicalOperator: "AND",
                                    column_type: metadata.colunas.find({
                                        "ReferencePopup.useEffect.fetchData": (c)=>c.nome === field
                                    }["ReferencePopup.useEffect.fetchData"])?.tipo || "string",
                                    value_type: "string"
                                }
                            ],
                            limit: 1
                        };
                        // Executar query
                        const queryResponse = await __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$axioCuston$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].post("/exe/execute_query/", query, {
                            withCredentials: true,
                            signal: controller.signal
                        });
                        if (!queryResponse.data.preview[0]) {
                            setLoadError(t("referencePopup.notFound") || 'Registro não encontrado');
                            return;
                        }
                        const selectedRow = {
                            row: queryResponse.data.preview[0],
                            nameColumns: Object.keys(selectCols),
                            tableName: [
                                table
                            ]
                        };
                        setRow(selectedRow);
                        setInformacaosOftables([
                            metadata
                        ]);
                        setSelectColumns(Object.keys(selectCols));
                    } catch (error) {
                        if (error.name !== "CanceledError") {
                            console.error("Erro ao carregar dados:", error);
                            setLoadError(error.response?.data?.message || t("referencePopup.loadError") || 'Erro ao carregar dados');
                        }
                    } finally{
                        setIsLoading(false);
                    }
                }
            }["ReferencePopup.useEffect.fetchData"];
            fetchData();
            return ({
                "ReferencePopup.useEffect": ()=>controller.abort()
            })["ReferencePopup.useEffect"];
        }
    }["ReferencePopup.useEffect"], [
        table,
        field,
        value,
        t
    ]);
    // Hook customizado para deletar registro
    const onDelete = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ReferencePopup.useCallback[onDelete]": async (payload, index)=>{
            try {
                const firstTable = payload.tableForDelete?.[0];
                if (!firstTable) {
                    throw new Error("Nenhuma tabela foi informada para exclusão.");
                }
                const rowDelete = payload.rowDeletes[firstTable];
                if (!rowDelete) {
                    throw new Error(`Nenhuma configuração de exclusão encontrada para a tabela '${firstTable}'.`);
                }
                const normalizedPayload = {
                    ...payload,
                    rowDeletes: {
                        ...payload.rowDeletes,
                        [firstTable]: {
                            ...rowDelete,
                            index: rowDelete.index ?? index
                        }
                    }
                };
                await __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$axioCuston$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].delete("/delete/records", {
                    data: {
                        registros: [
                            normalizedPayload
                        ]
                    },
                    withCredentials: true,
                    headers: {
                        "Content-Type": "application/json"
                    }
                });
            } catch (error) {
                console.error("Erro ao eliminar registro:", error);
                throw error;
            }
        }
    }["ReferencePopup.useCallback[onDelete]"], []);
    const { handleDelete, showDeleteConfirm, setShowDeleteConfirm, isDeleting } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$useRowDelete$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRowDelete"])({
        row,
        selectedTables,
        onDelete,
        onClose: ("TURBOPACK compile-time truthy", 1) ? ({
            "ReferencePopup.useRowDelete": ()=>window.close()
        })["ReferencePopup.useRowDelete"] : "TURBOPACK unreachable"
    });
    // Inicializar campos editáveis
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ReferencePopup.useEffect": ()=>{
            if (!row?.row || Object.keys(row.row).length === 0) return;
            const initialEditedFields = {};
            const initialEnabledFields = {};
            Object.entries(row.row).forEach({
                "ReferencePopup.useEffect": ([key, val])=>{
                    initialEditedFields[key] = {
                        value: String(val ?? ''),
                        tableName: table || row.tableName?.[0] || "",
                        hasChanged: false,
                        type_column: "text"
                    };
                    initialEnabledFields[table + key] = false;
                }
            }["ReferencePopup.useEffect"]);
            setEditedFields(initialEditedFields);
            setEnabledFields(initialEnabledFields);
            setErrors({});
        }
    }["ReferencePopup.useEffect"], [
        row,
        informacaosOftables,
        table
    ]);
    // Handlers
    const handleFieldChange = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ReferencePopup.useCallback[handleFieldChange]": (key, val, tableName, columnType, isNullable)=>{
            let error = (0, __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["validateField"])(columnType, String(val));
            if (!isNullable && (val === "" || val === null || val === undefined)) {
                error = t("validation.required") || "Este campo é obrigatório.";
            }
            setErrors({
                "ReferencePopup.useCallback[handleFieldChange]": (prev)=>({
                        ...prev,
                        [key]: error || ''
                    })
            }["ReferencePopup.useCallback[handleFieldChange]"]);
            setEditedFields({
                "ReferencePopup.useCallback[handleFieldChange]": (prev)=>{
                    const originalValue = row?.row?.[key] ?? '';
                    const hasChanged = String(originalValue) !== val;
                    return {
                        ...prev,
                        [key]: {
                            value: val,
                            tableName,
                            hasChanged,
                            type_column: columnType
                        }
                    };
                }
            }["ReferencePopup.useCallback[handleFieldChange]"]);
        }
    }["ReferencePopup.useCallback[handleFieldChange]"], [
        row?.row,
        t
    ]);
    const handleToggleEdit = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ReferencePopup.useCallback[handleToggleEdit]": (fieldName)=>{
            setEnabledFields({
                "ReferencePopup.useCallback[handleToggleEdit]": (prev)=>({
                        ...prev,
                        [fieldName]: !prev[fieldName]
                    })
            }["ReferencePopup.useCallback[handleToggleEdit]"]);
        }
    }["ReferencePopup.useCallback[handleToggleEdit]"], []);
    const handleViewReference = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ReferencePopup.useCallback[handleViewReference]": (refTable, refField, refValue, name)=>{
            viewReferenceTable({
                table: refTable,
                field: refField,
                value: refValue
            }, {
                name
            });
        }
    }["ReferencePopup.useCallback[handleViewReference]"], [
        viewReferenceTable
    ]);
    const handleSave = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ReferencePopup.useCallback[handleSave]": async ()=>{
            if (!hasChanges || hasValidationErrors) return;
            if (!window.confirm(t("modals.confirmEdit") || "Tens a certeza que queres editar?")) return;
            setIsSaving(true);
            try {
                const tables_primary_keys_values = Object.entries(editedFields).filter({
                    "ReferencePopup.useCallback[handleSave].tables_primary_keys_values": ([, f])=>f.hasChanged
                }["ReferencePopup.useCallback[handleSave].tables_primary_keys_values"]).reduce({
                    "ReferencePopup.useCallback[handleSave].tables_primary_keys_values": (acc, [key, f])=>{
                        const t_meta = informacaosOftables.find({
                            "ReferencePopup.useCallback[handleSave].tables_primary_keys_values.t_meta": (t)=>t.table_name === f.tableName
                        }["ReferencePopup.useCallback[handleSave].tables_primary_keys_values.t_meta"]);
                        if (!t_meta) return acc;
                        if (!acc[t_meta.table_name]) {
                            const primaryKeyField = (0, __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$func$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findIdentifierField"])(t_meta.table_name, informacaosOftables)?.nome;
                            const primary_key_name = `${t_meta.table_name}.${primaryKeyField}`;
                            acc[t_meta.table_name] = {
                                primaryKey: primary_key_name,
                                valor: String(row?.row?.[primary_key_name]) ?? "null"
                            };
                        }
                        acc[t_meta.table_name][key] = f.value;
                        return acc;
                    }
                }["ReferencePopup.useCallback[handleSave].tables_primary_keys_values"], {});
                const updatedRow = Object.entries(editedFields).filter({
                    "ReferencePopup.useCallback[handleSave].updatedRow": ([, f])=>f.hasChanged
                }["ReferencePopup.useCallback[handleSave].updatedRow"]).reduce({
                    "ReferencePopup.useCallback[handleSave].updatedRow": (acc, [key, f])=>{
                        const [tableName, column] = key.split(".");
                        if (!acc[tableName]) acc[tableName] = {};
                        acc[tableName][column] = {
                            value: String(f.value),
                            type_column: f.type_column
                        };
                        return acc;
                    }
                }["ReferencePopup.useCallback[handleSave].updatedRow"], {});
                await __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$axioCuston$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].post("/exe/update_row", {
                    updatedRow,
                    tables_primary_keys_values
                }, {
                    withCredentials: true
                });
                setTimeout({
                    "ReferencePopup.useCallback[handleSave]": ()=>window.close()
                }["ReferencePopup.useCallback[handleSave]"], 500);
            } catch (error) {
                console.error("Erro ao salvar:", error);
                alert(t("modals.saveError") || "Erro ao salvar as alterações. Tente novamente.");
            } finally{
                setIsSaving(false);
            }
        }
    }["ReferencePopup.useCallback[handleSave]"], [
        hasChanges,
        hasValidationErrors,
        editedFields,
        informacaosOftables,
        row?.row,
        t
    ]);
    const handleClose = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ReferencePopup.useCallback[handleClose]": ()=>{
            if (hasChanges) {
                const confirm = window.confirm(t("modals.unsavedWarning") || "Você tem alterações não salvas. Deseja realmente sair?");
                if (!confirm) return;
            }
            if ("TURBOPACK compile-time truthy", 1) {
                window.close();
            }
        }
    }["ReferencePopup.useCallback[handleClose]"], [
        hasChanges,
        t
    ]);
    // Render: Loading
    if (isLoading) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "w-full h-screen bg-white flex flex-col",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                    className: "flex justify-between items-center border-b border-gray-200 p-4",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"
                            }, void 0, false, {
                                fileName: "[project]/app/referencia/component/ReferencePopup.tsx",
                                lineNumber: 318,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "text-xl font-bold text-gray-800",
                                children: t("referencePopup.loading") || "Carregando..."
                            }, void 0, false, {
                                fileName: "[project]/app/referencia/component/ReferencePopup.tsx",
                                lineNumber: 319,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/referencia/component/ReferencePopup.tsx",
                        lineNumber: 317,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                }, void 0, false, {
                    fileName: "[project]/app/referencia/component/ReferencePopup.tsx",
                    lineNumber: 316,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                    className: "flex-1 overflow-y-auto p-6",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-gray-50 rounded-lg p-5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "h-6 bg-gray-200 rounded mb-4 animate-pulse"
                            }, void 0, false, {
                                fileName: "[project]/app/referencia/component/ReferencePopup.tsx",
                                lineNumber: 324,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-1 md:grid-cols-2 gap-4",
                                children: Array.from({
                                    length: 6
                                }).map((_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(FieldSkeleton, {}, i, false, {
                                        fileName: "[project]/app/referencia/component/ReferencePopup.tsx",
                                        lineNumber: 326,
                                        columnNumber: 56
                                    }, ("TURBOPACK compile-time value", void 0)))
                            }, void 0, false, {
                                fileName: "[project]/app/referencia/component/ReferencePopup.tsx",
                                lineNumber: 325,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/referencia/component/ReferencePopup.tsx",
                        lineNumber: 323,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                }, void 0, false, {
                    fileName: "[project]/app/referencia/component/ReferencePopup.tsx",
                    lineNumber: 322,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/app/referencia/component/ReferencePopup.tsx",
            lineNumber: 315,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0));
    }
    // Render: Error
    if (loadError) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "w-full h-screen bg-white flex flex-col items-center justify-center",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
                        className: "w-16 h-16 text-red-500 mx-auto mb-4"
                    }, void 0, false, {
                        fileName: "[project]/app/referencia/component/ReferencePopup.tsx",
                        lineNumber: 339,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "text-xl font-bold text-gray-800 mb-2",
                        children: t("referencePopup.errorTitle") || "Erro ao Carregar"
                    }, void 0, false, {
                        fileName: "[project]/app/referencia/component/ReferencePopup.tsx",
                        lineNumber: 340,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-gray-600 mb-4",
                        children: loadError
                    }, void 0, false, {
                        fileName: "[project]/app/referencia/component/ReferencePopup.tsx",
                        lineNumber: 341,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>window.location.reload(),
                        className: "px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2 mx-auto",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$refresh$2d$cw$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RefreshCw$3e$__["RefreshCw"], {
                                className: "w-4 h-4"
                            }, void 0, false, {
                                fileName: "[project]/app/referencia/component/ReferencePopup.tsx",
                                lineNumber: 346,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            t("actions.tryAgain") || "Tentar Novamente"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/referencia/component/ReferencePopup.tsx",
                        lineNumber: 342,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/app/referencia/component/ReferencePopup.tsx",
                lineNumber: 338,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0))
        }, void 0, false, {
            fileName: "[project]/app/referencia/component/ReferencePopup.tsx",
            lineNumber: 337,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0));
    }
    // Render: No Data
    if (!row || selectedTables.length === 0) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "w-full h-screen bg-white flex flex-col items-center justify-center",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$database$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Database$3e$__["Database"], {
                        className: "w-16 h-16 text-gray-400 mx-auto mb-4"
                    }, void 0, false, {
                        fileName: "[project]/app/referencia/component/ReferencePopup.tsx",
                        lineNumber: 359,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "text-xl font-bold text-gray-800 mb-2",
                        children: t("referencePopup.noDataTitle") || "Nenhum Dado Encontrado"
                    }, void 0, false, {
                        fileName: "[project]/app/referencia/component/ReferencePopup.tsx",
                        lineNumber: 360,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-gray-600",
                        children: t("referencePopup.noDataDesc") || "Não foi possível carregar os dados solicitados."
                    }, void 0, false, {
                        fileName: "[project]/app/referencia/component/ReferencePopup.tsx",
                        lineNumber: 361,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/app/referencia/component/ReferencePopup.tsx",
                lineNumber: 358,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0))
        }, void 0, false, {
            fileName: "[project]/app/referencia/component/ReferencePopup.tsx",
            lineNumber: 357,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0));
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-full h-screen bg-white flex flex-col",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "flex justify-between items-center border-b border-gray-200 p-4 shadow-sm bg-white sticky top-0 z-10",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "text-xl font-bold text-gray-800",
                                children: t("referencePopup.headerTitle") || "Detalhes da Linha"
                            }, void 0, false, {
                                fileName: "[project]/app/referencia/component/ReferencePopup.tsx",
                                lineNumber: 372,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            hasChanges && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "flex items-center gap-1 text-amber-600 text-sm",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
                                            className: "w-4 h-4"
                                        }, void 0, false, {
                                            fileName: "[project]/app/referencia/component/ReferencePopup.tsx",
                                            lineNumber: 376,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        changedFieldsCount,
                                        " ",
                                        t("common.field") || "campo",
                                        changedFieldsCount !== 1 ? 's' : '',
                                        " ",
                                        t("common.changed") || "alterado",
                                        changedFieldsCount !== 1 ? 's' : ''
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/referencia/component/ReferencePopup.tsx",
                                    lineNumber: 375,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/app/referencia/component/ReferencePopup.tsx",
                                lineNumber: 374,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/referencia/component/ReferencePopup.tsx",
                        lineNumber: 371,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: handleClose,
                        className: "text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-full hover:bg-gray-100",
                        title: t("actions.close") || "Fechar",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                            className: "w-6 h-6"
                        }, void 0, false, {
                            fileName: "[project]/app/referencia/component/ReferencePopup.tsx",
                            lineNumber: 388,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/app/referencia/component/ReferencePopup.tsx",
                        lineNumber: 383,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/app/referencia/component/ReferencePopup.tsx",
                lineNumber: 370,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "flex-1 overflow-y-auto p-6 bg-gray-50",
                children: selectedTables.map((metadata, tableIndex)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-white rounded-lg p-6 mb-6 shadow-sm border border-gray-200",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "text-lg font-semibold text-gray-700 mb-6 flex items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "w-3 h-3 bg-blue-500 rounded-full flex-shrink-0"
                                    }, void 0, false, {
                                        fileName: "[project]/app/referencia/component/ReferencePopup.tsx",
                                        lineNumber: 397,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            t("common.table") || "Tabela",
                                            ": ",
                                            metadata.table_name
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/referencia/component/ReferencePopup.tsx",
                                        lineNumber: 398,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-sm text-gray-500 font-normal",
                                        children: [
                                            "(",
                                            metadata.colunas.length,
                                            " ",
                                            t("common.fields") || "campos",
                                            ")"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/referencia/component/ReferencePopup.tsx",
                                        lineNumber: 399,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/referencia/component/ReferencePopup.tsx",
                                lineNumber: 396,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4",
                                children: metadata.colunas.map((col, index)=>{
                                    // 1. Extrai apenas o nome da tabela (remove o schema, se houver)
                                    const justTable = metadata.table_name.includes(".") ? metadata.table_name.split(".").pop() : metadata.table_name;
                                    // 2. Monta as 3 possíveis chaves que podem estar no nosso State
                                    const keyWithSchema = `${metadata.table_name}.${col.nome}`; // Ex: public.users.name
                                    const keyWithTable = `${justTable}.${col.nome}`; // Ex: users.name
                                    const keyJustColumn = col.nome; // Ex: name
                                    // 3. Descobre qual é a chave correta procurando no objeto
                                    const correctKey = editedFields[keyWithSchema] ? keyWithSchema : editedFields[keyWithTable] ? keyWithTable : editedFields[keyJustColumn] ? keyJustColumn : null;
                                    // 4. Pega os valores
                                    const editedField = correctKey ? editedFields[correctKey] : null;
                                    if (!editedField) return null;
                                    // Como editField existe, sabemos que correctKey é uma string!
                                    const isEnabled = enabledFields[correctKey] ?? false;
                                    const hasError = errors[correctKey] ?? "";
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$ResultadosQueryComponent$2f$FieldEditor$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FieldEditor"], {
                                        col: col,
                                        qualifiedName: correctKey,
                                        metadata: metadata,
                                        editedField: editedField,
                                        isEnabled: isEnabled,
                                        hasError: hasError,
                                        onFieldChange: handleFieldChange,
                                        onToggleEdit: handleToggleEdit,
                                        onViewReference: handleViewReference
                                    }, `${correctKey}_${index}`, false, {
                                        fileName: "[project]/app/referencia/component/ReferencePopup.tsx",
                                        lineNumber: 432,
                                        columnNumber: 19
                                    }, ("TURBOPACK compile-time value", void 0));
                                })
                            }, void 0, false, {
                                fileName: "[project]/app/referencia/component/ReferencePopup.tsx",
                                lineNumber: 404,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, `${metadata.table_name}_${tableIndex}`, true, {
                        fileName: "[project]/app/referencia/component/ReferencePopup.tsx",
                        lineNumber: 395,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)))
            }, void 0, false, {
                fileName: "[project]/app/referencia/component/ReferencePopup.tsx",
                lineNumber: 393,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$ResultadosQueryComponent$2f$ModalFooter$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                onDelete: ()=>setShowDeleteConfirm(true),
                onCancel: handleClose,
                onSave: handleSave,
                isLoading: isLoading,
                isDeleting: isDeleting,
                isSaving: isSaving,
                disableSave: !hasChanges || isLoading || isDeleting || Object.values(errors).some((error)=>error)
            }, void 0, false, {
                fileName: "[project]/app/referencia/component/ReferencePopup.tsx",
                lineNumber: 452,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$ConfirmDeleteModal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                isOpen: showDeleteConfirm,
                type: "single",
                isDeleting: isDeleting,
                onClose: ()=>setShowDeleteConfirm(false),
                onConfirm: ()=>handleDelete()
            }, void 0, false, {
                fileName: "[project]/app/referencia/component/ReferencePopup.tsx",
                lineNumber: 463,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/app/referencia/component/ReferencePopup.tsx",
        lineNumber: 368,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(ReferencePopup, "GAGEU26y58Wq6M+BzMbfa+op+AQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"],
        __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useI18n"],
        __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$services$2f$popups$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePopupReference"],
        __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$useRowDelete$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRowDelete"]
    ];
});
_c1 = ReferencePopup;
var _c, _c1;
__turbopack_context__.k.register(_c, "FieldSkeleton");
__turbopack_context__.k.register(_c1, "ReferencePopup");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/referencia/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ReferencePopupWrapper
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$referencia$2f$component$2f$ReferencePopup$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/referencia/component/ReferencePopup.tsx [app-client] (ecmascript)");
'use client';
;
;
;
function ReferencePopupWrapper() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Suspense"], {
        fallback: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "w-full h-screen bg-white flex items-center justify-center",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"
                    }, void 0, false, {
                        fileName: "[project]/app/referencia/page.tsx",
                        lineNumber: 11,
                        columnNumber: 11
                    }, void 0),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-gray-600",
                        children: "Carregando parâmetros..."
                    }, void 0, false, {
                        fileName: "[project]/app/referencia/page.tsx",
                        lineNumber: 12,
                        columnNumber: 11
                    }, void 0)
                ]
            }, void 0, true, {
                fileName: "[project]/app/referencia/page.tsx",
                lineNumber: 10,
                columnNumber: 9
            }, void 0)
        }, void 0, false, {
            fileName: "[project]/app/referencia/page.tsx",
            lineNumber: 9,
            columnNumber: 7
        }, void 0),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$referencia$2f$component$2f$ReferencePopup$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ReferencePopup"], {}, void 0, false, {
            fileName: "[project]/app/referencia/page.tsx",
            lineNumber: 16,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/referencia/page.tsx",
        lineNumber: 8,
        columnNumber: 5
    }, this);
}
_c = ReferencePopupWrapper;
var _c;
__turbopack_context__.k.register(_c, "ReferencePopupWrapper");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_2b1f4ad9._.js.map