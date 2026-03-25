(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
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
"[project]/util/linhaCompletaBusca.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "clearRowDataCache",
    ()=>clearRowDataCache,
    "fetchRowData",
    ()=>fetchRowData,
    "fetchRowDataIndex",
    ()=>fetchRowDataIndex
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$axioCuston$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/context/axioCuston.ts [app-client] (ecmascript)");
;
const MAX_CACHE_SIZE = 25;
// 📦 Armazém de cache local para as requisições
const queryCache = new Map();
const clearRowDataCache = ()=>{
    queryCache.clear();
    console.log("🧹 Cache de linhas limpo.");
};
/**
 * 🛠️ Helper interno: Gerencia a adição no cache respeitando o limite.
 * Usa o padrão LRU (Least Recently Used).
 */ const setCacheItem = (key, promise)=>{
    // Se a chave já existe, removemos para inseri-la de novo no "final" da fila (atualiza a prioridade)
    if (queryCache.has(key)) {
        queryCache.delete(key);
    }
    queryCache.set(key, promise);
    // Se exceder o limite, removemos o item mais antigo (o primeiro do Map)
    if (queryCache.size > MAX_CACHE_SIZE) {
        const oldestKey = queryCache.keys().next().value;
        if (oldestKey) {
            queryCache.delete(oldestKey);
            console.log(`🗑️ Limite de cache atingido (${MAX_CACHE_SIZE}). O registro mais antigo foi removido.`);
        }
    }
};
const fetchRowData = async (row, tableName, primaryKeyField, col_type, primaryKeyValue, tableColumns, currentRowData)=>{
    if (row?.index === undefined || row.index === null) {
        console.warn("⚠️ Índice da linha não informado");
        return null;
    }
    // 🏆 1. OTIMIZAÇÃO: Verifica se já temos todas as colunas na tela
    let hasMissingColumns = false;
    const currentData = currentRowData || {};
    if (tableColumns && tableColumns.length > 0) {
        for (const col of tableColumns){
            const fullKey = `${tableName}.${col.nome}`;
            const shortKey = col.nome;
            if (!Object.prototype.hasOwnProperty.call(currentData, fullKey) && !Object.prototype.hasOwnProperty.call(currentData, shortKey)) {
                hasMissingColumns = true;
                break; // Achou pelo menos uma coluna faltando, para o loop e vai pro fetch!
            }
        }
    } else {
        hasMissingColumns = true; // Se não sabemos as colunas, forçamos a busca por segurança
    }
    // Se não falta nada, cancela a requisição e devolve os dados da tela!
    if (!hasMissingColumns) {
        console.log(`⚡ Todas as colunas da tabela ${tableName} já estão na tela. Requisição evitada!`);
        return currentData;
    }
    // 2. Lógica de Cache
    const orderByStr = row.orderBy ? JSON.stringify(row.orderBy) : "[]";
    const cacheKey = `fetchRowData_${tableName}_${row.index}_${primaryKeyField}_${primaryKeyValue}_${orderByStr}`;
    if (queryCache.has(cacheKey)) {
        console.log(`📦 Retornando dados do Cache: ${cacheKey}`);
        const cachedPromise = queryCache.get(cacheKey);
        setCacheItem(cacheKey, cachedPromise);
        return cachedPromise;
    }
    // 3. Execução da Requisição
    const requestPromise = (async ()=>{
        try {
            const response = await __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$axioCuston$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get(`/consu/linha-completa/${encodeURIComponent(row?.index || 0)}`, {
                params: {
                    primary_key_field: primaryKeyField,
                    col_type: col_type ?? "",
                    primary_key_value: primaryKeyValue ?? "",
                    order_by: orderByStr,
                    table_name: tableName
                },
                withCredentials: true
            });
            const result = response.data?.data?.__root__ ?? null;
            if (result === null) {
                console.warn(`⚠️ Resultado nulo recebido. Removendo do cache: ${cacheKey}`);
                queryCache.delete(cacheKey);
                return null;
            }
            // 🚨 4. A TRADUÇÃO DAS CHAVES (Garantir formato tabela.coluna)
            const mappedResult = {};
            Object.entries(result).forEach(([key, value])=>{
                // Se o backend retornar "name", nós forçamos para "public.db_fields.name"
                const finalKey = key.includes(".") ? key : `${tableName}.${key}`;
                mappedResult[finalKey] = value;
            });
            // 🧩 5. MERGE SEGURO: Mistura o que já tínhamos com o resultado formatado
            const completeRow = {
                ...currentData,
                ...mappedResult
            };
            return completeRow;
        } catch (error) {
            console.error("❌ Erro ao buscar linha completa:", error);
            queryCache.delete(cacheKey);
            return null;
        }
    })();
    setCacheItem(cacheKey, requestPromise);
    return requestPromise;
};
const fetchRowDataIndex = async (index, payload, all_colunas, currentRowData)=>{
    // 1. Validações iniciais
    if (typeof index !== "number" || Number.isNaN(index) || index < 0) {
        console.warn(`⚠️ Índice da linha inválido. Recebido: ${index}`);
        return null;
    }
    if (!payload || typeof payload !== "object") {
        console.warn("⚠️ Payload inválido ou não informado.");
        return null;
    }
    // 2. Setup do Payload de requisição
    const requestPayload = {
        ...payload,
        aliaisTables: {} // Começa vazio, pede só o que falta
    };
    let columnsToFetch = 0;
    let hasBaseTableColumn = false;
    // 🚨 3. O MAPA DE TRADUÇÃO: Guarda a relação "nome_curto" -> "nome.longo.com.schema"
    const expectedKeysMap = {};
    if (all_colunas) {
        Object.entries(all_colunas).forEach(([tableName, colunas])=>{
            colunas.forEach((col)=>{
                const fullColumnKey = `${tableName}.${col.nome}`;
                const shortColumnKey = col.nome;
                // Verifica se a coluna já existe (com nome longo ou curto)
                const alreadyHasData = Object.prototype.hasOwnProperty.call(currentRowData, fullColumnKey) || Object.prototype.hasOwnProperty.call(currentRowData, shortColumnKey);
                if (!alreadyHasData) {
                    // Solicita a chave completa para o banco
                    requestPayload.aliaisTables[fullColumnKey] = fullColumnKey;
                    // Ensina ao tradutor que se o banco retornar "name", deve virar "public.tabela.name"
                    expectedKeysMap[shortColumnKey] = fullColumnKey;
                    columnsToFetch++;
                    if (tableName === payload.baseTable) hasBaseTableColumn = true;
                }
            });
        });
    }
    // 🏆 4. OTIMIZAÇÃO EXTREMA: Se não falta nada, devolve a memória e encerra!
    if (columnsToFetch === 0) {
        console.log("⚡ Todas as colunas já estão nos dados da tabela. Requisição evitada!");
        return currentRowData;
    }
    // 🛠️ 5. BLINDAGEM DO BACKEND: O SQLAlchemy falha se a "baseTable" não estiver no SELECT.
    // Se o frontend só precisou de colunas do JOIN, forçamos a 1ª coluna da baseTable só para não dar erro 500.
    if (!hasBaseTableColumn && all_colunas[payload.baseTable] && all_colunas[payload.baseTable].length > 0) {
        const primeiraColunaBase = all_colunas[payload.baseTable][0];
        const baseColKey = `${payload.baseTable}.${primeiraColunaBase.nome}`;
        requestPayload.aliaisTables[baseColKey] = baseColKey;
        expectedKeysMap[primeiraColunaBase.nome] = baseColKey;
    }
    // 6. Tratamento de Cache
    const cacheKey = `fetchRowDataIndex_${index}_${JSON.stringify(requestPayload)}`;
    if (queryCache.has(cacheKey)) {
        console.log(`📦 Retornando dados do Cache: ${cacheKey}`);
        const cachedPromise = queryCache.get(cacheKey);
        setCacheItem(cacheKey, cachedPromise);
        return cachedPromise;
    }
    // 7. Execução da Requisição
    const requestPromise = (async ()=>{
        try {
            const response = await __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$axioCuston$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].post(`/consu/query_line/${encodeURIComponent(index)}`, requestPayload, {
                withCredentials: true
            });
            const partialResult = response.data?.data ?? null;
            if (partialResult === null) {
                queryCache.delete(cacheKey);
                return null;
            }
            // 🚨 8. A TRADUÇÃO DAS CHAVES ACONTECE AQUI
            const mappedPartialResult = {};
            Object.entries(partialResult).forEach(([key, value])=>{
                // Se o backend enviou "name", o tradutor acha "public.db_fields.name". 
                // Se já vier "public.db_fields.name", ele usa a própria key.
                const finalKey = expectedKeysMap[key] || key;
                mappedPartialResult[finalKey] = value;
            });
            // 🧩 9. MERGE FINAL: Junta os dados da tela com os dados novos (ambos agora possuem chaves longas)
            const completeRow = {
                ...currentRowData,
                ...mappedPartialResult
            };
            return completeRow;
        } catch (error) {
            console.error(`❌ Erro ao buscar linha completa (index: ${index}):`, error);
            queryCache.delete(cacheKey);
            return null;
        }
    })();
    setCacheItem(cacheKey, requestPromise);
    return requestPromise;
};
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
"[project]/hook/useDeleteOperations.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useDeleteOperations",
    ()=>useDeleteOperations
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$axioCuston$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/context/axioCuston.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$logger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/util/logger.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
;
const logger = (0, __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$logger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createLogger"])({
    hook: "useDeleteOperations"
});
const useDeleteOperations = ()=>{
    _s();
    const [isDeleting, setIsDeleting] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [deleteProgress, setDeleteProgress] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const deleteInProgressRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const progressResetTimeoutRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const resetProgressLater = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useDeleteOperations.useCallback[resetProgressLater]": ()=>{
            if (progressResetTimeoutRef.current) {
                window.clearTimeout(progressResetTimeoutRef.current);
            }
            progressResetTimeoutRef.current = window.setTimeout({
                "useDeleteOperations.useCallback[resetProgressLater]": ()=>{
                    setDeleteProgress(0);
                    progressResetTimeoutRef.current = null;
                }
            }["useDeleteOperations.useCallback[resetProgressLater]"], 300);
        }
    }["useDeleteOperations.useCallback[resetProgressLater]"], []);
    const eliminarRegistrosSelecionados = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useDeleteOperations.useCallback[eliminarRegistrosSelecionados]": async (lista, queryResults, setQueryResults)=>{
            if (deleteInProgressRef.current) {
                logger.warn("Operação de exclusão já em andamento");
                return;
            }
            if (!lista?.length) {
                logger.warn("Nenhum registro selecionado para exclusão");
                return;
            }
            return logger.measure("Eliminação em lote de registros", {
                "useDeleteOperations.useCallback[eliminarRegistrosSelecionados]": async ()=>{
                    logger.info("Iniciando exclusão em lote", {
                        totalRegistros: lista.length,
                        totalPreviewAtual: queryResults.preview?.length ?? 0
                    });
                    deleteInProgressRef.current = true;
                    setIsDeleting(true);
                    setDeleteProgress(0);
                    try {
                        setDeleteProgress(20);
                        const payloadsValidos = lista.filter({
                            "useDeleteOperations.useCallback[eliminarRegistrosSelecionados].payloadsValidos": (item)=>item && Array.isArray(item.tableForDelete) && item.tableForDelete.length > 0 && item.rowDeletes && Object.keys(item.rowDeletes).length > 0
                        }["useDeleteOperations.useCallback[eliminarRegistrosSelecionados].payloadsValidos"]);
                        if (!payloadsValidos.length) {
                            throw new Error("Nenhum payload válido para exclusão foi gerado.");
                        }
                        logger.debug("Payloads validados com sucesso", {
                            totalPayloads: payloadsValidos.length,
                            payloadsSummary: payloadsValidos.map({
                                "useDeleteOperations.useCallback[eliminarRegistrosSelecionados]": (p)=>({
                                        tables: Object.keys(p.rowDeletes || {}),
                                        tablesWithValues: Object.entries(p.rowDeletes || {}).filter({
                                            "useDeleteOperations.useCallback[eliminarRegistrosSelecionados]": ([_, config])=>config.primaryKeyValue != null
                                        }["useDeleteOperations.useCallback[eliminarRegistrosSelecionados]"]).map({
                                            "useDeleteOperations.useCallback[eliminarRegistrosSelecionados]": ([tableName])=>tableName
                                        }["useDeleteOperations.useCallback[eliminarRegistrosSelecionados]"]),
                                        tablesWithoutValues: Object.entries(p.rowDeletes || {}).filter({
                                            "useDeleteOperations.useCallback[eliminarRegistrosSelecionados]": ([_, config])=>config.primaryKeyValue == null
                                        }["useDeleteOperations.useCallback[eliminarRegistrosSelecionados]"]).map({
                                            "useDeleteOperations.useCallback[eliminarRegistrosSelecionados]": ([tableName])=>tableName
                                        }["useDeleteOperations.useCallback[eliminarRegistrosSelecionados]"])
                                    })
                            }["useDeleteOperations.useCallback[eliminarRegistrosSelecionados]"]),
                            hasQueryPayload: !!queryResults.QueryPayload
                        });
                        setDeleteProgress(50);
                        const requestPayload = {
                            registros: payloadsValidos,
                            payloadSelectedRow: queryResults.QueryPayload
                        };
                        logger.debug("Enviando payload para API", {
                            endpoint: "/delete/records",
                            registrosCount: payloadsValidos.length,
                            payloadSize: JSON.stringify(requestPayload).length
                        });
                        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$axioCuston$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].delete("/delete/records", {
                            data: requestPayload,
                            withCredentials: true
                        });
                        if (!response.data) {
                            throw new Error("Resposta da API vazia");
                        }
                        logger.debug("Resposta da API recebida", {
                            status: response.status
                        });
                        setDeleteProgress(80);
                        const indicesParaRemover = new Set();
                        for (const item of payloadsValidos){
                            for (const rowDelete of Object.values(item.rowDeletes || {})){
                                if (typeof rowDelete.index === "number" && rowDelete.index >= 0) {
                                    indicesParaRemover.add(rowDelete.index);
                                }
                            }
                        }
                        const previewAtual = Array.isArray(queryResults.preview) ? queryResults.preview : [];
                        const newPreview = previewAtual.filter({
                            "useDeleteOperations.useCallback[eliminarRegistrosSelecionados].newPreview": (_, idx)=>!indicesParaRemover.has(idx)
                        }["useDeleteOperations.useCallback[eliminarRegistrosSelecionados].newPreview"]);
                        const totalRemovido = indicesParaRemover.size;
                        const novoTotal = Math.max(0, (queryResults.totalResults || 0) - totalRemovido);
                        setQueryResults({
                            ...queryResults,
                            preview: newPreview,
                            totalResults: novoTotal
                        });
                        setDeleteProgress(100);
                        logger.success("Exclusão em lote concluída com sucesso", {
                            registrosEliminados: totalRemovido,
                            previewAtualizado: newPreview.length,
                            totalResultsAtualizado: novoTotal
                        });
                    } catch (error) {
                        logger.error("Erro durante exclusão em lote", error, {
                            listaCount: lista.length,
                            queryResultsPreviewCount: queryResults.preview?.length,
                            hasQueryPayload: !!queryResults.QueryPayload
                        });
                        throw error;
                    } finally{
                        deleteInProgressRef.current = false;
                        setIsDeleting(false);
                        resetProgressLater();
                    }
                }
            }["useDeleteOperations.useCallback[eliminarRegistrosSelecionados]"], {
                operation: "batch_delete",
                batchSize: lista.length
            });
        }
    }["useDeleteOperations.useCallback[eliminarRegistrosSelecionados]"], [
        resetProgressLater
    ]);
    const eliminarTodosRegistros = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useDeleteOperations.useCallback[eliminarTodosRegistros]": async (queryResults, setQueryResults)=>{
            if (deleteInProgressRef.current) {
                logger.warn("Operação de exclusão já em andamento");
                return;
            }
            return logger.measure("Eliminação de todos os registros", {
                "useDeleteOperations.useCallback[eliminarTodosRegistros]": async ()=>{
                    deleteInProgressRef.current = true;
                    setIsDeleting(true);
                    setDeleteProgress(0);
                    try {
                        if (!queryResults.QueryPayload) {
                            throw new Error("QueryPayload não encontrado para eliminar todos os registros.");
                        }
                        setDeleteProgress(30);
                        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$axioCuston$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].delete("/delete/delete_all", {
                            data: queryResults.QueryPayload,
                            withCredentials: true
                        });
                        if (!response.data) {
                            throw new Error("Resposta da API vazia");
                        }
                        setDeleteProgress(70);
                        setQueryResults({
                            ...queryResults,
                            preview: [],
                            totalResults: 0
                        });
                        setDeleteProgress(100);
                        logger.success("Todos os registros eliminados com sucesso", {
                            totalResultsAnterior: queryResults.totalResults
                        });
                    } catch (error) {
                        logger.error("Erro ao eliminar todos os registros", error, {
                            previewCount: queryResults.preview?.length,
                            hasQueryPayload: !!queryResults.QueryPayload
                        });
                        throw error;
                    } finally{
                        deleteInProgressRef.current = false;
                        setIsDeleting(false);
                        resetProgressLater();
                    }
                }
            }["useDeleteOperations.useCallback[eliminarTodosRegistros]"], {
                operation: "delete_all_records"
            });
        }
    }["useDeleteOperations.useCallback[eliminarTodosRegistros]"], [
        resetProgressLater
    ]);
    const setDeleteProgressWrapper = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useDeleteOperations.useCallback[setDeleteProgressWrapper]": (progress)=>{
            setDeleteProgress(progress);
        }
    }["useDeleteOperations.useCallback[setDeleteProgressWrapper]"], []);
    const setIsDeletingWrapper = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useDeleteOperations.useCallback[setIsDeletingWrapper]": (deleting)=>{
            setIsDeleting(deleting);
        }
    }["useDeleteOperations.useCallback[setIsDeletingWrapper]"], []);
    return {
        eliminarRegistrosSelecionados,
        eliminarTodosRegistros,
        state: {
            isDeleting,
            deleteProgress
        },
        setDeleteProgress: setDeleteProgressWrapper,
        setIsDeleting: setIsDeletingWrapper
    };
};
_s(useDeleteOperations, "wPvN5NXkyjovgsKo8w0GuS4x8r0=");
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
"[project]/hook/queryExecuteUse.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "QuerySSEClient",
    ()=>QuerySSEClient,
    "SSEState",
    ()=>SSEState
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
/**
 * Cliente JavaScript melhorado para execução de queries via SSE
 * Compatível com o backend otimizado
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$axioCuston$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/context/axioCuston.ts [app-client] (ecmascript)");
;
// Configurações
const SSE_CONFIG = {
    RECONNECT_ATTEMPTS: 3,
    RECONNECT_DELAY: 1000,
    TIMEOUT: 300000,
    HEARTBEAT_INTERVAL: 30000
};
var SSEState = /*#__PURE__*/ function(SSEState) {
    SSEState["IDLE"] = "idle";
    SSEState["CONNECTING"] = "connecting";
    SSEState["CONNECTED"] = "connected";
    SSEState["PROCESSING"] = "processing";
    SSEState["COMPLETED"] = "completed";
    SSEState["ERROR"] = "error";
    SSEState["CLOSED"] = "closed";
    return SSEState;
}({});
class QuerySSEClient {
    onStateChange;
    onData;
    onCount;
    onError;
    onProgress;
    eventSource;
    channelId;
    state;
    reconnectAttempts;
    timeoutId;
    heartbeatId;
    constructor(onStateChange, onData, onCount, onError, onProgress){
        this.onStateChange = onStateChange;
        this.onData = onData;
        this.onCount = onCount;
        this.onError = onError;
        this.onProgress = onProgress;
        this.eventSource = null;
        this.channelId = null;
        this.state = "idle";
        this.reconnectAttempts = 0;
        this.timeoutId = null;
        this.heartbeatId = null;
    }
    setState(newState) {
        if (this.state !== newState) {
            // console.log(`🔄 SSE State: ${this.state} → ${newState}`);
            this.state = newState;
            this.onStateChange(newState);
        }
    }
    startTimeout() {
        this.clearTimeout();
        this.timeoutId = setTimeout(()=>{
            console.warn('⏰ SSE Timeout - fechando conexão');
            this.close('timeout');
            this.onError('Timeout na execução da query');
        }, SSE_CONFIG.TIMEOUT);
    }
    clearTimeout() {
        if (this.timeoutId) {
            clearTimeout(this.timeoutId);
            this.timeoutId = null;
        }
    }
    startHeartbeat() {
        this.clearHeartbeat();
        this.heartbeatId = setInterval(()=>{
            if (this.eventSource?.readyState === EventSource.OPEN) {
                console.log('💓 SSE Heartbeat - conexão ativa');
            }
        }, SSE_CONFIG.HEARTBEAT_INTERVAL);
    }
    clearHeartbeat() {
        if (this.heartbeatId) {
            clearInterval(this.heartbeatId);
            this.heartbeatId = null;
        }
    }
    async createChannel(query) {
        try {
            const response = await __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$axioCuston$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].post('/exe/start-query', {
                ...query
            }, {
                withCredentials: true,
                timeout: 10000 // 10 segundos timeout para criar canal
            });
            if (!response.data?.channelId) {
                throw new Error('Channel ID não recebido do servidor');
            }
            return response.data.channelId;
        } catch (error) {
            console.error('❌ Erro ao criar canal:', error);
            if (error.response?.status === 400) {
                throw new Error('Dados da query inválidos');
            } else if (error.response?.status === 500) {
                throw new Error('Erro interno do servidor');
            }
            throw new Error('Falha ao criar canal de comunicação');
        }
    }
    setupEventSource(channelId) {
        const url = `${("TURBOPACK compile-time value", "http://localhost:8000/")}exe/query-sse/${channelId}`;
        // console.log('🔌 Conectando ao SSE:', url);
        this.eventSource = new EventSource(url, {
            withCredentials: true
        });
        // Handler para conexão aberta
        this.eventSource.onopen = ()=>{
            console.log('🟢 SSE Conectado');
            this.setState("connected");
            this.reconnectAttempts = 0;
            this.startHeartbeat();
        };
        // Handler para status
        this.eventSource.addEventListener('status', (event)=>{
            try {
                const data = JSON.parse(event.data);
                // console.log('📊 Status:', data);
                switch(data.status){
                    case 'started':
                        this.setState("processing");
                        this.onProgress?.('Iniciando execução da query...');
                        break;
                    case 'completed':
                    case 'finalizado':
                        this.setState("completed");
                        this.onProgress?.('Query executada com sucesso!');
                        this.close('completed');
                        break;
                    default:
                        this.onProgress?.(data.status);
                }
            } catch (error) {
                console.warn('⚠️ Erro ao processar status:', error);
            }
        });
        // Handler para dados da query
        this.eventSource.addEventListener('data', (event)=>{
            try {
                const queryResult = JSON.parse(event.data);
                // console.log('📊 Dados recebidos:', queryResult);
                if (queryResult.success) {
                    this.onData(queryResult);
                    this.onProgress?.(`Query executada em ${queryResult.duration_ms}ms ${queryResult.query ? '(cache)' : ''}`);
                } else {
                    this.onError('Erro na execução da query');
                }
            } catch (error) {
                console.error('❌ Erro ao processar dados:', error);
                this.onError('Erro ao processar dados da resposta');
            }
        });
        // Handler para contagem
        this.eventSource.addEventListener('count', (event)=>{
            try {
                const countResult = JSON.parse(event.data);
                // console.log('🔢 Count recebido:', countResult);
                if (countResult.success) {
                    this.onCount(countResult);
                    this.onProgress?.(`Contagem: ${countResult.count} registros ${countResult.query ? '(cache)' : ''}`);
                }
            } catch (error) {
                console.error('❌ Erro ao processar count:', error);
                this.onError('Erro ao processar contagem');
            }
        });
        // Handler para erros
        this.eventSource.addEventListener('error', (event)=>{
            try {
                const errorData = JSON.parse(event.data || '{}');
                // console.error('❌ Erro SSE:', errorData);
                const errorMessage = this.parseErrorMessage(errorData.error || 'Erro desconhecido');
                this.onError(errorMessage);
                // Remove cache se erro específico - REMOVED localStorage usage
                if (errorMessage.includes('exceptions must derive from BaseException')) {
                    console.log('🗑️ Cache seria limpo, mas localStorage não está disponível');
                }
                this.close('server_error');
            } catch (error) {
                console.error('❌ Erro ao processar erro:', error);
                this.onError('Erro na comunicação com o servidor');
            }
        });
        // Handler para erros de conexão
        this.eventSource.onerror = (event)=>{
            // console.error('❌ Erro na conexão SSE:', event);
            if (this.eventSource?.readyState === EventSource.CLOSED) {
                this.setState("closed");
                if (this.reconnectAttempts < SSE_CONFIG.RECONNECT_ATTEMPTS) {
                    this.attemptReconnect();
                } else {
                    this.onError('Conexão perdida - máximo de tentativas excedido');
                }
            } else {
                this.setState("error");
                this.onError('Erro na conexão SSE');
            }
        };
    }
    attemptReconnect() {
        this.reconnectAttempts++;
        const delay = SSE_CONFIG.RECONNECT_DELAY * this.reconnectAttempts;
        console.log(`🔄 Tentativa de reconexão ${this.reconnectAttempts}/${SSE_CONFIG.RECONNECT_ATTEMPTS} em ${delay}ms`);
        this.onProgress?.(`Tentando reconectar... (${this.reconnectAttempts}/${SSE_CONFIG.RECONNECT_ATTEMPTS})`);
        setTimeout(()=>{
            if (this.channelId && this.state !== "completed") {
                this.setupEventSource(this.channelId);
            }
        }, delay);
    }
    parseErrorMessage(error) {
        // Parse específico de erros do backend
        if (typeof error !== 'string') return 'Erro desconhecido';
        // Remove stack traces e informações técnicas desnecessárias
        const cleanError = error.split('\n')[0] // Primeira linha apenas
        .replace(/^Error: /, '') // Remove prefixo "Error:"
        .replace(/^\w+Exception: /, '') // Remove prefixos de exception
        .trim();
        // Mapeamento de erros comuns para mensagens amigáveis
        const errorMappings = {
            'Connection refused': 'Não foi possível conectar ao banco de dados',
            'Timeout': 'A operação demorou mais que o esperado',
            'Invalid identifier': 'Nome de tabela ou coluna inválido',
            'Permission denied': 'Permissão negada para esta operação',
            'Table doesn\'t exist': 'Tabela não encontrada',
            'Column doesn\'t exist': 'Coluna não encontrada'
        };
        for (const [key, message] of Object.entries(errorMappings)){
            if (cleanError.toLowerCase().includes(key.toLowerCase())) {
                return message;
            }
        }
        return cleanError || 'Erro na execução da query';
    }
    async executeQuery(query) {
        if (this.state === "processing") {
            throw new Error('Query já está sendo executada');
        }
        try {
            this.setState("connecting");
            this.startTimeout();
            // Cria canal no backend
            this.channelId = await this.createChannel(query);
            // Conecta ao SSE
            this.setupEventSource(this.channelId);
        } catch (error) {
            console.error('❌ Falha geral na execução:', error);
            this.setState("error");
            this.clearTimeout();
            this.onError(error.message || 'Erro ao executar query');
        }
    }
    close(reason) {
        console.log('🔌 Fechando SSE:', reason || 'manual');
        this.clearTimeout();
        this.clearHeartbeat();
        if (this.eventSource) {
            this.eventSource.close();
            this.eventSource = null;
        }
        if (this.state !== "completed" && this.state !== "error") {
            this.setState("closed");
        }
        this.channelId = null;
        this.reconnectAttempts = 0;
    }
    getState() {
        return this.state;
    }
    isActive() {
        return [
            "connecting",
            "connected",
            "processing"
        ].includes(this.state);
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/hook/useQuerySSE.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useQuerySSE",
    ()=>useQuerySSE
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$queryExecuteUse$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/hook/queryExecuteUse.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$func$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/util/func.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$localStoreUse$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/hook/localStoreUse.tsx [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
/**
 * Hook React para usar o cliente SSE de queries
 * Preparado para receber eventos do backend
 */ "use client";
;
;
;
;
const useQuerySSE = ()=>{
    _s();
    const [executingQuery, setExecutingQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [queryResults, setQueryResults] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$localStoreUse$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("consu_QueryResultType", null);
    const [totalResults, setTotalResults] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$localStoreUse$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("consu_QueryResultType_count", null);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [progress, setProgress] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [sseState, setSSEState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$queryExecuteUse$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SSEState"].IDLE);
    const [queryPayload, setQueryPayload] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const sseClientRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    // --- Handlers de eventos vindos do backend ---
    const handleStateChange = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useQuerySSE.useCallback[handleStateChange]": (state)=>{
            setSSEState(state);
            setExecutingQuery([
                __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$queryExecuteUse$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SSEState"].CONNECTING,
                __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$queryExecuteUse$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SSEState"].CONNECTED,
                __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$queryExecuteUse$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SSEState"].PROCESSING
            ].includes(state));
            if (state === __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$queryExecuteUse$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SSEState"].IDLE) {
                setProgress("");
            } else if (state === __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$queryExecuteUse$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SSEState"].COMPLETED) {
                setProgress("✅ Query finalizada com sucesso");
            } else if (state === __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$queryExecuteUse$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SSEState"].ERROR) {
                setProgress("❌ Erro durante a execução");
            }
        }
    }["useQuerySSE.useCallback[handleStateChange]"], []);
    const handleData = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useQuerySSE.useCallback[handleData]": (data)=>{
            // Backend envia "event: data"
            // console.log(data)
            setQueryResults({
                "useQuerySSE.useCallback[handleData]": (prev)=>{
                    if (!prev) return data;
                    // console.log("prev.tabela_coluna: ",prev.tabela_coluna)
                    return {
                        ...prev,
                        ...data,
                        tabela_coluna: prev.tabela_coluna
                    };
                }
            }["useQuerySSE.useCallback[handleData]"]);
            setError(null);
        }
    }["useQuerySSE.useCallback[handleData]"], []);
    const handleCount = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useQuerySSE.useCallback[handleCount]": (count)=>{
            // Backend envia "event: count"
            setTotalResults(count.count);
            setQueryResults({
                "useQuerySSE.useCallback[handleCount]": (prev)=>{
                    if (!prev) return prev;
                    return {
                        ...prev,
                        totalResults: count.count
                    };
                }
            }["useQuerySSE.useCallback[handleCount]"]);
        }
    }["useQuerySSE.useCallback[handleCount]"], []);
    const handleError = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useQuerySSE.useCallback[handleError]": (errorMessage)=>{
            // Backend envia "event: error"
            setError((0, __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$func$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["parseErrorMessage"])(errorMessage));
            setExecutingQuery(false);
            setSSEState(__TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$queryExecuteUse$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SSEState"].ERROR);
            console.error("🚨 Erro na query:", errorMessage);
        }
    }["useQuerySSE.useCallback[handleError]"], []);
    const handleProgress = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useQuerySSE.useCallback[handleProgress]": (status)=>{
            // Backend envia "event: status" e "event: info"
            if (status === "Query executada com sucesso!" && queryPayload) {
                setQueryResults({
                    "useQuerySSE.useCallback[handleProgress]": (prev)=>prev ? {
                            ...prev,
                            queryPayload
                        } : prev
                }["useQuerySSE.useCallback[handleProgress]"]);
            }
            setProgress(status);
        }
    }["useQuerySSE.useCallback[handleProgress]"], [
        setQueryResults,
        queryPayload
    ]);
    // --- Executa query via SSE ---
    const executeQuery = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useQuerySSE.useCallback[executeQuery]": async (query)=>{
            try {
                if (!query) throw new Error("Query payload é obrigatório");
                setQueryPayload(query);
                setQueryResults({
                    success: false,
                    query: "",
                    params: {},
                    duration_ms: 0,
                    columns: [],
                    preview: [],
                    totalResults: 0,
                    tabela_coluna: {},
                    QueryPayload: query
                });
                setTotalResults(null);
                setError(null);
                setProgress("Preparando execução...");
                if (sseClientRef.current) {
                    sseClientRef.current.close("new_query");
                }
                const client = new __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$queryExecuteUse$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["QuerySSEClient"](handleStateChange, handleData, handleCount, handleError, handleProgress);
                sseClientRef.current = client;
                await client.executeQuery(query);
            } catch (err) {
                setError(err.message || "Erro ao executar query");
                setExecutingQuery(false);
                setSSEState(__TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$queryExecuteUse$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SSEState"].ERROR);
            }
        }
    }["useQuerySSE.useCallback[executeQuery]"], [
        handleStateChange,
        handleData,
        handleCount,
        handleError,
        handleProgress
    ]);
    // --- Cancela execução ---
    const cancelQuery = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useQuerySSE.useCallback[cancelQuery]": ()=>{
            if (sseClientRef.current && sseClientRef.current.isActive()) {
                sseClientRef.current.close("cancelled");
                setExecutingQuery(false);
                setProgress("Query cancelada pelo usuário ⛔");
                setSSEState(__TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$queryExecuteUse$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SSEState"].IDLE);
            }
        }
    }["useQuerySSE.useCallback[cancelQuery]"], []);
    // --- Cleanup ---
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useQuerySSE.useEffect": ()=>{
            return ({
                "useQuerySSE.useEffect": ()=>{
                    if (sseClientRef.current) {
                        sseClientRef.current.close("component_unmount");
                    }
                }
            })["useQuerySSE.useEffect"];
        }
    }["useQuerySSE.useEffect"], []);
    // Estados derivados
    const isConnected = sseState === __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$queryExecuteUse$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SSEState"].CONNECTED;
    const isProcessing = sseState === __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$queryExecuteUse$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SSEState"].PROCESSING;
    const isCompleted = sseState === __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$queryExecuteUse$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SSEState"].COMPLETED;
    const isIdle = sseState === __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$queryExecuteUse$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SSEState"].IDLE;
    const hasError = sseState === __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$queryExecuteUse$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SSEState"].ERROR || error !== null;
    return {
        setQueryResults,
        executeQuery,
        cancelQuery,
        executingQuery,
        queryResults,
        totalResults,
        error,
        progress,
        sseState,
        isConnected,
        isProcessing,
        isCompleted,
        isIdle,
        hasError
    };
};
_s(useQuerySSE, "+d3SAzKrStLL2qr2FUC/SL22+LQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$localStoreUse$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$localStoreUse$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
    ];
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/hook/useFormSelectConsultas.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useFormSelectConsulta",
    ()=>useFormSelectConsulta
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$localStoreUse$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/hook/localStoreUse.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
const useFormSelectConsulta = (errorp)=>{
    _s();
    const [selectedTables, setSelectedTables] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$localStoreUse$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("consulta_selectedTables", []);
    const [aliasTables, setAliasTables] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$localStoreUse$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("consulta_aliasTables", {});
    const [columnsInfo, setColumnsInfo] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$localStoreUse$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("consulta_columnsInfo", []);
    const [selectColumns, setSelectColumns] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$localStoreUse$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("consulta_selectColumns", []);
    const [queryLimit, setQueryLimit] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$localStoreUse$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("consulta_queryLimit", "100");
    const [selectedRow, setSelectedRow] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [modalOpenEdit, setModalOpenEdit] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [loadingFields, setLoadingFields] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isEditingRow, setIsEditingRow] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(errorp);
    const removerCacheLocalStorage = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useFormSelectConsulta.useCallback[removerCacheLocalStorage]": ()=>{
            if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
            ;
             // ✅ corrigido
            localStorage.removeItem("consulta_selectedTables");
            localStorage.removeItem("consulta_columnsInfo");
            localStorage.removeItem("consulta_selectColumns");
            localStorage.removeItem("query_conditions");
            localStorage.removeItem("query_select");
            localStorage.removeItem("query_distinct");
            localStorage.removeItem("query_joins");
            // resetando estados
            setSelectColumns([]);
            setSelectedTables([]);
            setColumnsInfo([]);
            setAliasTables({});
            setQueryLimit("100");
            setSelectedRow(null);
            setModalOpenEdit(false);
            setIsEditingRow(false);
            setError(null);
        }
    }["useFormSelectConsulta.useCallback[removerCacheLocalStorage]"], [
        setAliasTables,
        setColumnsInfo,
        setQueryLimit,
        setSelectColumns,
        setSelectedTables
    ]);
    return {
        // setters
        setSelectColumns,
        setSelectedTables,
        setColumnsInfo,
        setAliasTables,
        setQueryLimit,
        setSelectedRow,
        setModalOpenEdit,
        setLoadingFields,
        setIsEditingRow,
        setError,
        // states
        selectedTables,
        aliasTables,
        columnsInfo,
        selectColumns,
        queryLimit,
        selectedRow,
        modalOpenEdit,
        loadingFields,
        isEditingRow,
        error,
        // helpers
        removerCacheLocalStorage
    };
};
_s(useFormSelectConsulta, "fklNOZyfGKkSJzjkiJH5mm2+DIw=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$localStoreUse$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$localStoreUse$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$localStoreUse$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$localStoreUse$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$localStoreUse$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
    ];
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_7f179255._.js.map