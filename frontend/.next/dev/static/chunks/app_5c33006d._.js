(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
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
"[project]/app/home/consultas/utils/funcs.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useHandleRowClick",
    ()=>useHandleRowClick
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$axioCuston$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/context/axioCuston.ts [app-client] (ecmascript)"); // Certifique-se do caminho correto
var __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$func$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/util/func.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$linhaCompletaBusca$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/util/linhaCompletaBusca.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$logger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/util/logger.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$axios$40$1$2e$13$2e$5$2f$node_modules$2f$axios$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/axios@1.13.5/node_modules/axios/index.js [app-client] (ecmascript) <locals>");
var _s = __turbopack_context__.k.signature();
;
;
;
;
;
;
const logger = (0, __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$logger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createLogger"])({
    component: "RowDetailsModal"
});
const useHandleRowClick = ({ queryResults, columnsInfo, selectedRow, isEditingRow, openRowModal, setLoadingFields, setQueryResults, setError, setSelectedRow, setIsEditingRow, t = (str)=>str })=>{
    _s();
    const [modalFetchOpen, setModalFetchOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [incompleteTablesToSelect, setIncompleteTablesToSelect] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [pendingRowToFetch, setPendingRowToFetch] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [optionModalTable, setOptionModalTable] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])();
    const [responseModal, setResponseModal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])();
    // ========================================================================
    // PARTE 2: A FUNÇÃO QUE REALMENTE VAI NO BANCO DE DADOS
    // ========================================================================
    const executeFetch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useHandleRowClick.useCallback[executeFetch]": async (row, tablesToFetch, selectedTablesArray)=>{
            const allTabelaColuna = queryResults?.tabela_coluna || {};
            try {
                setLoadingFields(true);
                let fullRow = null;
                // Lógica Rápida: 1 Tabela exata com PK
                if (tablesToFetch.length === 1 && selectedTablesArray.length === 1) {
                    const singleTableName = tablesToFetch[0];
                    const primaryKeyField = (0, __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$func$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findIdentifierField"])(singleTableName, columnsInfo);
                    let primaryKeyValue = null;
                    if (primaryKeyField) {
                        const pkIndex = row.nameColumns.findIndex({
                            "useHandleRowClick.useCallback[executeFetch].pkIndex": (col)=>{
                                if (!col) return false;
                                const expectedTable = singleTableName.includes(".") ? singleTableName.split(".").pop() : singleTableName;
                                const colParts = col.split(".");
                                const actualColumn = colParts.pop();
                                const actualTable = colParts.pop();
                                if (actualColumn === primaryKeyField.nome) {
                                    if (actualTable) return actualTable === expectedTable;
                                    return true;
                                }
                                return false;
                            }
                        }["useHandleRowClick.useCallback[executeFetch].pkIndex"]);
                        if (pkIndex !== -1) {
                            const exactColumnKey = row.nameColumns[pkIndex];
                            primaryKeyValue = row.row?.[exactColumnKey] ?? null;
                        }
                    }
                    if (primaryKeyField && primaryKeyValue !== null && primaryKeyValue !== undefined) {
                        fullRow = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$linhaCompletaBusca$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fetchRowData"])(row, singleTableName, primaryKeyField.nome, primaryKeyField.tipo, String(primaryKeyValue));
                    }
                }
                // Fallback: Usa o Index se for JOIN ou falhou PK e se o usuário escolheu pelo menos 1 tabela
                if (!fullRow && queryResults?.QueryPayload && tablesToFetch.length > 0) {
                    const colunasParaBuscar = {};
                    tablesToFetch.forEach({
                        "useHandleRowClick.useCallback[executeFetch]": (table)=>{
                            colunasParaBuscar[table] = allTabelaColuna[table] || [];
                        }
                    }["useHandleRowClick.useCallback[executeFetch]"]);
                    fullRow = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$linhaCompletaBusca$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fetchRowDataIndex"])(row.index, queryResults.QueryPayload, colunasParaBuscar, row.row || {});
                }
                if (!fullRow) {
                    openRowModal(row); // Se não achou nada novo, abre com o velho
                    return;
                }
                // Recria o array de colunas garantindo integridade
                const newNameColumns = Object.keys(fullRow).map({
                    "useHandleRowClick.useCallback[executeFetch].newNameColumns": (key)=>{
                        if (key.includes(".")) return key;
                        return selectedTablesArray.length === 1 ? `${selectedTablesArray[0]}.${key}` : key;
                    }
                }["useHandleRowClick.useCallback[executeFetch].newNameColumns"]);
                openRowModal({
                    ...row,
                    row: fullRow
                });
            } catch (err) {
                setError((0, __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$func$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["parseErrorMessage"])(err));
            } finally{
                setLoadingFields(false);
                setModalFetchOpen(false); // Garante que o modal de escolha vai fechar
                setPendingRowToFetch(null);
            }
        }
    }["useHandleRowClick.useCallback[executeFetch]"], [
        columnsInfo,
        openRowModal,
        queryResults,
        setError,
        setLoadingFields
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useHandleRowClick.useEffect": ()=>{
            // 1. Garantimos que temos um objeto seguro para ler (fallback para {})
            const selectedTablesObj = queryResults?.tabela_coluna || {};
            // 2. Extraímos as chaves do objeto (que presumo serem os nomes das tabelas)
            const incompleteTables = Object.keys(selectedTablesObj);
            // 3. Atualizamos o estado
            setIncompleteTablesToSelect(incompleteTables);
        }
    }["useHandleRowClick.useEffect"], [
        queryResults
    ]); // 👈 queryResults precisa estar aqui!
    // ========================================================================
    // PARTE 1: A AÇÃO DE CLICAR NA LINHA (Decide se abre modal ou vai direto)
    // ========================================================================
    const handleRowClick = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useHandleRowClick.useCallback[handleRowClick]": async (row)=>{
            if (!row || row.index === undefined) return;
            const selectedTablesArray = Array.isArray(row.tableName) ? row.tableName : [
                row.tableName
            ];
            if (selectedTablesArray.length === 0) return;
            const allTabelaColuna = queryResults?.tabela_coluna || {};
            const incompleteTables = [];
            // Verifica QUAIS tabelas estão incompletas na tela
            selectedTablesArray.forEach({
                "useHandleRowClick.useCallback[handleRowClick]": (tName)=>{
                    if (!tName) return;
                    const chaveEncontrada = Object.keys(allTabelaColuna).find({
                        "useHandleRowClick.useCallback[handleRowClick].chaveEncontrada": (key)=>key === tName || key.split(".").pop() === tName.split(".").pop()
                    }["useHandleRowClick.useCallback[handleRowClick].chaveEncontrada"]);
                    const colunasDaTabela = chaveEncontrada ? allTabelaColuna[chaveEncontrada] : [];
                    if (colunasDaTabela.length === 0) return;
                    let columnsFound = 0;
                    colunasDaTabela.forEach({
                        "useHandleRowClick.useCallback[handleRowClick]": (col)=>{
                            const fullKey = chaveEncontrada ? `${chaveEncontrada}.${col.nome}` : `${tName}.${col.nome}`;
                            const shortKey = col.nome;
                            if (Object.prototype.hasOwnProperty.call(row.row || {}, fullKey) || Object.prototype.hasOwnProperty.call(row.row || {}, shortKey)) {
                                columnsFound++;
                            }
                        }
                    }["useHandleRowClick.useCallback[handleRowClick]"]);
                    if (columnsFound < colunasDaTabela.length) {
                        incompleteTables.push(chaveEncontrada || tName);
                    }
                }
            }["useHandleRowClick.useCallback[handleRowClick]"]);
            // Se tudo já estiver 100% completo, abre o modal principal direto
            if (incompleteTables.length === 0) {
                return openRowModal(row);
            }
            // Lógica de Decisão
            if (selectedTablesArray.length === 1) {
                // Se for só uma tabela, vai direto pro executeFetch (não precisa perguntar)
                executeFetch(row, incompleteTables, selectedTablesArray.filter({
                    "useHandleRowClick.useCallback[handleRowClick]": (t)=>t !== undefined
                }["useHandleRowClick.useCallback[handleRowClick]"]));
            } else {
                // SÃO MÚLTIPLAS TABELAS INCOMPLETAS! Abre o modal e para a execução aqui.
                setPendingRowToFetch(row);
                // setIncompleteTablesToSelect(incompleteTables);
                setModalFetchOpen(true);
            }
        }
    }["useHandleRowClick.useCallback[handleRowClick]"], [
        executeFetch,
        openRowModal,
        queryResults
    ]);
    // ========================================================================
    // O QUE O MODAL DE ESCOLHA CHAMA AO CLICAR EM CONFIRMAR
    // ========================================================================
    const handleConfirmFetchModal = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useHandleRowClick.useCallback[handleConfirmFetchModal]": (selectedTablesToFetch, op = "line")=>{
            // Se o usuário cancelou/escolheu nada, selecionou [], a gente manda pra API com array vazio (abre direto)
            if (op === "line") {
                if (!pendingRowToFetch) return;
                const selectedTablesArray = Array.isArray(pendingRowToFetch.tableName) ? pendingRowToFetch.tableName : [
                    pendingRowToFetch.tableName
                ];
                executeFetch(pendingRowToFetch, selectedTablesToFetch, selectedTablesArray);
            }
            if (op === "oneDelet") setResponseModal(selectedTablesToFetch);
            setOptionModalTable(undefined);
            setModalFetchOpen(false);
        }
    }["useHandleRowClick.useCallback[handleConfirmFetchModal]"], [
        executeFetch,
        pendingRowToFetch
    ]);
    // ========================================================================
    // 2. AÇÃO: ATUALIZAR A LINHA (UPDATE)
    // ========================================================================
    const handleRowUpdate = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useHandleRowClick.useCallback[handleRowUpdate]": async (updatedRow, tables_primary_keys_values)=>{
            if (!updatedRow || isEditingRow || !tables_primary_keys_values) {
                console.warn("⚠️ Dados inválidos para atualização da linha");
                return;
            }
            setIsEditingRow(true);
            setError(null);
            try {
                await __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$axioCuston$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].post("/exe/update_row", {
                    updatedRow,
                    tables_primary_keys_values
                }, {
                    withCredentials: true
                });
                // Transforma o updatedRow aninhado de volta para um formato plano
                const updatedValues = Object.entries(updatedRow).reduce({
                    "useHandleRowClick.useCallback[handleRowUpdate].updatedValues": (acc, [, columns])=>{
                        Object.entries(columns).forEach({
                            "useHandleRowClick.useCallback[handleRowUpdate].updatedValues": ([col, { value }])=>{
                                acc[col] = value;
                            }
                        }["useHandleRowClick.useCallback[handleRowUpdate].updatedValues"]);
                        return acc;
                    }
                }["useHandleRowClick.useCallback[handleRowUpdate].updatedValues"], {});
                // Atualiza o estado da linha no Frontend instantaneamente
                if (selectedRow) {
                    const updatedSelectedRow = {
                        ...selectedRow,
                        row: {
                            ...selectedRow.row,
                            ...updatedValues
                        }
                    };
                    setSelectedRow(updatedSelectedRow);
                }
            } catch (error) {
                const errorMsg = (0, __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$func$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["parseErrorMessage"])(error);
                setError(errorMsg);
                console.error("❌ Erro ao atualizar linha:", errorMsg);
            } finally{
                setIsEditingRow(false);
            }
        }
    }["useHandleRowClick.useCallback[handleRowUpdate]"], [
        isEditingRow,
        selectedRow,
        setError,
        setIsEditingRow,
        setSelectedRow
    ]);
    // ========================================================================
    // 3. AÇÃO: ELIMINAR A LINHA (DELETE)
    // ========================================================================
    const handleDelete = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useHandleRowClick.useCallback[handleDelete]": async (payload)=>{
            try {
                // 1. Clona o payload da query original para não mutar o estado do React
                let filteredPayloadSelectedRow = queryResults?.QueryPayload ? {
                    ...queryResults.QueryPayload
                } : undefined;
                // 2. FILTRO MÁGICO: Limpa os aliases das tabelas que não vão ser apagadas
                if (filteredPayloadSelectedRow) {
                    // Descobre quais tabelas vamos manter (se o array estiver vazio, usa a baseTable)
                    const tablesToKeep = payload.tableForDelete.length > 0 ? payload.tableForDelete : [
                        filteredPayloadSelectedRow.baseTable
                    ].filter(Boolean);
                    // Filtra o objeto aliaisTables
                    if (filteredPayloadSelectedRow.aliaisTables) {
                        const newAliaisTables = {};
                        Object.entries(filteredPayloadSelectedRow.aliaisTables).forEach({
                            "useHandleRowClick.useCallback[handleDelete]": ([key, value])=>{
                                // Verifica se a chave (ex: "public.users.nome") começa com o nome de alguma tabela que vamos deletar
                                const belongsToTargetTable = tablesToKeep.some({
                                    "useHandleRowClick.useCallback[handleDelete].belongsToTargetTable": (table)=>key.startsWith(`${table}.`)
                                }["useHandleRowClick.useCallback[handleDelete].belongsToTargetTable"]);
                                if (belongsToTargetTable) {
                                    newAliaisTables[key] = value;
                                }
                            }
                        }["useHandleRowClick.useCallback[handleDelete]"]);
                        filteredPayloadSelectedRow.aliaisTables = newAliaisTables;
                    }
                    // Filtra o array select (se existir)
                    if (filteredPayloadSelectedRow.select && filteredPayloadSelectedRow.select.length > 0) {
                        filteredPayloadSelectedRow.select = filteredPayloadSelectedRow.select.filter({
                            "useHandleRowClick.useCallback[handleDelete]": (col)=>tablesToKeep.some({
                                    "useHandleRowClick.useCallback[handleDelete]": (table)=>col.startsWith(`${table}.`)
                                }["useHandleRowClick.useCallback[handleDelete]"])
                        }["useHandleRowClick.useCallback[handleDelete]"]);
                    }
                }
                // 3. Monta o payload final
                const finalPayload = {
                    registros: [
                        payload
                    ],
                    payloadSelectedRow: filteredPayloadSelectedRow // 👈 Agora vai limpinho!
                };
                // 4. Dispara a requisição
                await __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$axioCuston$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].delete("/delete/records", {
                    data: finalPayload,
                    withCredentials: true
                });
                // 5. Atualiza a UI
                setQueryResults({
                    "useHandleRowClick.useCallback[handleDelete]": (prev)=>{
                        if (!prev) return prev;
                        const newPreview = prev.preview.filter({
                            "useHandleRowClick.useCallback[handleDelete].newPreview": (_, i)=>i !== payload.index
                        }["useHandleRowClick.useCallback[handleDelete].newPreview"]);
                        return {
                            ...prev,
                            preview: newPreview,
                            totalResults: Math.max(0, (prev.totalResults || 0) - 1)
                        };
                    }
                }["useHandleRowClick.useCallback[handleDelete]"]);
            } catch (error) {
                console.error("❌ Erro ao eliminar registro:", error);
                let errorMessage = t("query.deleteError") || "Erro inesperado ao tentar eliminar o registro.";
                if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$axios$40$1$2e$13$2e$5$2f$node_modules$2f$axios$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["isAxiosError"])(error) && error.response?.data) {
                    errorMessage = error.response.data.detail || error.response.data.message || errorMessage;
                } else if (error instanceof Error) {
                    errorMessage = error.message;
                }
                throw new Error(errorMessage);
            }
        }
    }["useHandleRowClick.useCallback[handleDelete]"], [
        queryResults?.QueryPayload,
        setQueryResults,
        t
    ]);
    // 👆 Dica de performance: Dependemos apenas do QueryPayload em vez do objeto inteiro
    // Retorna as 3 funções prontas para uso no componente
    return {
        modalFetchOpen,
        responseModal,
        setResponseModal,
        setModalFetchOpen,
        incompleteTablesToSelect,
        setIncompleteTablesToSelect,
        pendingRowToFetch,
        optionModalTable,
        setOptionModalTable,
        handleConfirmFetchModal,
        executeFetch,
        setPendingRowToFetch,
        handleRowClick,
        handleRowUpdate,
        handleDelete
    };
}; /* 


const handleRowClick_v_antiga = useCallback(async (row: SelectedRow) => {
        if (!row || row.index === undefined) return;

        // 1. Tratamento para múltiplas tabelas (JOIN)
        const selectedTablesArray = Array.isArray(row.tableName) ? row.tableName : [row.tableName];
        if (selectedTablesArray.length > 1) return openRowModal(row);

        const tableName = selectedTablesArray[0];
        if (!tableName) return;

        // 2. Verifica se a query atual já trouxe todas as colunas. Se sim, não faz requisição.
        const isColumnComplete = queryResults?.tabela_coluna?.[tableName]?.length === row.nameColumns.length;
        if (isColumnComplete) return openRowModal(row);

        try {
            setLoadingFields(true);

            const primaryKeyField = findIdentifierField(tableName, columnsInfo);
            let primaryKeyValue: string | number | null = null;

            // 3. Tenta encontrar a PK apenas se ela existir nos metadados
            if (primaryKeyField) {
                const pkIndex = row.nameColumns.findIndex((col) => {
                    if (!col) return false;

                    const expectedTable = tableName.includes(".") ? tableName.split(".").pop() : tableName;
                    const colParts = col.split(".");
                    const actualColumn = colParts.pop();
                    const actualTable = colParts.pop();

                    if (actualColumn === primaryKeyField.nome) {
                        if (actualTable) {
                            return actualTable === expectedTable;
                        }
                        return true;
                    }
                    return false;
                });

                // 🚨 FIX: Forma segura de pegar o valor! Pega o nome exato da chave e busca no objeto
                if (pkIndex !== -1) {
                    const exactColumnKey = row.nameColumns[pkIndex];
                    primaryKeyValue = row.row?.[exactColumnKey] ?? null;
                }
            }

            let fullRow = null;

            // 4. Lógica de decisão: Se temos a PK e seu valor, usamos a rota rápida.
            if (primaryKeyField && primaryKeyValue !== null && primaryKeyValue !== undefined) {
                fullRow = await fetchRowData(
                    row,
                    tableName,
                    primaryKeyField.nome,
                    primaryKeyField.tipo,
                    String(primaryKeyValue)
                );
            }
            // 5. Fallback: Não temos PK ou ela não veio no SELECT atual? Busca pelo Index + Payload!
            else if (queryResults?.QueryPayload) {
                fullRow = await fetchRowDataIndex(row.index, queryResults.QueryPayload, queryResults?.tabela_coluna || {}, row.row || {});
            }
            // 6. Se as requisições falharem, abre o modal com o que já tem na tela
            if (!fullRow) return openRowModal(row);

            // Sucesso! Atualiza o row com todos os dados da linha.
            openRowModal({
                ...row,
                row: fullRow
            });

        } catch (err) {
            setError(parseErrorMessage(err));
        } finally {
            setLoadingFields(false);
        }
    }, [setLoadingFields, columnsInfo, openRowModal, setError, queryResults]); */ 
_s(useHandleRowClick, "IAHpftSL7n/lKlqGivbL+85XtjA=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/home/consultas/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$table$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Table$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/table.js [app-client] (ecmascript) <export default as Table>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$plus$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FilePlus2$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/file-plus-2.js [app-client] (ecmascript) <export default as FilePlus2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Shield$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/shield.js [app-client] (ecmascript) <export default as Shield>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$database$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Database$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/database.js [app-client] (ecmascript) <export default as Database>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$hash$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Hash$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/hash.js [app-client] (ecmascript) <export default as Hash>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/file-text.js [app-client] (ecmascript) <export default as FileText>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/trash-2.js [app-client] (ecmascript) <export default as Trash2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$axioCuston$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/context/axioCuston.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$improved$2d$labeled$2d$select$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/component/improved-labeled-select.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$query$2d$builder$2d$component$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/component/query-builder-component.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$InteractiveResultTable$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/component/InteractiveResultTable.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$MetadataModal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/component/MetadataModal.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$types$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/types/index.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$InfoCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/component/InfoCard.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$LabeledSelect$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/component/LabeledSelect.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$table$2d$columns$2d$display$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/component/table-columns-display.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$func$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/util/func.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$useDatabaseMetadata$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/hook/useDatabaseMetadata.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$SessionContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/context/SessionContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/context/I18nContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$Loading_and_error$2d$component$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/component/Loading_and_error-component.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$useQuerySSE$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/hook/useQuerySSE.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$ResultadosQueryComponent$2f$QueryStatusIndicator__$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/component/ResultadosQueryComponent/QueryStatusIndicator .tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$useFormSelectConsultas$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/hook/useFormSelectConsultas.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$home$2f$consultas$2f$utils$2f$funcs$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/home/consultas/utils/funcs.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$ResultadosQueryComponent$2f$SelectTablesToFetchModal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/component/ResultadosQueryComponent/SelectTablesToFetchModal.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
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
;
;
;
;
;
;
;
;
;
const ConsultaPage = ()=>{
    _s();
    const { user } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$SessionContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSession"])();
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useI18n"])();
    const { metadata, loading: loadingMetadata, error: errorFetch } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$useDatabaseMetadata$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useDatabaseMetadata"])();
    const { executeQuery, cancelQuery, executingQuery, queryResults, setQueryResults, error: errorQuery, progress, sseState, hasError } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$useQuerySSE$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuerySSE"])();
    const { selectedTables, aliasTables, columnsInfo, selectColumns, queryLimit, selectedRow, modalOpenEdit, loadingFields, isEditingRow, error, setSelectedTables, setAliasTables, setColumnsInfo, setSelectColumns, setQueryLimit, setSelectedRow, setModalOpenEdit, setLoadingFields, setIsEditingRow, setError, removerCacheLocalStorage } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$useFormSelectConsultas$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useFormSelectConsulta"])(errorFetch || errorQuery);
    const [mounted, setMounted] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ConsultaPage.useEffect": ()=>{
            setMounted(true);
            if (errorFetch) {
                setError(errorFetch);
            } else if (errorQuery) {
                setError(errorQuery);
            } else setError(null);
        }
    }["ConsultaPage.useEffect"], [
        errorFetch,
        errorQuery,
        setError,
        hasError
    ]);
    const handleSelectTables = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ConsultaPage.useCallback[handleSelectTables]": async (newTable)=>{
            const normalized = newTable.trim().toLowerCase();
            if (normalized.length === 0) {
                setSelectColumns([]);
                setSelectedTables([]);
                setColumnsInfo([]);
                setAliasTables({});
                return;
            }
            setError(null);
            try {
                if (!selectedTables.includes(newTable)) {
                    setSelectedTables({
                        "ConsultaPage.useCallback[handleSelectTables]": (prev)=>[
                                ...prev,
                                newTable
                            ]
                    }["ConsultaPage.useCallback[handleSelectTables]"]);
                    const rs = await __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$axioCuston$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get(`/consu/metadata_fieds/${encodeURIComponent(newTable)}`, {
                        withCredentials: true,
                        timeout: 45000
                    });
                    setColumnsInfo({
                        "ConsultaPage.useCallback[handleSelectTables]": (prev)=>[
                                ...prev,
                                rs.data
                            ]
                    }["ConsultaPage.useCallback[handleSelectTables]"]);
                } else {
                    const remainingTables = selectedTables.filter({
                        "ConsultaPage.useCallback[handleSelectTables].remainingTables": (t)=>t.toLowerCase() !== normalized
                    }["ConsultaPage.useCallback[handleSelectTables].remainingTables"]);
                    setSelectedTables(remainingTables);
                    const filteredColumns = columnsInfo.filter({
                        "ConsultaPage.useCallback[handleSelectTables].filteredColumns": (ci)=>remainingTables.some({
                                "ConsultaPage.useCallback[handleSelectTables].filteredColumns": (t)=>t.toLowerCase() === ci.table_name.toLowerCase()
                            }["ConsultaPage.useCallback[handleSelectTables].filteredColumns"])
                    }["ConsultaPage.useCallback[handleSelectTables].filteredColumns"]);
                    setColumnsInfo(filteredColumns);
                    setSelectColumns({
                        "ConsultaPage.useCallback[handleSelectTables]": (prev)=>prev.filter({
                                "ConsultaPage.useCallback[handleSelectTables]": (s)=>{
                                    const [table] = s.split(".");
                                    return remainingTables.some({
                                        "ConsultaPage.useCallback[handleSelectTables]": (t)=>t.toLowerCase() === table.toLowerCase()
                                    }["ConsultaPage.useCallback[handleSelectTables]"]);
                                }
                            }["ConsultaPage.useCallback[handleSelectTables]"])
                    }["ConsultaPage.useCallback[handleSelectTables]"]);
                }
            } catch (err) {
                const errorMsg = (0, __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$func$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["parseErrorMessage"])(err);
                setError(errorMsg);
                console.error("❌ Erro ao buscar metadados da tabela:", errorMsg);
            }
        }
    }["ConsultaPage.useCallback[handleSelectTables]"], [
        columnsInfo,
        setAliasTables,
        setColumnsInfo,
        setError,
        setSelectColumns,
        setSelectedTables,
        selectedTables
    ]);
    const openRowModal = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ConsultaPage.useCallback[openRowModal]": (row)=>{
            setSelectedRow(row);
            setModalOpenEdit(true);
        }
    }["ConsultaPage.useCallback[openRowModal]"], [
        setSelectedRow,
        setModalOpenEdit
    ]);
    const { handleDelete, handleRowClick, handleRowUpdate, incompleteTablesToSelect, modalFetchOpen, setModalFetchOpen, setResponseModal, handleConfirmFetchModal, responseModal, optionModalTable, setOptionModalTable } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$home$2f$consultas$2f$utils$2f$funcs$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useHandleRowClick"])({
        queryResults,
        columnsInfo,
        selectedRow,
        isEditingRow,
        openRowModal,
        setLoadingFields,
        setQueryResults,
        setError,
        setSelectedRow,
        setIsEditingRow,
        t
    });
    // ----------------- Render -----------------
    if (loadingMetadata || !mounted) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$Loading_and_error$2d$component$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LoadingScreen"], {
            message: t("query.loadingMetadata") || "Carregando metadados do banco de dados..."
        }, void 0, false, {
            fileName: "[project]/app/home/consultas/page.tsx",
            lineNumber: 152,
            columnNumber: 12
        }, ("TURBOPACK compile-time value", void 0));
    }
    if (error && !metadata) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$Loading_and_error$2d$component$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ErrorScreen"], {
            message: error || errorFetch || t("common.unknownError") || "Erro desconhecido"
        }, void 0, false, {
            fileName: "[project]/app/home/consultas/page.tsx",
            lineNumber: 156,
            columnNumber: 12
        }, ("TURBOPACK compile-time value", void 0));
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative bg-gray-50 min-h-screen",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "bg-white border-b border-gray-200 shadow-sm",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col gap-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-start justify-between gap-4",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "min-w-0 flex-1",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                            className: "text-2xl font-bold text-gray-900 tracking-tight",
                                            children: t("query.title") || "Consulta de Dados"
                                        }, void 0, false, {
                                            fileName: "[project]/app/home/consultas/page.tsx",
                                            lineNumber: 169,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-2 mt-1.5",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm text-gray-600 truncate",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "font-medium text-gray-800",
                                                        children: metadata?.connection_name
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/home/consultas/page.tsx",
                                                        lineNumber: 174,
                                                        columnNumber: 21
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    user?.info_extra?.name_db && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "mx-2 text-gray-300",
                                                                children: "•"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/home/consultas/page.tsx",
                                                                lineNumber: 179,
                                                                columnNumber: 25
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: user.info_extra.name_db
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/home/consultas/page.tsx",
                                                                lineNumber: 180,
                                                                columnNumber: 25
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/home/consultas/page.tsx",
                                                lineNumber: 173,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0))
                                        }, void 0, false, {
                                            fileName: "[project]/app/home/consultas/page.tsx",
                                            lineNumber: 172,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/home/consultas/page.tsx",
                                    lineNumber: 168,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/app/home/consultas/page.tsx",
                                lineNumber: 167,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$InfoCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["InfoCard"], {
                                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$table$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Table$3e$__["Table"], {
                                            className: "w-4 h-4"
                                        }, void 0, false, {
                                            fileName: "[project]/app/home/consultas/page.tsx",
                                            lineNumber: 190,
                                            columnNumber: 31
                                        }, void 0),
                                        label: t("stats.tables") || "Tabelas",
                                        count: metadata?.table_count,
                                        color: "blue"
                                    }, void 0, false, {
                                        fileName: "[project]/app/home/consultas/page.tsx",
                                        lineNumber: 190,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$InfoCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["InfoCard"], {
                                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$database$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Database$3e$__["Database"], {
                                            className: "w-4 h-4"
                                        }, void 0, false, {
                                            fileName: "[project]/app/home/consultas/page.tsx",
                                            lineNumber: 191,
                                            columnNumber: 31
                                        }, void 0),
                                        label: t("stats.views") || "Views",
                                        count: metadata?.view_count,
                                        color: "green"
                                    }, void 0, false, {
                                        fileName: "[project]/app/home/consultas/page.tsx",
                                        lineNumber: 191,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$InfoCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["InfoCard"], {
                                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$plus$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FilePlus2$3e$__["FilePlus2"], {
                                            className: "w-4 h-4"
                                        }, void 0, false, {
                                            fileName: "[project]/app/home/consultas/page.tsx",
                                            lineNumber: 192,
                                            columnNumber: 31
                                        }, void 0),
                                        label: t("stats.procedures") || "Procedures",
                                        count: metadata?.procedure_count,
                                        color: "purple"
                                    }, void 0, false, {
                                        fileName: "[project]/app/home/consultas/page.tsx",
                                        lineNumber: 192,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$InfoCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["InfoCard"], {
                                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                                            className: "w-4 h-4"
                                        }, void 0, false, {
                                            fileName: "[project]/app/home/consultas/page.tsx",
                                            lineNumber: 193,
                                            columnNumber: 31
                                        }, void 0),
                                        label: t("stats.functions") || "Functions",
                                        count: metadata?.function_count,
                                        color: "orange"
                                    }, void 0, false, {
                                        fileName: "[project]/app/home/consultas/page.tsx",
                                        lineNumber: 193,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$InfoCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["InfoCard"], {
                                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Shield$3e$__["Shield"], {
                                            className: "w-4 h-4"
                                        }, void 0, false, {
                                            fileName: "[project]/app/home/consultas/page.tsx",
                                            lineNumber: 194,
                                            columnNumber: 31
                                        }, void 0),
                                        label: t("stats.triggers") || "Triggers",
                                        count: metadata?.trigger_count,
                                        color: "red"
                                    }, void 0, false, {
                                        fileName: "[project]/app/home/consultas/page.tsx",
                                        lineNumber: 194,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$InfoCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["InfoCard"], {
                                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$hash$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Hash$3e$__["Hash"], {
                                            className: "w-4 h-4"
                                        }, void 0, false, {
                                            fileName: "[project]/app/home/consultas/page.tsx",
                                            lineNumber: 195,
                                            columnNumber: 31
                                        }, void 0),
                                        label: t("stats.indexes") || "Indexes",
                                        count: metadata?.index_count,
                                        color: "gray"
                                    }, void 0, false, {
                                        fileName: "[project]/app/home/consultas/page.tsx",
                                        lineNumber: 195,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/home/consultas/page.tsx",
                                lineNumber: 189,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/home/consultas/page.tsx",
                        lineNumber: 165,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                }, void 0, false, {
                    fileName: "[project]/app/home/consultas/page.tsx",
                    lineNumber: 164,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/app/home/consultas/page.tsx",
                lineNumber: 163,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 space-y-6",
                children: [
                    (error || hasError) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-red-50 border border-red-200 rounded-xl p-4 shadow-sm",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-2 text-red-700",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-sm font-bold",
                                    children: [
                                        t("common.error") || "Erro",
                                        ":"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/home/consultas/page.tsx",
                                    lineNumber: 208,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-sm font-medium",
                                    children: error || errorQuery || t("common.unknownError") || "Erro desconhecido"
                                }, void 0, false, {
                                    fileName: "[project]/app/home/consultas/page.tsx",
                                    lineNumber: 209,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/home/consultas/page.tsx",
                            lineNumber: 207,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/app/home/consultas/page.tsx",
                        lineNumber: 206,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-white rounded-xl shadow-sm border border-gray-200 p-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex justify-between items-center mb-6",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "text-lg font-bold text-gray-900",
                                        children: t("query.selectTables") || "Selecionar Tabelas"
                                    }, void 0, false, {
                                        fileName: "[project]/app/home/consultas/page.tsx",
                                        lineNumber: 217,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    selectedTables.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: removerCacheLocalStorage,
                                        className: "text-sm font-semibold text-gray-500 hover:text-red-600 flex items-center gap-1.5 transition-colors",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__["Trash2"], {
                                                size: 16
                                            }, void 0, false, {
                                                fileName: "[project]/app/home/consultas/page.tsx",
                                                lineNumber: 225,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            t("actions.clearSelection") || "Limpar Seleção"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/home/consultas/page.tsx",
                                        lineNumber: 221,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/home/consultas/page.tsx",
                                lineNumber: 216,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-1 md:grid-cols-2 gap-6",
                                children: [
                                    metadata && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$LabeledSelect$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LabeledSelect"], {
                                        label: t("common.tables") || "Tabelas",
                                        value: selectedTables,
                                        onChange: handleSelectTables,
                                        options: metadata.table_names.map((t)=>({
                                                value: t.name,
                                                label: `${t.name} (${t.rowcount} registros)`
                                            })) || [],
                                        maxSelections: 16
                                    }, void 0, false, {
                                        fileName: "[project]/app/home/consultas/page.tsx",
                                        lineNumber: 233,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$improved$2d$labeled$2d$select$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LabeledSelect2"], {
                                        label: t("query.recordLimit") || "Limite de Registros",
                                        value: queryLimit,
                                        onChange: setQueryLimit,
                                        options: [
                                            "1",
                                            "10",
                                            "50",
                                            "100",
                                            "500",
                                            "1000",
                                            "5000"
                                        ].map((v)=>({
                                                value: v,
                                                label: `${v} ${t("common.records") || "registros"}`
                                            }))
                                    }, void 0, false, {
                                        fileName: "[project]/app/home/consultas/page.tsx",
                                        lineNumber: 245,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/home/consultas/page.tsx",
                                lineNumber: 231,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            selectedTables.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-5 p-3 bg-gray-50 rounded-lg border border-gray-100 text-sm text-gray-700",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-bold",
                                        children: [
                                            t("query.selectedTables") || "Tabelas selecionadas",
                                            ":"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/home/consultas/page.tsx",
                                        lineNumber: 258,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    " ",
                                    selectedTables.join(", ")
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/home/consultas/page.tsx",
                                lineNumber: 257,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/home/consultas/page.tsx",
                        lineNumber: 215,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    selectedTables.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$table$2d$columns$2d$display$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        names_caches_value: __TURBOPACK__imported__module__$5b$project$5d2f$types$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defaultNameCachesValue"],
                        tableNames: selectedTables.join(", "),
                        columns: columnsInfo,
                        setColumns: setColumnsInfo,
                        isLoading: loadingFields,
                        setIsLoading: setLoadingFields,
                        error: error,
                        theme: "light",
                        tabelaExistenteNaDB: metadata?.table_names.map((t)=>t.name) || [],
                        showSearch: true,
                        showFilter: true,
                        showSort: true,
                        showExport: true,
                        itemsPerPage: 8,
                        select: selectColumns,
                        setSelect: setSelectColumns
                    }, void 0, false, {
                        fileName: "[project]/app/home/consultas/page.tsx",
                        lineNumber: 265,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    selectedTables.length > 0 && columnsInfo.length > 0 && columnsInfo?.[0].colunas.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$query$2d$builder$2d$component$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        columns: columnsInfo,
                        table_list: selectedTables,
                        setTable_list: setSelectedTables,
                        onExecuteQuery: (query)=>{
                            console.log(query);
                            query.limit = parseInt(queryLimit, 10);
                            return executeQuery(query).then(()=>{
                                const tabelaCountColuna = {};
                                query.table_list?.forEach((t)=>{
                                    tabelaCountColuna[t] = columnsInfo.find((inf)=>inf.schema_name + "." + inf.table_name === t)?.colunas || [];
                                });
                                setQueryResults((prev)=>{
                                    if (!prev) {
                                        return {
                                            success: false,
                                            query: "",
                                            params: {},
                                            totalResults: null,
                                            duration_ms: 0,
                                            columns: [],
                                            preview: [],
                                            tabela_coluna: tabelaCountColuna
                                        };
                                    }
                                    return {
                                        ...prev,
                                        tabela_coluna: tabelaCountColuna
                                    };
                                });
                            });
                        },
                        removerCacheLocalStorage: removerCacheLocalStorage,
                        title: `${t("query.titleConsulta") || "Consulta"}: ${selectedTables.join(", ")}`,
                        isExecuting: executingQuery,
                        maxConditions: 25,
                        showLogicalOperators: true,
                        setSelect: setSelectColumns,
                        select: selectColumns,
                        setAliasTables: setAliasTables,
                        aliasTables: aliasTables
                    }, void 0, false, {
                        fileName: "[project]/app/home/consultas/page.tsx",
                        lineNumber: 287,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$ResultadosQueryComponent$2f$QueryStatusIndicator__$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        sseState: sseState,
                        progress: progress,
                        onCancel: cancelQuery,
                        executingQuery: executingQuery
                    }, void 0, false, {
                        fileName: "[project]/app/home/consultas/page.tsx",
                        lineNumber: 331,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    queryResults && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$InteractiveResultTable$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        queryResults: queryResults,
                        setQueryResults: setQueryResults,
                        columnsInfo: columnsInfo,
                        setSelectedRow: handleRowClick,
                        selectedRow: selectedRow,
                        setModalFetchOpen: setModalFetchOpen,
                        modalFetchOpen: modalFetchOpen,
                        responseModal: responseModal,
                        setResponseModal: setResponseModal,
                        optionModalTable: optionModalTable,
                        setOptionModalTable: setOptionModalTable
                    }, void 0, false, {
                        fileName: "[project]/app/home/consultas/page.tsx",
                        lineNumber: 340,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    modalOpenEdit && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$MetadataModal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        isOpen: modalOpenEdit,
                        onClose: ()=>setModalOpenEdit(false),
                        row: selectedRow,
                        informacaosOftables: queryResults?.tabela_coluna,
                        onSave: handleRowUpdate,
                        onDelete: handleDelete,
                        setModalFetchOpen: setModalFetchOpen,
                        modalFetchOpen: modalFetchOpen,
                        responseModal: responseModal,
                        setResponseModal: setResponseModal,
                        optionModalTable: optionModalTable,
                        setOptionModalTable: setOptionModalTable
                    }, void 0, false, {
                        fileName: "[project]/app/home/consultas/page.tsx",
                        lineNumber: 356,
                        columnNumber: 27
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$ResultadosQueryComponent$2f$SelectTablesToFetchModal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        isOpen: modalFetchOpen,
                        tables: incompleteTablesToSelect,
                        isLoading: loadingFields,
                        onClose: ()=>setModalFetchOpen(false),
                        onConfirm: (confirm)=>{
                            handleConfirmFetchModal(confirm, optionModalTable);
                        },
                        variant: "primary",
                        title: "Dados Incompletos",
                        message: "Quais tabelas você deseja buscar os dados completos?",
                        confirmText: "Buscar Selecionadas",
                        cancelText: "Ignorar e Abrir"
                    }, void 0, false, {
                        fileName: "[project]/app/home/consultas/page.tsx",
                        lineNumber: 372,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/app/home/consultas/page.tsx",
                lineNumber: 202,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/app/home/consultas/page.tsx",
        lineNumber: 160,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(ConsultaPage, "SRX0rdyEsA08pyp4SkxBmbzR7NM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$SessionContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSession"],
        __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useI18n"],
        __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$useDatabaseMetadata$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useDatabaseMetadata"],
        __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$useQuerySSE$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuerySSE"],
        __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$useFormSelectConsultas$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useFormSelectConsulta"],
        __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$home$2f$consultas$2f$utils$2f$funcs$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useHandleRowClick"]
    ];
});
_c = ConsultaPage;
const __TURBOPACK__default__export__ = ConsultaPage;
var _c;
__turbopack_context__.k.register(_c, "ConsultaPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=app_5c33006d._.js.map