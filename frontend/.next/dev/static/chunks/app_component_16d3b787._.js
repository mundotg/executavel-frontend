(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/app/component/improved-labeled-select.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LabeledSelect2",
    ()=>LabeledSelect2
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
const LabeledSelect2 = ({ label, value, onChange, options, placeholder = '-- Selecione uma opção --', allowCustomNumber = true, maxCustomNumber = 5000 })=>{
    _s();
    const [isCustomInput, setIsCustomInput] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [customValue, setCustomValue] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const handleSelectChange = (e)=>{
        const selectedValue = e.target.value;
        if (selectedValue === 'custom') {
            setIsCustomInput(true);
            setCustomValue(value && !isNaN(Number(value)) ? value : '');
        } else {
            setIsCustomInput(false);
            onChange(selectedValue);
        }
    };
    const handleCustomInputChange = (e)=>{
        const inputValue = e.target.value;
        // Permite apenas números e backspace
        if (inputValue === '' || /^\d+$/.test(inputValue)) {
            setCustomValue(inputValue);
            // Valida se o número é menor que o máximo permitido
            const numericValue = parseInt(inputValue, 10);
            if (inputValue === '' || numericValue <= maxCustomNumber) {
                onChange(inputValue);
            }
        }
    };
    const handleCustomInputBlur = ()=>{
        if (customValue === '') {
            setIsCustomInput(false);
            onChange('');
        }
    };
    const handleKeyDown = (e)=>{
        if (e.key === 'Escape') {
            setIsCustomInput(false);
            setCustomValue('');
            onChange('');
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                className: "block text-sm font-medium text-gray-700 mb-2",
                children: label
            }, void 0, false, {
                fileName: "[project]/app/component/improved-labeled-select.tsx",
                lineNumber: 74,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            isCustomInput ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        type: "text",
                        value: customValue,
                        onChange: handleCustomInputChange,
                        onBlur: handleCustomInputBlur,
                        onKeyDown: handleKeyDown,
                        placeholder: `Digite um número ≤ ${maxCustomNumber}`,
                        className: "w-full p-3 border border-blue-500 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                        autoFocus: true
                    }, void 0, false, {
                        fileName: "[project]/app/component/improved-labeled-select.tsx",
                        lineNumber: 80,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute right-3 top-1/2 transform -translate-y-1/2 text-sm text-gray-500",
                        children: [
                            "≤ ",
                            maxCustomNumber
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/component/improved-labeled-select.tsx",
                        lineNumber: 90,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/app/component/improved-labeled-select.tsx",
                lineNumber: 79,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                value: value && !options.some((opt)=>opt.value === value) ? 'custom' : value,
                onChange: handleSelectChange,
                className: "w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                        value: "",
                        children: placeholder
                    }, void 0, false, {
                        fileName: "[project]/app/component/improved-labeled-select.tsx",
                        lineNumber: 100,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    options.map((option)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                            value: option.value,
                            children: option.label
                        }, option.value, false, {
                            fileName: "[project]/app/component/improved-labeled-select.tsx",
                            lineNumber: 102,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))),
                    allowCustomNumber && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                        value: "custom",
                        children: "✏️ Digitar número personalizado..."
                    }, void 0, false, {
                        fileName: "[project]/app/component/improved-labeled-select.tsx",
                        lineNumber: 107,
                        columnNumber: 13
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/app/component/improved-labeled-select.tsx",
                lineNumber: 95,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0)),
            customValue && parseInt(customValue, 10) > maxCustomNumber && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-red-500 text-sm mt-1",
                children: [
                    "O número deve ser menor ou igual a ",
                    maxCustomNumber
                ]
            }, void 0, true, {
                fileName: "[project]/app/component/improved-labeled-select.tsx",
                lineNumber: 116,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/app/component/improved-labeled-select.tsx",
        lineNumber: 73,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(LabeledSelect2, "bOiHe6eEuFacTloC2LOvIJEa8k8=");
_c = LabeledSelect2;
var _c;
__turbopack_context__.k.register(_c, "LabeledSelect2");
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
"[project]/app/component/DynamicInputByType.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>DynamicInputByType
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$date$2d$input$2d$component$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/component/date-input-component.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$services$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/services/index.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/context/I18nContext.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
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
function DynamicInputByType({ type, value, onChange, placeholder, disabled, enum_values }) {
    _s();
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useI18n"])();
    const input = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "DynamicInputByType.useMemo[input]": ()=>{
            const lowerType = type.toLowerCase();
            if (enum_values && enum_values.length > 0) return "select";
            if (/boolean|tinyint\(1\)|bit|bool/.test(lowerType)) return "checkbox";
            if (/int/.test(lowerType) && !/float|decimal/.test(lowerType)) return "number";
            if (/float|double|decimal|numeric/.test(lowerType)) return "number";
            if (/date|timestamp|datetime/.test(lowerType)) return "date";
            if (/char|text|string/.test(lowerType)) return "text";
            return "text";
        }
    }["DynamicInputByType.useMemo[input]"], [
        type,
        enum_values
    ]);
    const formatDecimal = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DynamicInputByType.useCallback[formatDecimal]": (val)=>{
            const cleaned = val.replace(/[^\d.,]/g, '').replace(',', '.');
            const num = parseFloat(cleaned);
            return isNaN(num) ? '' : cleaned; // mantém casas decimais do user
        }
    }["DynamicInputByType.useCallback[formatDecimal]"], []);
    // Classe padrão para inputs do projeto
    const baseInputClasses = "w-full px-3 py-2 bg-gray-50 border border-gray-200 text-sm font-medium text-gray-900 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-colors disabled:opacity-60 disabled:cursor-not-allowed";
    switch(input){
        case "checkbox":
            {
                const isNumber = typeof value === 'number';
                // Normaliza para boolean
                const normalizedValue = isNumber ? value === 1 : String(value).toLowerCase() === 'true';
                const handleChange = (e)=>{
                    const selected = e.target.value === 'true';
                    if (isNumber) {
                        onChange(selected ? '1' : '0'); // mantém 0/1
                    } else {
                        onChange(String(selected)); // mantém "true"/"false"
                    }
                };
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                    disabled: disabled,
                    value: normalizedValue ? 'true' : 'false',
                    onChange: handleChange,
                    className: `${baseInputClasses} cursor-pointer appearance-none`,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                            value: "true",
                            children: t("common.yes") || "Sim"
                        }, void 0, false, {
                            fileName: "[project]/app/component/DynamicInputByType.tsx",
                            lineNumber: 75,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                            value: "false",
                            children: t("common.no") || "Não"
                        }, void 0, false, {
                            fileName: "[project]/app/component/DynamicInputByType.tsx",
                            lineNumber: 76,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/component/DynamicInputByType.tsx",
                    lineNumber: 69,
                    columnNumber: 9
                }, this);
            }
        case "date":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$date$2d$input$2d$component$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                label: "",
                name: "",
                dbType: (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$services$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mapColumnTypeToDbType"])(type),
                value: String(value),
                onChange: (e)=>onChange(e.target.value),
                disabled: disabled,
                displayFormat: "YYYY-MM-DD"
            }, void 0, false, {
                fileName: "[project]/app/component/DynamicInputByType.tsx",
                lineNumber: 83,
                columnNumber: 9
            }, this);
        case "select":
            {
                const stringValue = String(value);
                const hasValue = stringValue && stringValue !== '';
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                    disabled: disabled,
                    value: hasValue ? stringValue : '',
                    onChange: (e)=>onChange(e.target.value),
                    className: `${baseInputClasses} cursor-pointer appearance-none`,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                            value: "",
                            disabled: hasValue ? true : undefined,
                            className: "text-gray-400",
                            children: placeholder || t("common.selectOption") || 'Selecione uma opção'
                        }, void 0, false, {
                            fileName: "[project]/app/component/DynamicInputByType.tsx",
                            lineNumber: 106,
                            columnNumber: 11
                        }, this),
                        enum_values?.map((enumValue, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                value: enumValue,
                                children: enumValue
                            }, `${index}-${enumValue}`, false, {
                                fileName: "[project]/app/component/DynamicInputByType.tsx",
                                lineNumber: 111,
                                columnNumber: 13
                            }, this))
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/component/DynamicInputByType.tsx",
                    lineNumber: 99,
                    columnNumber: 9
                }, this);
            }
        case "number":
            if (/float|decimal|double|numeric/.test(type)) {
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                    disabled: disabled,
                    type: "text",
                    value: String(value),
                    onChange: (e)=>onChange(formatDecimal(e.target.value)),
                    placeholder: "0.00",
                    className: baseInputClasses
                }, void 0, false, {
                    fileName: "[project]/app/component/DynamicInputByType.tsx",
                    lineNumber: 122,
                    columnNumber: 11
                }, this);
            }
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                disabled: disabled,
                type: "number",
                value: String(value),
                onChange: (e)=>onChange(e.target.value),
                className: baseInputClasses
            }, void 0, false, {
                fileName: "[project]/app/component/DynamicInputByType.tsx",
                lineNumber: 134,
                columnNumber: 9
            }, this);
        case "text":
        default:
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                disabled: disabled,
                type: "text",
                value: String(value),
                onChange: (e)=>onChange(e.target.value),
                placeholder: placeholder || t("common.typeValue") || 'Digite um valor',
                className: baseInputClasses,
                maxLength: type.includes('char') ? 255 : undefined
            }, void 0, false, {
                fileName: "[project]/app/component/DynamicInputByType.tsx",
                lineNumber: 146,
                columnNumber: 9
            }, this);
    }
}
_s(DynamicInputByType, "b/dstU610u5EOWTBtYDzl1totTA=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useI18n"]
    ];
});
_c = DynamicInputByType;
var _c;
__turbopack_context__.k.register(_c, "DynamicInputByType");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/component/InInput.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/plus.js [app-client] (ecmascript) <export default as Plus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/chevron-down.js [app-client] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUp$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/chevron-up.js [app-client] (ecmascript) <export default as ChevronUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$DynamicInputByType$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/component/DynamicInputByType.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/context/I18nContext.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
const OperationINAndNOTINInput = ({ type, value, onChange, placeholder })=>{
    _s();
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useI18n"])();
    const [inputs, setInputs] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(value.length ? value : [
        ""
    ]);
    const [isCollapsed, setIsCollapsed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const handleChange = (val, index)=>{
        const newValues = [
            ...inputs
        ];
        newValues[index] = val;
        setInputs(newValues);
        onChange(newValues.filter((v)=>v !== ""));
    };
    const addInput = ()=>{
        setInputs([
            ...inputs,
            ""
        ]);
    };
    const removeInput = (index)=>{
        const newValues = inputs.filter((_, i)=>i !== index);
        setInputs(newValues);
        onChange(newValues.filter((v)=>v !== ""));
    };
    const filledInputsCount = inputs.filter((val)=>val !== "").length;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-full",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between mb-2 px-1",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-[11px] font-bold uppercase tracking-wider text-gray-500",
                        children: [
                            filledInputsCount,
                            " ",
                            filledInputsCount !== 1 ? t("common.valuesPlural") || "valores" : t("common.valueSingle") || "valor"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/component/InInput.tsx",
                        lineNumber: 48,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    inputs.length > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-gray-400 hover:text-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500/50 rounded-md px-1.5 py-0.5",
                        onClick: ()=>setIsCollapsed(!isCollapsed),
                        children: [
                            isCollapsed ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                size: 14,
                                strokeWidth: 2.5
                            }, void 0, false, {
                                fileName: "[project]/app/component/InInput.tsx",
                                lineNumber: 58,
                                columnNumber: 28
                            }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUp$3e$__["ChevronUp"], {
                                size: 14,
                                strokeWidth: 2.5
                            }, void 0, false, {
                                fileName: "[project]/app/component/InInput.tsx",
                                lineNumber: 58,
                                columnNumber: 74
                            }, ("TURBOPACK compile-time value", void 0)),
                            isCollapsed ? t("actions.expand") || "Expandir" : t("actions.collapse") || "Ocultar"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/component/InInput.tsx",
                        lineNumber: 53,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/app/component/InInput.tsx",
                lineNumber: 47,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            !isCollapsed && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-3",
                children: [
                    inputs.map((val, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-2 w-full group",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex-1 min-w-0",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$DynamicInputByType$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        type: type,
                                        value: val,
                                        onChange: (newVal)=>handleChange(newVal, i),
                                        placeholder: placeholder
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/InInput.tsx",
                                        lineNumber: 70,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/app/component/InInput.tsx",
                                    lineNumber: 69,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                inputs.length > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    className: "flex-shrink-0 p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-red-500/50",
                                    onClick: ()=>removeInput(i),
                                    title: t("actions.removeValue") || "Remover valor",
                                    "aria-label": t("actions.removeValue") || "Remover valor",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                        size: 16
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/InInput.tsx",
                                        lineNumber: 85,
                                        columnNumber: 19
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/app/component/InInput.tsx",
                                    lineNumber: 78,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, i, true, {
                            fileName: "[project]/app/component/InInput.tsx",
                            lineNumber: 68,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg bg-white border border-gray-200 text-blue-600 hover:bg-blue-50 hover:border-blue-200 transition-all focus:outline-none focus:ring-2 focus:ring-blue-500/50 shadow-sm",
                        onClick: addInput,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                                size: 14,
                                strokeWidth: 2.5
                            }, void 0, false, {
                                fileName: "[project]/app/component/InInput.tsx",
                                lineNumber: 96,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            t("actions.addValue") || "Adicionar valor"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/component/InInput.tsx",
                        lineNumber: 91,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/app/component/InInput.tsx",
                lineNumber: 66,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0)),
            isCollapsed && filledInputsCount > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-xs text-gray-700 bg-white p-3 rounded-xl border border-gray-200 shadow-sm font-medium",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "font-bold text-gray-900 mr-1",
                        children: [
                            t("common.values") || "Valores",
                            ":"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/component/InInput.tsx",
                        lineNumber: 105,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-gray-600 leading-relaxed",
                        children: [
                            inputs.filter((val)=>val !== "").slice(0, 3).map((val)=>`"${val}"`).join(", "),
                            filledInputsCount > 3 && ` ... ${t("common.andMore") || "e mais"} ${filledInputsCount - 3}`
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/component/InInput.tsx",
                        lineNumber: 106,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/app/component/InInput.tsx",
                lineNumber: 104,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/app/component/InInput.tsx",
        lineNumber: 45,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(OperationINAndNOTINInput, "wskn40rSB/cq389FyYbNr39xOLA=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useI18n"]
    ];
});
_c = OperationINAndNOTINInput;
const __TURBOPACK__default__export__ = OperationINAndNOTINInput;
var _c;
__turbopack_context__.k.register(_c, "OperationINAndNOTINInput");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/component/FiltroCondicaoItem.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$services$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/services/index.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$DynamicInputByType$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/component/DynamicInputByType.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$InInput$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/component/InInput.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$BuildQueryComponent$2f$JoinSelect$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/component/BuildQueryComponent/JoinSelect.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/context/I18nContext.tsx [app-client] (ecmascript)"); // 🔹 Importado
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
function FiltroCondicaoItem({ index, condition, columns, showLogicalOperator = true, updateCondition, removeCondition }) {
    _s();
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useI18n"])(); // 🔹 Instanciado
    const selectedTable = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "FiltroCondicaoItem.useMemo[selectedTable]": ()=>columns.find({
                "FiltroCondicaoItem.useMemo[selectedTable]": (c)=>c.table_name === condition.table_name_fil
            }["FiltroCondicaoItem.useMemo[selectedTable]"])
    }["FiltroCondicaoItem.useMemo[selectedTable]"], [
        columns,
        condition.table_name_fil
    ]);
    const colunaDetalhe = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "FiltroCondicaoItem.useMemo[colunaDetalhe]": ()=>selectedTable?.colunas.find({
                "FiltroCondicaoItem.useMemo[colunaDetalhe]": (c)=>c.nome === condition.column
            }["FiltroCondicaoItem.useMemo[colunaDetalhe]"])
    }["FiltroCondicaoItem.useMemo[colunaDetalhe]"], [
        selectedTable,
        condition.column
    ]);
    const value = condition.value ?? "";
    /** Retorna o placeholder conforme operador e tipo da coluna */ const getPlaceholder = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "FiltroCondicaoItem.useCallback[getPlaceholder]": ()=>{
            const { operator, column_type } = condition;
            if (operator === "IN" || operator === "NOT IN") return t("condition.placeholderIn") || "valor1, valor2, valor3...";
            if (operator === "Contém" || operator === "Não Contém") return t("condition.placeholderContains") || "texto para buscar...";
            if (operator === "Entre" || operator === "Não Entre") return t("condition.placeholderBetween") || "ex: 10 e 20";
            if (operator === "Antes de" || operator === "Depois de") return "YYYY-MM-DD";
            if (column_type.includes("date")) return "YYYY-MM-DD";
            if (column_type.includes("int") || column_type.includes("decimal")) return t("condition.placeholderNumber") || "Número";
            return t("condition.placeholderValue") || "Valor";
        }
    }["FiltroCondicaoItem.useCallback[getPlaceholder]"], [
        condition,
        t
    ]);
    /** Determina o tipo de input baseado no tipo da coluna e operador */ const getInputType = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "FiltroCondicaoItem.useCallback[getInputType]": (type, operator)=>{
            if ([
                "Contém",
                "Não Contém"
            ].includes(operator)) {
                return "text";
            }
            return type;
        }
    }["FiltroCondicaoItem.useCallback[getInputType]"], []);
    /** Handlers para atualizar valores */ const handleSingleValueChange = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "FiltroCondicaoItem.useCallback[handleSingleValueChange]": (newValue)=>{
            updateCondition(index, "value", newValue);
        }
    }["FiltroCondicaoItem.useCallback[handleSingleValueChange]"], [
        index,
        updateCondition
    ]);
    const handleRangeValue1Change = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "FiltroCondicaoItem.useCallback[handleRangeValue1Change]": (newValue)=>{
            const currentParts = value ? value.split("*/-1") : [
                "",
                ""
            ];
            const newValueCombined = [
                newValue,
                currentParts[1] || ""
            ].join("*/-1");
            updateCondition(index, "value", newValueCombined);
        }
    }["FiltroCondicaoItem.useCallback[handleRangeValue1Change]"], [
        index,
        value,
        updateCondition
    ]);
    const handleRangeValue2Change = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "FiltroCondicaoItem.useCallback[handleRangeValue2Change]": (newValue)=>{
            const currentParts = value ? value.split("*/-1") : [
                "",
                ""
            ];
            const newValueCombined = [
                currentParts[0] || "",
                newValue
            ].join("*/-1");
            updateCondition(index, "value", newValueCombined);
        }
    }["FiltroCondicaoItem.useCallback[handleRangeValue2Change]"], [
        index,
        value,
        updateCondition
    ]);
    const handleInValuesChange = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "FiltroCondicaoItem.useCallback[handleInValuesChange]": (newValues)=>{
            const joinedValues = newValues.join(",");
            updateCondition(index, "value", joinedValues);
        }
    }["FiltroCondicaoItem.useCallback[handleInValuesChange]"], [
        index,
        updateCondition
    ]);
    // Extrair valores para operadores "Entre"
    const rangeValues = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "FiltroCondicaoItem.useMemo[rangeValues]": ()=>{
            const parts = value ? value.split("*/-1") : [
                "",
                ""
            ];
            return {
                value1: parts[0] || "",
                value2: parts[1] || ""
            };
        }
    }["FiltroCondicaoItem.useMemo[rangeValues]"], [
        value
    ]);
    // Extrair valores para operadores "IN"
    const inValues = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "FiltroCondicaoItem.useMemo[inValues]": ()=>{
            return value ? value.split(",").filter({
                "FiltroCondicaoItem.useMemo[inValues]": (v)=>v.trim()
            }["FiltroCondicaoItem.useMemo[inValues]"]) : [];
        }
    }["FiltroCondicaoItem.useMemo[inValues]"], [
        value
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "group relative",
        children: [
            index > 0 && showLogicalOperator && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex justify-center mb-2 -mt-1 relative z-10",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                    value: condition.logicalOperator || "AND",
                    onChange: (e)=>updateCondition(index, 'logicalOperator', e.target.value),
                    className: "px-3 py-1 text-xs font-bold text-gray-700 border border-gray-300 rounded-full bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all hover:bg-gray-50 cursor-pointer appearance-none text-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                            value: "AND",
                            children: t("condition.and") || "E (AND)"
                        }, void 0, false, {
                            fileName: "[project]/app/component/FiltroCondicaoItem.tsx",
                            lineNumber: 128,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                            value: "OR",
                            children: t("condition.or") || "OU (OR)"
                        }, void 0, false, {
                            fileName: "[project]/app/component/FiltroCondicaoItem.tsx",
                            lineNumber: 129,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/component/FiltroCondicaoItem.tsx",
                    lineNumber: 123,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/component/FiltroCondicaoItem.tsx",
                lineNumber: 122,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col sm:flex-row gap-4 p-4 lg:p-5 bg-white border border-gray-200 rounded-xl transition-all shadow-sm group-hover:border-blue-300 group-hover:shadow-md",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "min-w-[140px] flex-1",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1.5 ml-1",
                                children: t("condition.table") || "Tabela"
                            }, void 0, false, {
                                fileName: "[project]/app/component/FiltroCondicaoItem.tsx",
                                lineNumber: 139,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                value: condition.table_name_fil,
                                onChange: (e)=>updateCondition(index, 'table_name_fil', e.target.value),
                                className: "w-full px-3 py-2 bg-gray-50 border border-gray-200 text-sm font-medium text-gray-900 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-colors appearance-none cursor-pointer hover:bg-gray-100",
                                children: columns.map((col, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: col.table_name,
                                        children: col.table_name
                                    }, `${col.table_name}-${i}`, false, {
                                        fileName: "[project]/app/component/FiltroCondicaoItem.tsx",
                                        lineNumber: 148,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/app/component/FiltroCondicaoItem.tsx",
                                lineNumber: 142,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/component/FiltroCondicaoItem.tsx",
                        lineNumber: 138,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "min-w-[170px] flex-1",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1.5 ml-1",
                                children: t("condition.column") || "Coluna"
                            }, void 0, false, {
                                fileName: "[project]/app/component/FiltroCondicaoItem.tsx",
                                lineNumber: 157,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$BuildQueryComponent$2f$JoinSelect$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["JoinSelect"], {
                                className: "w-full bg-gray-50 border border-gray-200 rounded-lg focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-500/50 transition-colors",
                                buttonClassName: "px-3 py-2 text-sm font-medium text-gray-900 w-full text-left",
                                value: condition.column,
                                onChange: (val)=>updateCondition(index, 'column', val),
                                options: selectedTable?.colunas?.map((col)=>({
                                        value: col.nome,
                                        label: col.nome
                                    })) || [],
                                placeholder: t("condition.selectColumn") || "Selecione a coluna"
                            }, void 0, false, {
                                fileName: "[project]/app/component/FiltroCondicaoItem.tsx",
                                lineNumber: 160,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/component/FiltroCondicaoItem.tsx",
                        lineNumber: 156,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-full sm:w-44 shrink-0",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1.5 ml-1",
                                children: t("condition.operator") || "Operador"
                            }, void 0, false, {
                                fileName: "[project]/app/component/FiltroCondicaoItem.tsx",
                                lineNumber: 175,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                value: condition.operator,
                                onChange: (e)=>updateCondition(index, 'operator', e.target.value),
                                className: "w-full px-3 py-2 bg-gray-50 border border-gray-200 text-sm font-medium text-gray-900 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-colors appearance-none cursor-pointer hover:bg-gray-100",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$services$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getOperatorsForType"])(condition.column_type, condition.is_nullable).map((op, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: op.value,
                                        children: [
                                            op.label,
                                            " ",
                                            op.icon ? `(${op.icon})` : ""
                                        ]
                                    }, `${op.value}-${i}`, true, {
                                        fileName: "[project]/app/component/FiltroCondicaoItem.tsx",
                                        lineNumber: 184,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/app/component/FiltroCondicaoItem.tsx",
                                lineNumber: 178,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/component/FiltroCondicaoItem.tsx",
                        lineNumber: 174,
                        columnNumber: 9
                    }, this),
                    condition.operator === "IS NULL" || condition.operator === "IS NOT NULL" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-1 min-w-[160px]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1.5 ml-1",
                                children: t("condition.value") || "Valor"
                            }, void 0, false, {
                                fileName: "[project]/app/component/FiltroCondicaoItem.tsx",
                                lineNumber: 194,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "w-full px-3 py-2 bg-gray-100 border border-gray-200 text-sm font-medium text-gray-500 rounded-lg cursor-not-allowed",
                                children: condition.operator === "IS NULL" ? t("condition.isNull") || "Nulo" : t("condition.isNotNull") || "Não nulo"
                            }, void 0, false, {
                                fileName: "[project]/app/component/FiltroCondicaoItem.tsx",
                                lineNumber: 197,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/component/FiltroCondicaoItem.tsx",
                        lineNumber: 193,
                        columnNumber: 11
                    }, this) : condition.operator === "Entre" || condition.operator === "Não Entre" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex gap-2 flex-1 min-w-[160px]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex-1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1.5 ml-1 truncate",
                                        children: t("condition.initialValue") || "Valor Inicial"
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/FiltroCondicaoItem.tsx",
                                        lineNumber: 204,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$DynamicInputByType$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        type: getInputType(condition.column_type, condition.operator),
                                        value: rangeValues.value1,
                                        onChange: handleRangeValue1Change,
                                        placeholder: t("condition.initialValue") || "Valor inicial"
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/FiltroCondicaoItem.tsx",
                                        lineNumber: 207,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/component/FiltroCondicaoItem.tsx",
                                lineNumber: 203,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex-1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1.5 ml-1 truncate",
                                        children: t("condition.finalValue") || "Valor Final"
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/FiltroCondicaoItem.tsx",
                                        lineNumber: 215,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$DynamicInputByType$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        type: getInputType(condition.column_type, condition.operator),
                                        value: rangeValues.value2,
                                        onChange: handleRangeValue2Change,
                                        placeholder: t("condition.finalValue") || "Valor final"
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/FiltroCondicaoItem.tsx",
                                        lineNumber: 218,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/component/FiltroCondicaoItem.tsx",
                                lineNumber: 214,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/component/FiltroCondicaoItem.tsx",
                        lineNumber: 202,
                        columnNumber: 11
                    }, this) : condition.operator === "IN" || condition.operator === "NOT IN" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-1 min-w-[160px]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1.5 ml-1",
                                children: t("condition.valuesList") || "Lista de Valores"
                            }, void 0, false, {
                                fileName: "[project]/app/component/FiltroCondicaoItem.tsx",
                                lineNumber: 228,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$InInput$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                type: condition.column_type,
                                value: inValues,
                                onChange: handleInValuesChange,
                                placeholder: t("condition.typeValue") || "Digite um valor e dê Enter"
                            }, void 0, false, {
                                fileName: "[project]/app/component/FiltroCondicaoItem.tsx",
                                lineNumber: 231,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/component/FiltroCondicaoItem.tsx",
                        lineNumber: 227,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-1 min-w-[160px]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1.5 ml-1",
                                children: t("condition.value") || "Valor"
                            }, void 0, false, {
                                fileName: "[project]/app/component/FiltroCondicaoItem.tsx",
                                lineNumber: 240,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$DynamicInputByType$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                enum_values: colunaDetalhe?.enum_valores_encontrados,
                                type: getInputType(condition.column_type, condition.operator),
                                value: value,
                                onChange: handleSingleValueChange,
                                placeholder: getPlaceholder()
                            }, void 0, false, {
                                fileName: "[project]/app/component/FiltroCondicaoItem.tsx",
                                lineNumber: 243,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/component/FiltroCondicaoItem.tsx",
                        lineNumber: 239,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-end pb-0.5",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>removeCondition(index),
                            className: "p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-red-500/50",
                            title: t("actions.removeCondition") || "Remover condição",
                            "aria-label": t("actions.removeCondition") || "Remover condição",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                className: "w-5 h-5"
                            }, void 0, false, {
                                fileName: "[project]/app/component/FiltroCondicaoItem.tsx",
                                lineNumber: 261,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/app/component/FiltroCondicaoItem.tsx",
                            lineNumber: 255,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/component/FiltroCondicaoItem.tsx",
                        lineNumber: 254,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/component/FiltroCondicaoItem.tsx",
                lineNumber: 135,
                columnNumber: 7
            }, this)
        ]
    }, `condition-${index}-${condition.table_name_fil}-${condition.column}`, true, {
        fileName: "[project]/app/component/FiltroCondicaoItem.tsx",
        lineNumber: 118,
        columnNumber: 5
    }, this);
}
_s(FiltroCondicaoItem, "uX8DxHDS7a+VWJYtocBjVv5G0vg=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useI18n"]
    ];
});
_c = FiltroCondicaoItem;
const __TURBOPACK__default__export__ = /*#__PURE__*/ _c1 = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].memo(FiltroCondicaoItem);
var _c, _c1;
__turbopack_context__.k.register(_c, "FiltroCondicaoItem");
__turbopack_context__.k.register(_c1, "%default%");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/component/JoinOptions.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "JoinOptions",
    ()=>JoinOptions
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$BuildQueryComponent$2f$useJoinOrderDragDrop$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/component/BuildQueryComponent/useJoinOrderDragDrop.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$Joins_select$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/util/Joins_select.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/plus.js [app-client] (ecmascript) <export default as Plus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$database$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Database$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/database.js [app-client] (ecmascript) <export default as Database>");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$BuildQueryComponent$2f$ListarJoinsOptionComponent$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/component/BuildQueryComponent/ListarJoinsOptionComponent.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$BuildQueryComponent$2f$JoinSelect$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/component/BuildQueryComponent/JoinSelect.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/context/I18nContext.tsx [app-client] (ecmascript)");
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
const joinTypes = [
    "INNER JOIN",
    "LEFT JOIN",
    "RIGHT JOIN",
    "FULL JOIN"
];
const operators = [
    "=",
    "!=",
    "<>",
    ">",
    "<",
    ">=",
    "<=",
    "LIKE",
    "NOT LIKE",
    "IS NULL",
    "IS NOT NULL",
    "IN",
    "NOT IN"
];
function JoinOptions({ columns, advancedConditions, setAdvancedConditions, table_list, addNotification, onBaseTableChange }) {
    _s();
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useI18n"])();
    const [expandedJoins, setExpandedJoins] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(new Set());
    const baseTable = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "JoinOptions.useMemo[baseTable]": ()=>table_list[0]
    }["JoinOptions.useMemo[baseTable]"], [
        table_list
    ]);
    // ✅ Lista inicial só com a tabela base
    const tabelasLista = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "JoinOptions.useMemo[tabelasLista]": ()=>columns.filter({
                "JoinOptions.useMemo[tabelasLista]": (t)=>t.table_name === baseTable
            }["JoinOptions.useMemo[tabelasLista]"]).map({
                "JoinOptions.useMemo[tabelasLista]": (t)=>t.table_name
            }["JoinOptions.useMemo[tabelasLista]"])
    }["JoinOptions.useMemo[tabelasLista]"], [
        columns,
        baseTable
    ]);
    const { joinOrder, setJoinOrder, draggedIndex, dragOverIndex, handleDragStart, handleDragOver, handleDragLeave, handleDrop, handleDragEnd, moveTable } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$BuildQueryComponent$2f$useJoinOrderDragDrop$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useJoinOrderDragDrop"])(tabelasLista);
    // ✅ Sempre que advancedConditions mudar, atualiza joinOrder
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "JoinOptions.useEffect": ()=>{
            if (!advancedConditions) return;
            const tabelasJoin = [];
            Object.entries(advancedConditions).forEach({
                "JoinOptions.useEffect": ([tableName, joinOption])=>{
                    // adiciona a própria tabela do join
                    if (!tabelasJoin.includes(tableName)) {
                        tabelasJoin.push(tableName);
                    }
                    // percorre condições para pegar tabelas referenciadas
                    joinOption.conditions.forEach({
                        "JoinOptions.useEffect": (cond)=>{
                            const leftTable = cond.leftColumn.split(".")[0];
                            const rightTable = cond.useValue ? null : cond.rightColumn.split(".")[0];
                            if (leftTable && !tabelasJoin.includes(leftTable)) {
                                tabelasJoin.push(leftTable);
                            }
                            if (rightTable && !tabelasJoin.includes(rightTable)) {
                                tabelasJoin.push(rightTable);
                            }
                        }
                    }["JoinOptions.useEffect"]);
                }
            }["JoinOptions.useEffect"]);
            // junta com a baseTable (sempre primeiro)
            const novoJoinOrder = [
                baseTable,
                ...tabelasJoin.filter({
                    "JoinOptions.useEffect": (t)=>t !== baseTable
                }["JoinOptions.useEffect"])
            ];
            // só atualiza se mudou
            if (JSON.stringify(novoJoinOrder) !== JSON.stringify(joinOrder)) {
                setJoinOrder(novoJoinOrder);
            }
        }
    }["JoinOptions.useEffect"], [
        advancedConditions,
        baseTable,
        joinOrder,
        setJoinOrder
    ]);
    // Criar condição padrão sem duplicar
    const createDefaultCondition = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "JoinOptions.useCallback[createDefaultCondition]": (tableName)=>{
            const targetTable = columns.find({
                "JoinOptions.useCallback[createDefaultCondition].targetTable": (t)=>t.table_name === tableName
            }["JoinOptions.useCallback[createDefaultCondition].targetTable"]);
            const baseTableObj = columns.find({
                "JoinOptions.useCallback[createDefaultCondition].baseTableObj": (t)=>t.table_name === baseTable
            }["JoinOptions.useCallback[createDefaultCondition].baseTableObj"]);
            if (!targetTable || !baseTableObj) {
                addNotification('error', t("joins.configError") || 'Erro de Configuração', `${t("joins.tableNotFound") || "Tabela não encontrada:"} ${!targetTable ? tableName : baseTable}`);
                return null;
            }
            const targetCols = targetTable.colunas || [];
            const baseCols = baseTableObj.colunas || [];
            if (!targetCols.length || !baseCols.length) {
                addNotification('warning', t("joins.columnsUnavailable") || 'Colunas Indisponíveis', `${t("joins.noColumnsForJoin") || "Não há colunas disponíveis para criar condições entre"} ${baseTable} e ${tableName}`);
                return null;
            }
            // Procurar primeira combinação disponível
            for(let j = 0; j < baseCols.length; j++){
                for(let i = 0; i < targetCols.length; i++){
                    const baseCol = baseCols[j];
                    const targetCol = targetCols[i];
                    const candidate = {
                        id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$Joins_select$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["generateConditionId"])(),
                        leftColumn: `${baseTable}.${baseCol.nome}`,
                        operator: "=",
                        rightColumn: `${tableName}.${targetCol.nome}`,
                        valueColumnType: baseCol.tipo,
                        useValue: false,
                        logicalOperator: "AND",
                        table: tableName,
                        enumValores: baseCol.enum_valores_encontrados
                    };
                    // Verificar se já existe condição idêntica
                    const existingConditions = advancedConditions[tableName]?.conditions || [];
                    const exists = existingConditions.some({
                        "JoinOptions.useCallback[createDefaultCondition].exists": (c)=>c.leftColumn === candidate.leftColumn && c.rightColumn === candidate.rightColumn && c.operator === candidate.operator
                    }["JoinOptions.useCallback[createDefaultCondition].exists"]);
                    if (!exists) {
                        addNotification('info', t("joins.conditionCreated") || 'Condição Criada', `${t("joins.defaultConditionCreated") || "Criada condição padrão para"} ${tableName}: ${baseCol.nome} = ${targetCol.nome}`);
                        return candidate;
                    }
                }
            }
            addNotification('warning', t("joins.combinationsExhausted") || 'Combinações Esgotadas', `${t("joins.allCombinationsUsed") || "Todas as combinações de colunas já foram usadas para a tabela"} ${tableName}.`, false);
            // caso não tem usar o value
            const candidate = {
                id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$Joins_select$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["generateConditionId"])(),
                leftColumn: `${baseTable}.${targetCols[0].nome}`,
                operator: "=",
                rightColumn: ``,
                valueColumnType: targetCols[0].tipo,
                useValue: true,
                logicalOperator: "AND",
                table: tableName,
                enumValores: targetCols[0].enum_valores_encontrados
            };
            return candidate;
        }
    }["JoinOptions.useCallback[createDefaultCondition]"], [
        columns,
        baseTable,
        advancedConditions,
        addNotification,
        t
    ]);
    // Toggle expansão
    const toggleExpanded = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "JoinOptions.useCallback[toggleExpanded]": (tableName)=>{
            setExpandedJoins({
                "JoinOptions.useCallback[toggleExpanded]": (prev)=>{
                    const newExpanded = new Set(prev);
                    if (newExpanded.has(tableName)) {
                        newExpanded.delete(tableName);
                    } else {
                        newExpanded.add(tableName);
                    }
                    return newExpanded;
                }
            }["JoinOptions.useCallback[toggleExpanded]"]);
        }
    }["JoinOptions.useCallback[toggleExpanded]"], []);
    // Utilitário genérico para atualizar condições de uma tabela
    const updateConditions = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "JoinOptions.useCallback[updateConditions]": (tableName, updater)=>{
            setAdvancedConditions({
                "JoinOptions.useCallback[updateConditions]": (prevAll)=>{
                    const current = prevAll[tableName];
                    if (!current) {
                        addNotification('error', t("joins.stateError") || 'Erro de Estado', `${t("joins.joinConfigNotFound") || "Configuração de JOIN não encontrada para a tabela"} ${tableName}`);
                        return prevAll;
                    }
                    const updatedConditions = updater(current.conditions);
                    return {
                        ...prevAll,
                        [tableName]: {
                            ...current,
                            conditions: updatedConditions
                        }
                    };
                }
            }["JoinOptions.useCallback[updateConditions]"]);
        }
    }["JoinOptions.useCallback[updateConditions]"], [
        setAdvancedConditions,
        addNotification,
        t
    ]);
    // Adicionar nova tabela (COM VERIFICAÇÃO DE DUPLICATA)
    const addJoinTable = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "JoinOptions.useCallback[addJoinTable]": ()=>{
            // Filtra tabelas que não são a base e não estão já nos joins
            const availableTables = columns.filter({
                "JoinOptions.useCallback[addJoinTable].availableTables": (t)=>t.table_name !== baseTable
            }["JoinOptions.useCallback[addJoinTable].availableTables"]).filter({
                "JoinOptions.useCallback[addJoinTable].availableTables": (t)=>!joinOrder.includes(t.table_name)
            }["JoinOptions.useCallback[addJoinTable].availableTables"]);
            if (availableTables.length === 0) {
                addNotification('info', t("joins.allTablesAdded") || 'Todas as Tabelas Adicionadas', t("joins.noTablesLeft") || 'Não há mais tabelas disponíveis para adicionar JOINs.');
                return;
            }
            const newTable = availableTables[0].table_name;
            // VERIFICAÇÃO EXTRA: garantir que a tabela não está já nos joins
            if (joinOrder.includes(newTable)) {
                addNotification('error', t("joins.tableAlreadyAdded") || 'Tabela Já Adicionada', `${t("joins.tableAlreadyInJoins") || "A tabela"} ${newTable} ${t("joins.alreadyInJoins") || "já foi adicionada aos JOINs."}`);
                return;
            }
            const defaultCondition = createDefaultCondition(newTable);
            if (!defaultCondition) {
                return;
            }
            // Atualizar condições avançadas
            setAdvancedConditions({
                "JoinOptions.useCallback[addJoinTable]": (prev)=>({
                        ...prev,
                        [newTable]: {
                            conditions: [
                                defaultCondition
                            ],
                            typeJoin: "INNER JOIN"
                        }
                    })
            }["JoinOptions.useCallback[addJoinTable]"]);
            // Atualizar ordem dos joins
            setJoinOrder({
                "JoinOptions.useCallback[addJoinTable]": (prev)=>[
                        ...prev,
                        newTable
                    ]
            }["JoinOptions.useCallback[addJoinTable]"]);
            // Expandir automaticamente o novo join
            setExpandedJoins({
                "JoinOptions.useCallback[addJoinTable]": (prev)=>new Set([
                        ...prev,
                        newTable
                    ])
            }["JoinOptions.useCallback[addJoinTable]"]);
            addNotification('success', t("joins.joinAdded") || 'JOIN Adicionado', `${t("joins.tableSuccessfullyAdded") || "Tabela"} ${newTable} ${t("joins.successfullyAdded") || "foi adicionada com sucesso aos JOINs."}`);
        }
    }["JoinOptions.useCallback[addJoinTable]"], [
        columns,
        baseTable,
        joinOrder,
        createDefaultCondition,
        setAdvancedConditions,
        setJoinOrder,
        addNotification,
        t
    ]);
    // Remover condição
    const removeCondition = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "JoinOptions.useCallback[removeCondition]": (tableName, conditionId)=>{
            updateConditions(tableName, {
                "JoinOptions.useCallback[removeCondition]": (conds)=>{
                    const filtered = conds.filter({
                        "JoinOptions.useCallback[removeCondition].filtered": (c)=>c.id !== conditionId
                    }["JoinOptions.useCallback[removeCondition].filtered"]);
                    addNotification('info', t("joins.conditionRemoved") || 'Condição removida', `${t("joins.conditionRemovedFrom") || "Condição removida de"} ${tableName}. ${t("joins.remainingConditions") || "Restam"} ${filtered.length} ${t("joins.conditions") || "condições"}`);
                    return filtered;
                }
            }["JoinOptions.useCallback[removeCondition]"]);
        }
    }["JoinOptions.useCallback[removeCondition]"], [
        updateConditions,
        addNotification,
        t
    ]);
    // Remover tabela do JOIN (ATUALIZADA)
    const removeJoinTable = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "JoinOptions.useCallback[removeJoinTable]": (tableName)=>{
            // Verificar se a tabela existe nos joins
            if (!joinOrder.includes(tableName)) {
                addNotification('warning', t("joins.tableNotFound") || 'Tabela Não Encontrada', `${t("joins.tableNotInList") || "A tabela"} ${tableName} ${t("joins.notInJoinList") || "não está na lista de JOINs."}`);
                return;
            }
            // Remover da ordem
            setJoinOrder({
                "JoinOptions.useCallback[removeJoinTable]": (prevOrder)=>{
                    const newOrder = prevOrder.filter({
                        "JoinOptions.useCallback[removeJoinTable].newOrder": (name)=>name !== tableName
                    }["JoinOptions.useCallback[removeJoinTable].newOrder"]);
                    return newOrder;
                }
            }["JoinOptions.useCallback[removeJoinTable]"]);
            // Remover das condições
            setAdvancedConditions({
                "JoinOptions.useCallback[removeJoinTable]": (prevConfig)=>{
                    const { [tableName]: removed, ...rest } = prevConfig;
                    console.log(removed, "Configurações removidas para", tableName);
                    return rest;
                }
            }["JoinOptions.useCallback[removeJoinTable]"]);
            // Remover da expansão
            setExpandedJoins({
                "JoinOptions.useCallback[removeJoinTable]": (prev)=>{
                    const newExpanded = new Set(prev);
                    newExpanded.delete(tableName);
                    return newExpanded;
                }
            }["JoinOptions.useCallback[removeJoinTable]"]);
            addNotification('info', t("joins.joinRemoved") || 'JOIN Removido', `JOIN com a tabela ${tableName} foi removido.`);
        }
    }["JoinOptions.useCallback[removeJoinTable]"], [
        joinOrder,
        setJoinOrder,
        setAdvancedConditions,
        addNotification,
        t
    ]);
    // Mudar tabela base (FUNCIONALIDADE NOVA)
    const changeBaseTable = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "JoinOptions.useCallback[changeBaseTable]": (newBaseTable)=>{
            if (newBaseTable === baseTable) {
                return; // Mesma tabela, nada a fazer
            }
            // Verificar se a nova tabela base está nos joins atuais
            const isNewBaseInJoins = joinOrder.includes(newBaseTable);
            if (isNewBaseInJoins) {
                addNotification('warning', t("joins.reorganizationNeeded") || 'Reorganização Necessária', `${t("joins.tableWillBeRemovedFromJoins") || "A tabela"} ${newBaseTable} ${t("joins.willBeRemovedFromJoins") || "será removida dos JOINs para se tornar a tabela base."}`);
                // Remover a tabela dos joins
                removeJoinTable(newBaseTable);
            }
            // Notificar o componente pai sobre a mudança
            onBaseTableChange(newBaseTable);
        }
    }["JoinOptions.useCallback[changeBaseTable]"], [
        baseTable,
        joinOrder,
        onBaseTableChange,
        addNotification,
        removeJoinTable,
        t
    ]);
    // Adicionar condição
    const addCondition = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "JoinOptions.useCallback[addCondition]": (tableName)=>{
            const newCondition = createDefaultCondition(tableName);
            if (!newCondition) {
                return;
            }
            updateConditions(tableName, {
                "JoinOptions.useCallback[addCondition]": (existingConditions)=>[
                        ...existingConditions,
                        newCondition
                    ]
            }["JoinOptions.useCallback[addCondition]"]);
            addNotification('success', t("joins.conditionAdded") || 'Condição Adicionada', `${t("joins.newConditionAddedTo") || "Nova condição adicionada à tabela"} ${tableName}.`);
        }
    }["JoinOptions.useCallback[addCondition]"], [
        createDefaultCondition,
        updateConditions,
        addNotification,
        t
    ]);
    // Função auxiliar: atualiza lado direito baseado no lado esquerdo 
    const getRightSideUpdateForLeftColumn = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "JoinOptions.useCallback[getRightSideUpdateForLeftColumn]": (leftColumnFull)=>{
            const [tableName, columnName] = leftColumnFull.split(".");
            const col = columns.find({
                "JoinOptions.useCallback[getRightSideUpdateForLeftColumn]": (t)=>t.table_name === tableName
            }["JoinOptions.useCallback[getRightSideUpdateForLeftColumn]"])?.colunas.find({
                "JoinOptions.useCallback[getRightSideUpdateForLeftColumn]": (c)=>c.nome === columnName
            }["JoinOptions.useCallback[getRightSideUpdateForLeftColumn]"]);
            if (!col) {
                addNotification('warning', t("joins.columnNotFound") || 'Coluna Não Encontrada', `${t("joins.columnNotInMetadata") || "A coluna"} ${leftColumnFull} ${t("joins.notInMetadata") || "não foi encontrada nos metadados."}`);
                return {};
            }
            return {
                enumValores: col.enum_valores_encontrados,
                valueColumnType: col.tipo
            };
        }
    }["JoinOptions.useCallback[getRightSideUpdateForLeftColumn]"], [
        columns,
        addNotification,
        t
    ]);
    // Atualizar condição
    const updateJoinCondition = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "JoinOptions.useCallback[updateJoinCondition]": (tableName, conditionId, updates)=>{
            updateConditions(tableName, {
                "JoinOptions.useCallback[updateJoinCondition]": (conds)=>conds.map({
                        "JoinOptions.useCallback[updateJoinCondition]": (c)=>{
                            if (c.id !== conditionId) return c;
                            let resolvedUpdates = {
                                ...updates
                            };
                            // Se mudou a coluna da esquerda, atualizar metadados
                            if (updates.leftColumn) {
                                const columnMetadata = getRightSideUpdateForLeftColumn(updates.leftColumn);
                                resolvedUpdates = {
                                    ...resolvedUpdates,
                                    ...columnMetadata
                                };
                            }
                            const newCondition = {
                                ...c,
                                ...resolvedUpdates
                            };
                            // Verificar duplicatas (excluindo a condição atual)
                            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$Joins_select$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isDuplicateCondition"])(conds, newCondition, conditionId)) {
                                addNotification('warning', t("joins.duplicateCondition") || 'Condição Duplicada', t("joins.duplicateConditionDesc") || 'Esta combinação de coluna/operador já existe. A alteração foi cancelada.');
                                return c; // Manter condição original
                            }
                            return newCondition;
                        }
                    }["JoinOptions.useCallback[updateJoinCondition]"])
            }["JoinOptions.useCallback[updateJoinCondition]"]);
        }
    }["JoinOptions.useCallback[updateJoinCondition]"], [
        updateConditions,
        getRightSideUpdateForLeftColumn,
        addNotification,
        t
    ]);
    // Atualizar tipo de JOIN
    const handleJoinTypeChange = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "JoinOptions.useCallback[handleJoinTypeChange]": (tableName, joinType)=>{
            setAdvancedConditions({
                "JoinOptions.useCallback[handleJoinTypeChange]": (prev)=>({
                        ...prev,
                        [tableName]: {
                            ...prev[tableName],
                            typeJoin: joinType
                        }
                    })
            }["JoinOptions.useCallback[handleJoinTypeChange]"]);
        }
    }["JoinOptions.useCallback[handleJoinTypeChange]"], [
        setAdvancedConditions
    ]);
    // Memo para performance
    const allColumnOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "JoinOptions.useMemo[allColumnOptions]": ()=>columns.flatMap({
                "JoinOptions.useMemo[allColumnOptions]": (table)=>table.colunas.map({
                        "JoinOptions.useMemo[allColumnOptions]": (col)=>({
                                value: `${table.table_name}.${col.nome}`,
                                label: `${table.table_name}.${col.nome}`
                            })
                    }["JoinOptions.useMemo[allColumnOptions]"])
            }["JoinOptions.useMemo[allColumnOptions]"])
    }["JoinOptions.useMemo[allColumnOptions]"], [
        columns
    ]);
    // Tabelas disponíveis para adicionar (ATUALIZADA)
    const availableTablesCount = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "JoinOptions.useMemo[availableTablesCount]": ()=>columns.filter({
                "JoinOptions.useMemo[availableTablesCount]": (t)=>t.table_name !== baseTable
            }["JoinOptions.useMemo[availableTablesCount]"]).filter({
                "JoinOptions.useMemo[availableTablesCount]": (t)=>!joinOrder.includes(t.table_name)
            }["JoinOptions.useMemo[availableTablesCount]"]).length
    }["JoinOptions.useMemo[availableTablesCount]"], [
        columns,
        baseTable,
        joinOrder
    ]);
    // Opções para mudar a tabela base
    const baseTableOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "JoinOptions.useMemo[baseTableOptions]": ()=>columns.map({
                "JoinOptions.useMemo[baseTableOptions]": (table)=>({
                        value: table.table_name,
                        label: table.table_name
                    })
            }["JoinOptions.useMemo[baseTableOptions]"])
    }["JoinOptions.useMemo[baseTableOptions]"], [
        columns
    ]);
    if (columns.length < 2) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-4",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-gray-50 border border-gray-200 rounded-xl gap-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-3 w-full sm:w-auto",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "p-1.5 bg-blue-100 rounded-md border border-blue-200",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$database$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Database$3e$__["Database"], {
                                    className: "h-4 w-4 text-blue-600"
                                }, void 0, false, {
                                    fileName: "[project]/app/component/JoinOptions.tsx",
                                    lineNumber: 453,
                                    columnNumber: 14
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/app/component/JoinOptions.tsx",
                                lineNumber: 452,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-[11px] font-bold uppercase tracking-wider text-gray-500 whitespace-nowrap",
                                children: [
                                    t("joins.baseTable") || "Tabela Base",
                                    ":"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/component/JoinOptions.tsx",
                                lineNumber: 455,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$BuildQueryComponent$2f$JoinSelect$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["JoinSelect"], {
                                className: "flex-1 sm:flex-none min-w-[200px]",
                                buttonClassName: "px-3 py-1.5 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-sm font-bold text-gray-900 shadow-sm",
                                value: baseTable,
                                onChange: (value)=>changeBaseTable(value),
                                options: baseTableOptions,
                                placeholder: t("joins.selectBaseTable") || "Selecione"
                            }, void 0, false, {
                                fileName: "[project]/app/component/JoinOptions.tsx",
                                lineNumber: 458,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/component/JoinOptions.tsx",
                        lineNumber: 451,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-[11px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 border border-blue-100 px-2.5 py-1 rounded-md",
                        children: [
                            joinOrder.length,
                            " JOIN",
                            joinOrder.length !== 1 ? 's' : '',
                            " ",
                            t("joins.configured") || "configurado(s)"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/component/JoinOptions.tsx",
                        lineNumber: 467,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/component/JoinOptions.tsx",
                lineNumber: 450,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between pb-2 border-b border-gray-100",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "block text-sm font-bold text-gray-900",
                        children: t("joins.joinConfigs") || "Configurações de JOIN"
                    }, void 0, false, {
                        fileName: "[project]/app/component/JoinOptions.tsx",
                        lineNumber: 473,
                        columnNumber: 9
                    }, this),
                    availableTablesCount > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: addJoinTable,
                        className: "inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-blue-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 hover:text-blue-700 transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50",
                        title: `${t("actions.add")} ${availableTablesCount} ${t("joins.availableTables")}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                                className: "h-4 w-4"
                            }, void 0, false, {
                                fileName: "[project]/app/component/JoinOptions.tsx",
                                lineNumber: 484,
                                columnNumber: 13
                            }, this),
                            t("joins.addJoin") || "Adicionar JOIN",
                            " (",
                            availableTablesCount,
                            ")"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/component/JoinOptions.tsx",
                        lineNumber: 478,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/component/JoinOptions.tsx",
                lineNumber: 472,
                columnNumber: 7
            }, this),
            joinOrder.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-center py-8 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "space-y-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-gray-500 font-medium text-sm",
                            children: t("joins.noTablesConfigured") || "Nenhuma tabela configurada para JOIN"
                        }, void 0, false, {
                            fileName: "[project]/app/component/JoinOptions.tsx",
                            lineNumber: 493,
                            columnNumber: 13
                        }, this),
                        availableTablesCount > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-[11px] font-bold uppercase tracking-wider text-gray-400",
                            children: [
                                availableTablesCount,
                                " ",
                                availableTablesCount !== 1 ? t("joins.tables") || "tabelas" : t("joins.table") || "tabela",
                                " ",
                                t("joins.availableToAdd") || "disponível(eis) para adicionar"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/component/JoinOptions.tsx",
                            lineNumber: 497,
                            columnNumber: 15
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/component/JoinOptions.tsx",
                    lineNumber: 492,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/component/JoinOptions.tsx",
                lineNumber: 491,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-3",
                children: joinOrder.map((tableName, index)=>{
                    const table = columns.find((t)=>t.table_name === tableName);
                    if (!table) return null;
                    const selectedJoin = advancedConditions[tableName];
                    if (!selectedJoin) return null;
                    const conditions = selectedJoin.conditions || [];
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$BuildQueryComponent$2f$ListarJoinsOptionComponent$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        tableName: tableName,
                        index: index,
                        selectedJoin: selectedJoin,
                        conditions: conditions,
                        isExpanded: expandedJoins.has(tableName),
                        isDragging: draggedIndex === index,
                        isDragOver: dragOverIndex === index,
                        joinOrderLength: joinOrder.length,
                        joinTypes: joinTypes,
                        operators: operators,
                        allColumnOptions: allColumnOptions,
                        handleDragStart: handleDragStart,
                        handleDragOver: handleDragOver,
                        handleDragLeave: handleDragLeave,
                        handleDrop: handleDrop,
                        handleDragEnd: handleDragEnd,
                        handleJoinTypeChange: handleJoinTypeChange,
                        toggleExpanded: toggleExpanded,
                        moveTable: moveTable,
                        removeJoinTable: removeJoinTable,
                        addCondition: addCondition,
                        updateCondition: updateJoinCondition,
                        removeCondition: removeCondition
                    }, `join-${tableName}-${index}`, false, {
                        fileName: "[project]/app/component/JoinOptions.tsx",
                        lineNumber: 515,
                        columnNumber: 15
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/app/component/JoinOptions.tsx",
                lineNumber: 504,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/component/JoinOptions.tsx",
        lineNumber: 448,
        columnNumber: 5
    }, this);
}
_s(JoinOptions, "teIuaqLSEtep+6jkUibFqOVvOXQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useI18n"],
        __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$BuildQueryComponent$2f$useJoinOrderDragDrop$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useJoinOrderDragDrop"]
    ];
});
_c = JoinOptions;
var _c;
__turbopack_context__.k.register(_c, "JoinOptions");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/component/OrderByOptions.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "OrderByOptions",
    ()=>OrderByOptions
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$BuildQueryComponent$2f$JoinSelect$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/component/BuildQueryComponent/JoinSelect.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/plus.js [app-client] (ecmascript) <export default as Plus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$grip$2d$vertical$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__GripVertical$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/grip-vertical.js [app-client] (ecmascript) <export default as GripVertical>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUp$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/chevron-up.js [app-client] (ecmascript) <export default as ChevronUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/chevron-down.js [app-client] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/context/I18nContext.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function OrderByOptions({ columns, orderBy, setOrderBy }) {
    _s();
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useI18n"])();
    const columnOptions = columns.flatMap((tabela)=>tabela.colunas.map((col)=>({
                value: `${tabela.table_name}.${col.nome}`,
                label: `${tabela.table_name}.${col.nome}`
            })));
    const addOrderByColumn = ()=>{
        const newOrderBy = [
            ...orderBy,
            {
                column: "",
                direction: "ASC"
            }
        ];
        setOrderBy(newOrderBy);
    };
    const removeOrderByColumn = (index)=>{
        const newOrderBy = orderBy.filter((_, i)=>i !== index);
        setOrderBy(newOrderBy);
    };
    const updateOrderByColumn = (index, column)=>{
        const newOrderBy = [
            ...orderBy
        ];
        newOrderBy[index] = {
            ...newOrderBy[index],
            column
        };
        setOrderBy(newOrderBy);
    };
    const updateOrderByDirection = (index, direction)=>{
        const newOrderBy = [
            ...orderBy
        ];
        newOrderBy[index] = {
            ...newOrderBy[index],
            direction
        };
        setOrderBy(newOrderBy);
    };
    const moveOrderByColumn = (fromIndex, toIndex)=>{
        if (toIndex < 0 || toIndex >= orderBy.length) return;
        const newOrderBy = [
            ...orderBy
        ];
        const [movedItem] = newOrderBy.splice(fromIndex, 1);
        newOrderBy.splice(toIndex, 0, movedItem);
        setOrderBy(newOrderBy);
    };
    // Handlers para drag and drop
    const handleDragStart = (e, index)=>{
        e.dataTransfer.setData("text/plain", index.toString());
        e.dataTransfer.effectAllowed = "move";
    };
    const handleDragOver = (e)=>{
        e.preventDefault();
        e.dataTransfer.dropEffect = "move";
    };
    const handleDrop = (e, dropIndex)=>{
        e.preventDefault();
        const dragIndex = parseInt(e.dataTransfer.getData("text/plain"));
        if (dragIndex !== dropIndex) {
            moveOrderByColumn(dragIndex, dropIndex);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-4",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between pb-2 border-b border-gray-100",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "block text-sm font-bold text-gray-900",
                        children: t("orderBy.title") || "Ordenar por"
                    }, void 0, false, {
                        fileName: "[project]/app/component/OrderByOptions.tsx",
                        lineNumber: 82,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: addOrderByColumn,
                        className: "inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-blue-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 hover:text-blue-700 transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                                className: "h-4 w-4"
                            }, void 0, false, {
                                fileName: "[project]/app/component/OrderByOptions.tsx",
                                lineNumber: 91,
                                columnNumber: 11
                            }, this),
                            t("orderBy.addColumn") || "Adicionar coluna"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/component/OrderByOptions.tsx",
                        lineNumber: 86,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/component/OrderByOptions.tsx",
                lineNumber: 81,
                columnNumber: 7
            }, this),
            orderBy.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-center py-8 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "space-y-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-gray-500 font-medium text-sm",
                            children: t("orderBy.noColumns") || "Nenhuma coluna de ordenação definida"
                        }, void 0, false, {
                            fileName: "[project]/app/component/OrderByOptions.tsx",
                            lineNumber: 99,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: addOrderByColumn,
                            className: "text-xs font-bold text-blue-600 hover:text-blue-700 transition-colors",
                            children: t("orderBy.clickToAdd") || "Clique aqui para adicionar uma coluna"
                        }, void 0, false, {
                            fileName: "[project]/app/component/OrderByOptions.tsx",
                            lineNumber: 102,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/component/OrderByOptions.tsx",
                    lineNumber: 98,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/component/OrderByOptions.tsx",
                lineNumber: 97,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-3",
                children: orderBy.map((item, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        draggable: true,
                        onDragStart: (e)=>handleDragStart(e, index),
                        onDragOver: handleDragOver,
                        onDrop: (e)=>handleDrop(e, index),
                        className: "flex flex-wrap items-center gap-3 p-3 bg-white rounded-xl border border-gray-200    hover:border-blue-300 hover:shadow-sm transition-all cursor-move group",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2 text-xs text-gray-500 shrink-0 cursor-grab active:cursor-grabbing",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$grip$2d$vertical$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__GripVertical$3e$__["GripVertical"], {
                                        className: "h-4 w-4 text-gray-400 group-hover:text-blue-500 transition-colors"
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/OrderByOptions.tsx",
                                        lineNumber: 126,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "sr-only",
                                        children: t("actions.dragToReorder") || "Arrastar para reordenar"
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/OrderByOptions.tsx",
                                        lineNumber: 127,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-bold bg-gray-100 text-gray-600 px-2.5 py-1 rounded-md border border-gray-200 shadow-sm",
                                        children: [
                                            index + 1,
                                            "º"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/component/OrderByOptions.tsx",
                                        lineNumber: 128,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/component/OrderByOptions.tsx",
                                lineNumber: 125,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex-1 min-w-[200px]",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$BuildQueryComponent$2f$JoinSelect$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["JoinSelect"], {
                                    className: "w-full text-sm",
                                    buttonClassName: "w-full bg-gray-50 hover:bg-white border border-gray-200 px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500/50 text-gray-900 font-medium transition-colors",
                                    value: item.column,
                                    onChange: (value)=>updateOrderByColumn(index, value),
                                    options: columnOptions,
                                    placeholder: t("orderBy.selectColumnPlaceholder") || "Selecione uma coluna"
                                }, void 0, false, {
                                    fileName: "[project]/app/component/OrderByOptions.tsx",
                                    lineNumber: 135,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/app/component/OrderByOptions.tsx",
                                lineNumber: 134,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "w-28 shrink-0",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                    value: item.direction,
                                    onChange: (e)=>updateOrderByDirection(index, e.target.value),
                                    className: "w-full px-3 py-2 text-sm font-bold text-gray-700 bg-gray-50 border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 appearance-none cursor-pointer hover:bg-white transition-colors",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            value: "ASC",
                                            children: "↑ ASC"
                                        }, void 0, false, {
                                            fileName: "[project]/app/component/OrderByOptions.tsx",
                                            lineNumber: 152,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            value: "DESC",
                                            children: "↓ DESC"
                                        }, void 0, false, {
                                            fileName: "[project]/app/component/OrderByOptions.tsx",
                                            lineNumber: 153,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/component/OrderByOptions.tsx",
                                    lineNumber: 147,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/app/component/OrderByOptions.tsx",
                                lineNumber: 146,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity",
                                children: [
                                    index > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>moveOrderByColumn(index, index - 1),
                                        className: "p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500/50",
                                        title: t("actions.moveUp") || "Mover para cima",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUp$3e$__["ChevronUp"], {
                                            className: "h-4 w-4"
                                        }, void 0, false, {
                                            fileName: "[project]/app/component/OrderByOptions.tsx",
                                            lineNumber: 168,
                                            columnNumber: 21
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/OrderByOptions.tsx",
                                        lineNumber: 162,
                                        columnNumber: 19
                                    }, this),
                                    index < orderBy.length - 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>moveOrderByColumn(index, index + 1),
                                        className: "p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500/50",
                                        title: t("actions.moveDown") || "Mover para baixo",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                            className: "h-4 w-4"
                                        }, void 0, false, {
                                            fileName: "[project]/app/component/OrderByOptions.tsx",
                                            lineNumber: 180,
                                            columnNumber: 21
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/OrderByOptions.tsx",
                                        lineNumber: 174,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>removeOrderByColumn(index),
                                        className: "p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-red-500/50",
                                        title: t("actions.removeColumn") || "Remover coluna",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                            className: "h-4 w-4"
                                        }, void 0, false, {
                                            fileName: "[project]/app/component/OrderByOptions.tsx",
                                            lineNumber: 191,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/OrderByOptions.tsx",
                                        lineNumber: 185,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/component/OrderByOptions.tsx",
                                lineNumber: 158,
                                columnNumber: 15
                            }, this)
                        ]
                    }, index, true, {
                        fileName: "[project]/app/component/OrderByOptions.tsx",
                        lineNumber: 114,
                        columnNumber: 13
                    }, this))
            }, void 0, false, {
                fileName: "[project]/app/component/OrderByOptions.tsx",
                lineNumber: 112,
                columnNumber: 9
            }, this),
            orderBy.length > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-4 p-3 bg-blue-50 border border-blue-200 rounded-xl",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[11px] font-bold uppercase tracking-wider text-blue-800 mb-1",
                        children: t("orderBy.priorityOrder") || "Ordem de prioridade:"
                    }, void 0, false, {
                        fileName: "[project]/app/component/OrderByOptions.tsx",
                        lineNumber: 202,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-sm font-medium text-blue-700 leading-relaxed",
                        children: t("orderBy.priorityDesc") || "Os registros serão ordenados primeiro pela 1ª coluna, depois pela 2ª coluna (em caso de empate), e assim por diante."
                    }, void 0, false, {
                        fileName: "[project]/app/component/OrderByOptions.tsx",
                        lineNumber: 205,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/component/OrderByOptions.tsx",
                lineNumber: 201,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/component/OrderByOptions.tsx",
        lineNumber: 79,
        columnNumber: 5
    }, this);
}
_s(OrderByOptions, "82N5KF9nLzZ6+2WH7KIjzIXRkLw=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useI18n"]
    ];
});
_c = OrderByOptions;
var _c;
__turbopack_context__.k.register(_c, "OrderByOptions");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/component/renderDistinctColumnSelector.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "RenderDistinctColumnSelector",
    ()=>RenderDistinctColumnSelector
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$funnel$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Filter$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/funnel.js [app-client] (ecmascript) <export default as Filter>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
;
;
const RenderDistinctColumnSelector = ({ distinctColumns, availableColumns, toggleDistinctColumn, selectAllDistinctColumns, clearAllDistinctColumns })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "border-t border-gray-200 p-4 lg:p-6 bg-white",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "border-b border-gray-200 p-4 lg:p-6 bg-blue-50",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center justify-between mb-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$funnel$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Filter$3e$__["Filter"], {
                                    className: "w-4 h-4 text-blue-600"
                                }, void 0, false, {
                                    fileName: "[project]/app/component/renderDistinctColumnSelector.tsx",
                                    lineNumber: 23,
                                    columnNumber: 11
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-sm font-medium text-gray-700",
                                    children: [
                                        "Selecionar colunas para DISTINCT (",
                                        distinctColumns.length,
                                        "/",
                                        availableColumns.length,
                                        ")"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/component/renderDistinctColumnSelector.tsx",
                                    lineNumber: 24,
                                    columnNumber: 11
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/component/renderDistinctColumnSelector.tsx",
                            lineNumber: 22,
                            columnNumber: 9
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: selectAllDistinctColumns,
                                    className: "px-3 py-1 text-xs bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors",
                                    children: "Todas"
                                }, void 0, false, {
                                    fileName: "[project]/app/component/renderDistinctColumnSelector.tsx",
                                    lineNumber: 29,
                                    columnNumber: 11
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: clearAllDistinctColumns,
                                    className: "px-3 py-1 text-xs bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors",
                                    children: "Limpar"
                                }, void 0, false, {
                                    fileName: "[project]/app/component/renderDistinctColumnSelector.tsx",
                                    lineNumber: 35,
                                    columnNumber: 11
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/component/renderDistinctColumnSelector.tsx",
                            lineNumber: 28,
                            columnNumber: 9
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/component/renderDistinctColumnSelector.tsx",
                    lineNumber: 21,
                    columnNumber: 7
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/app/component/renderDistinctColumnSelector.tsx",
                lineNumber: 20,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-2 lg:grid-cols-3 gap-2 max-h-40 overflow-y-auto",
                children: availableColumns.map((col, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "flex items-center gap-2 text-sm cursor-pointer hover:bg-white/70 p-2 rounded transition-colors",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "checkbox",
                                checked: distinctColumns.includes(col),
                                onChange: ()=>toggleDistinctColumn(col),
                                className: "w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                            }, void 0, false, {
                                fileName: "[project]/app/component/renderDistinctColumnSelector.tsx",
                                lineNumber: 52,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-gray-700 truncate",
                                title: col,
                                children: col
                            }, void 0, false, {
                                fileName: "[project]/app/component/renderDistinctColumnSelector.tsx",
                                lineNumber: 58,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, col + "distinct" + index, true, {
                        fileName: "[project]/app/component/renderDistinctColumnSelector.tsx",
                        lineNumber: 48,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)))
            }, void 0, false, {
                fileName: "[project]/app/component/renderDistinctColumnSelector.tsx",
                lineNumber: 46,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0)),
            distinctColumns.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-3 p-3 bg-white rounded-lg border border-blue-200",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xs text-gray-600 mb-2 font-medium",
                        children: "Colunas selecionadas para DISTINCT:"
                    }, void 0, false, {
                        fileName: "[project]/app/component/renderDistinctColumnSelector.tsx",
                        lineNumber: 68,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap gap-1",
                        children: distinctColumns.map((col, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs",
                                children: [
                                    col,
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>toggleDistinctColumn(col),
                                        className: "hover:text-blue-900 transition-colors",
                                        title: `Remover ${col}`,
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                            className: "w-3 h-3"
                                        }, void 0, false, {
                                            fileName: "[project]/app/component/renderDistinctColumnSelector.tsx",
                                            lineNumber: 83,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0))
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/renderDistinctColumnSelector.tsx",
                                        lineNumber: 78,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, `${col}-${index}distinct`, true, {
                                fileName: "[project]/app/component/renderDistinctColumnSelector.tsx",
                                lineNumber: 73,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)))
                    }, void 0, false, {
                        fileName: "[project]/app/component/renderDistinctColumnSelector.tsx",
                        lineNumber: 71,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/app/component/renderDistinctColumnSelector.tsx",
                lineNumber: 67,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/app/component/renderDistinctColumnSelector.tsx",
        lineNumber: 18,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
_c = RenderDistinctColumnSelector;
var _c;
__turbopack_context__.k.register(_c, "RenderDistinctColumnSelector");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/component/NotificationComponent.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "NotificationContainer",
    ()=>NotificationContainer,
    "NotificationItem",
    ()=>NotificationItem,
    "NotificationSystem",
    ()=>NotificationSystem,
    "default",
    ()=>__TURBOPACK__default__export__,
    "useNotifications",
    ()=>useNotifications
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/circle-alert.js [app-client] (ecmascript) <export default as AlertCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/circle-check-big.js [app-client] (ecmascript) <export default as CheckCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$info$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Info$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/info.js [app-client] (ecmascript) <export default as Info>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/context/I18nContext.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature();
"use client";
;
;
;
function useNotifications() {
    _s();
    const [notifications, setNotifications] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const timeouts = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])({});
    const removeNotification = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useNotifications.useCallback[removeNotification]": (id)=>{
            setNotifications({
                "useNotifications.useCallback[removeNotification]": (prev)=>prev.filter({
                        "useNotifications.useCallback[removeNotification]": (n)=>n.id !== id
                    }["useNotifications.useCallback[removeNotification]"])
            }["useNotifications.useCallback[removeNotification]"]);
            if (timeouts.current[id]) {
                clearTimeout(timeouts.current[id]);
                delete timeouts.current[id];
            }
        }
    }["useNotifications.useCallback[removeNotification]"], []);
    const addNotification = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useNotifications.useCallback[addNotification]": (type, title, message, autoClose = true, duration = 5000)=>{
            const id = `n-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
            const notification = {
                id,
                type,
                title,
                message,
                timestamp: Date.now(),
                autoClose
            };
            setNotifications({
                "useNotifications.useCallback[addNotification]": (prev)=>[
                        ...prev,
                        notification
                    ]
            }["useNotifications.useCallback[addNotification]"]);
            if (autoClose) {
                timeouts.current[id] = setTimeout({
                    "useNotifications.useCallback[addNotification]": ()=>{
                        removeNotification(id);
                    }
                }["useNotifications.useCallback[addNotification]"], duration);
            }
            return id;
        }
    }["useNotifications.useCallback[addNotification]"], [
        removeNotification
    ]);
    const clearAllNotifications = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useNotifications.useCallback[clearAllNotifications]": ()=>{
            setNotifications([]);
            Object.values(timeouts.current).forEach(clearTimeout);
            timeouts.current = {};
        }
    }["useNotifications.useCallback[clearAllNotifications]"], []);
    // cleanup automático quando hook desmonta
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useNotifications.useEffect": ()=>{
            return ({
                "useNotifications.useEffect": ()=>{
                    Object.values(timeouts.current).forEach(clearTimeout);
                }
            })["useNotifications.useEffect"];
        }
    }["useNotifications.useEffect"], []);
    // Métodos de conveniência
    const notifyError = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useNotifications.useCallback[notifyError]": (title, message, autoClose)=>addNotification("error", title, message, autoClose)
    }["useNotifications.useCallback[notifyError]"], [
        addNotification
    ]);
    const notifySuccess = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useNotifications.useCallback[notifySuccess]": (title, message, autoClose)=>addNotification("success", title, message, autoClose)
    }["useNotifications.useCallback[notifySuccess]"], [
        addNotification
    ]);
    const notifyWarning = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useNotifications.useCallback[notifyWarning]": (title, message, autoClose)=>addNotification("warning", title, message, autoClose)
    }["useNotifications.useCallback[notifyWarning]"], [
        addNotification
    ]);
    const notifyInfo = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useNotifications.useCallback[notifyInfo]": (title, message, autoClose)=>addNotification("info", title, message, autoClose)
    }["useNotifications.useCallback[notifyInfo]"], [
        addNotification
    ]);
    return {
        notifications,
        addNotification,
        removeNotification,
        clearAllNotifications,
        notifyError,
        notifySuccess,
        notifyWarning,
        notifyInfo
    };
}
_s(useNotifications, "tseQq6CbkzzXB5mv8jAms75+g+0=");
const NotificationItem = ({ notification, onRemove })=>{
    _s1();
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useI18n"])();
    const getIcon = ()=>{
        switch(notification.type){
            case "error":
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
                    className: "w-4 h-4 text-red-600"
                }, void 0, false, {
                    fileName: "[project]/app/component/NotificationComponent.tsx",
                    lineNumber: 125,
                    columnNumber: 16
                }, ("TURBOPACK compile-time value", void 0));
            case "success":
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                    className: "w-4 h-4 text-green-600"
                }, void 0, false, {
                    fileName: "[project]/app/component/NotificationComponent.tsx",
                    lineNumber: 127,
                    columnNumber: 16
                }, ("TURBOPACK compile-time value", void 0));
            case "warning":
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
                    className: "w-4 h-4 text-amber-600"
                }, void 0, false, {
                    fileName: "[project]/app/component/NotificationComponent.tsx",
                    lineNumber: 129,
                    columnNumber: 16
                }, ("TURBOPACK compile-time value", void 0));
            case "info":
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$info$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Info$3e$__["Info"], {
                    className: "w-4 h-4 text-blue-600"
                }, void 0, false, {
                    fileName: "[project]/app/component/NotificationComponent.tsx",
                    lineNumber: 131,
                    columnNumber: 16
                }, ("TURBOPACK compile-time value", void 0));
        }
    };
    const getStyles = ()=>{
        switch(notification.type){
            case "error":
                return "bg-red-50 border-red-200 text-red-800";
            case "success":
                return "bg-green-50 border-green-200 text-green-800";
            case "warning":
                return "bg-amber-50 border-amber-200 text-amber-800";
            case "info":
                return "bg-blue-50 border-blue-200 text-blue-800";
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `border rounded-lg p-3 shadow-sm ${getStyles()} transition-all duration-300 animate-in slide-in-from-right-5 fade-in zoom-in-95`,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-start gap-3",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex-shrink-0 mt-0.5 bg-white p-1 rounded-full shadow-sm",
                    children: getIcon()
                }, void 0, false, {
                    fileName: "[project]/app/component/NotificationComponent.tsx",
                    lineNumber: 153,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex-1 min-w-0",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                            className: "text-sm font-bold tracking-tight",
                            children: notification.title
                        }, void 0, false, {
                            fileName: "[project]/app/component/NotificationComponent.tsx",
                            lineNumber: 157,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-xs mt-1 font-medium opacity-90 leading-relaxed",
                            children: notification.message
                        }, void 0, false, {
                            fileName: "[project]/app/component/NotificationComponent.tsx",
                            lineNumber: 158,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/component/NotificationComponent.tsx",
                    lineNumber: 156,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: ()=>onRemove(notification.id),
                    className: "flex-shrink-0 p-1.5 hover:bg-black/5 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-black/10",
                    title: t("actions.close") || "Fechar",
                    "aria-label": t("actions.close") || "Fechar",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                        className: "w-4 h-4"
                    }, void 0, false, {
                        fileName: "[project]/app/component/NotificationComponent.tsx",
                        lineNumber: 168,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                }, void 0, false, {
                    fileName: "[project]/app/component/NotificationComponent.tsx",
                    lineNumber: 162,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/app/component/NotificationComponent.tsx",
            lineNumber: 152,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/app/component/NotificationComponent.tsx",
        lineNumber: 149,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s1(NotificationItem, "82N5KF9nLzZ6+2WH7KIjzIXRkLw=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useI18n"]
    ];
});
_c = NotificationItem;
const NotificationContainer = ({ notifications, onRemove, onClearAll, className = "", maxHeight = "max-h-48", showHeader = true })=>{
    _s2();
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useI18n"])();
    if (notifications.length === 0) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `space-y-3 ${className}`,
        children: [
            showHeader && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                        className: "text-sm font-bold text-gray-900",
                        children: [
                            t("notifications.title") || "Notificações",
                            " (",
                            notifications.length,
                            ")"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/component/NotificationComponent.tsx",
                        lineNumber: 200,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    notifications.length > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: onClearAll,
                        className: "text-xs font-semibold text-gray-500 hover:text-red-600 transition-colors",
                        children: t("actions.clearAll") || "Limpar todas"
                    }, void 0, false, {
                        fileName: "[project]/app/component/NotificationComponent.tsx",
                        lineNumber: 204,
                        columnNumber: 13
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/app/component/NotificationComponent.tsx",
                lineNumber: 199,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `space-y-2 ${maxHeight} overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-gray-200`,
                children: notifications.map((notification)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(NotificationItem, {
                        notification: notification,
                        onRemove: onRemove
                    }, notification.id, false, {
                        fileName: "[project]/app/component/NotificationComponent.tsx",
                        lineNumber: 215,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)))
            }, void 0, false, {
                fileName: "[project]/app/component/NotificationComponent.tsx",
                lineNumber: 213,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/app/component/NotificationComponent.tsx",
        lineNumber: 197,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s2(NotificationContainer, "82N5KF9nLzZ6+2WH7KIjzIXRkLw=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useI18n"]
    ];
});
_c1 = NotificationContainer;
const NotificationSystem = ({ notifications, onRemove, onClearAll, className = "", maxHeight = "max-h-48", showHeader = true, position = "inline" })=>{
    if (notifications.length === 0) return null;
    const containerClasses = `
    ${position === "top" ? "fixed top-4 right-4 z-[9999] w-80 sm:w-96" : ""}
    ${position === "bottom" ? "fixed bottom-4 right-4 z-[9999] w-80 sm:w-96" : ""}
    ${position === "inline" ? "" : ""}
    ${className}
  `;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(NotificationContainer, {
        notifications: notifications,
        onRemove: onRemove,
        onClearAll: onClearAll,
        className: containerClasses,
        maxHeight: maxHeight,
        showHeader: showHeader
    }, void 0, false, {
        fileName: "[project]/app/component/NotificationComponent.tsx",
        lineNumber: 252,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_c2 = NotificationSystem;
;
const __TURBOPACK__default__export__ = NotificationSystem;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "NotificationItem");
__turbopack_context__.k.register(_c1, "NotificationContainer");
__turbopack_context__.k.register(_c2, "NotificationSystem");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/component/query-builder-component.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/search.js [app-client] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/plus.js [app-client] (ecmascript) <export default as Plus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/play.js [app-client] (ecmascript) <export default as Play>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/chevron-down.js [app-client] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$FiltroCondicaoItem$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/component/FiltroCondicaoItem.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$JoinOptions$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/component/JoinOptions.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$OrderByOptions$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/component/OrderByOptions.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$BuildQueryComponent$2f$TableSelectModal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/component/BuildQueryComponent/TableSelectModal.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$localStoreUse$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/hook/localStoreUse.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$BuildQueryComponent$2f$useGenerateSQL$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/component/BuildQueryComponent/useGenerateSQL.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$BuildQueryComponent$2f$onExecuteQuery$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/component/BuildQueryComponent/onExecuteQuery.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$BuildQueryComponent$2f$headerQueryBuild$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/component/BuildQueryComponent/headerQueryBuild.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$NotificationComponent$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/component/NotificationComponent.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$query_build_util$2f$validateColumnExistence$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/util/query_build_util/validateColumnExistence.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/context/I18nContext.tsx [app-client] (ecmascript)"); // 🔹 Importado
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
const QueryBuilder = ({ columns = [], onExecuteQuery, setAliasTables, aliasTables, title, isExecuting = false, maxConditions = 25, showLogicalOperators = true, className = "", table_list, setTable_list, select, setSelect, removerCacheLocalStorage })=>{
    _s();
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useI18n"])(); // 🔹 Instanciado
    // ---------------- STATES ----------------
    const [conditions, setConditions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$localStoreUse$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("query_conditions", []);
    const [orderBy, setOrderBy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$localStoreUse$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("query_orderby", columns.length && columns[0].colunas.length ? [
        {
            column: `${columns[0].table_name}.${columns[0].colunas[0].nome}`,
            direction: "ASC"
        }
    ] : []);
    const [advancedConditions, setAdvancedConditions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$localStoreUse$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("query_joins", {});
    const [distinctList, setDistinctList] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$localStoreUse$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("query_distinct", {
        useDistinct: false,
        distinct_columns: []
    });
    const [hydrated, setHydrated] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showPreview, setShowPreview] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showTableModal, setShowTableModal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showAdvancedOptions, setShowAdvancedOptions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isMobile, setIsMobile] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // ---------------- DERIVED ----------------
    const lengthCondition = conditions.length;
    const validConditionsCount = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "QueryBuilder.useMemo[validConditionsCount]": ()=>conditions.filter({
                "QueryBuilder.useMemo[validConditionsCount]": (c)=>c.column && (c.value?.toString().trim() || c.operator === "IS NULL" || c.operator === "IS NOT NULL")
            }["QueryBuilder.useMemo[validConditionsCount]"]).length
    }["QueryBuilder.useMemo[validConditionsCount]"], [
        conditions
    ]);
    const sqlPreview = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$BuildQueryComponent$2f$useGenerateSQL$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGenerateSQL"])({
        columns,
        select,
        distinctList,
        table_list,
        advancedConditions,
        conditions,
        orderBy
    });
    const { notifications, addNotification, removeNotification, clearAllNotifications } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$NotificationComponent$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useNotifications"])();
    const { executeQuery } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$BuildQueryComponent$2f$onExecuteQuery$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExecuteQuery"])({
        conditions,
        distinctList,
        onExecuteQuery,
        orderBy,
        aliasTables,
        table_list,
        select,
        setSelect,
        columns,
        advancedConditions,
        setAdvancedConditions
    });
    // ---------------- EFFECTS ----------------
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "QueryBuilder.useEffect": ()=>{
            const checkMobile = {
                "QueryBuilder.useEffect.checkMobile": ()=>setIsMobile(window.innerWidth < 768)
            }["QueryBuilder.useEffect.checkMobile"];
            checkMobile();
            window.addEventListener("resize", checkMobile);
            return ({
                "QueryBuilder.useEffect": ()=>window.removeEventListener("resize", checkMobile)
            })["QueryBuilder.useEffect"];
        }
    }["QueryBuilder.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "QueryBuilder.useEffect": ()=>{
            setHydrated(true);
        }
    }["QueryBuilder.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "QueryBuilder.useEffect": ()=>{
            if (!hydrated || !table_list.length) return;
            // 🔹 Validar condições simples
            setConditions({
                "QueryBuilder.useEffect": (prevConditions)=>{
                    if (!prevConditions.length) return prevConditions;
                    const validConditions = prevConditions.filter({
                        "QueryBuilder.useEffect.validConditions": (condition)=>{
                            const tableExists = table_list.includes(condition.table_name_fil);
                            if (!tableExists) return false;
                            const table = columns.find({
                                "QueryBuilder.useEffect.validConditions.table": (col)=>col.table_name === condition.table_name_fil
                            }["QueryBuilder.useEffect.validConditions.table"]);
                            const columnExists = table?.colunas.some({
                                "QueryBuilder.useEffect.validConditions": (col)=>col.nome === condition.column
                            }["QueryBuilder.useEffect.validConditions"]);
                            return columnExists;
                        }
                    }["QueryBuilder.useEffect.validConditions"]);
                    if (validConditions.length !== prevConditions.length) {
                        const removedCount = prevConditions.length - validConditions.length;
                        if (removedCount > 0) {
                            addNotification("info", t("builder.conditionsUpdated") || "Condições Atualizadas", (t("builder.invalidConditionsRemoved") || "{{count}} condição(ões) inválida(s) removida(s).").replace("{{count}}", String(removedCount)));
                        }
                        return validConditions;
                    }
                    return prevConditions;
                }
            }["QueryBuilder.useEffect"]);
            // 🔹 Validar ORDER BY
            setOrderBy({
                "QueryBuilder.useEffect": (prevOrder)=>{
                    if (!prevOrder.length) return prevOrder;
                    const validorder = prevOrder.filter({
                        "QueryBuilder.useEffect.validorder": (order)=>{
                            const [tableName, columnName] = order.column.split(".");
                            const tableExists = table_list.includes(tableName);
                            if (!tableExists) return false;
                            const table = columns.find({
                                "QueryBuilder.useEffect.validorder.table": (col)=>col.table_name === tableName
                            }["QueryBuilder.useEffect.validorder.table"]);
                            const columnExists = table?.colunas.some({
                                "QueryBuilder.useEffect.validorder": (col)=>col.nome === columnName
                            }["QueryBuilder.useEffect.validorder"]);
                            return columnExists;
                        }
                    }["QueryBuilder.useEffect.validorder"]);
                    if (validorder.length !== prevOrder.length) {
                        const removedCount = prevOrder.length - validorder.length;
                        if (removedCount > 0) {
                            addNotification("info", t("builder.conditionsUpdated") || "Condições Atualizadas", (t("builder.invalidOrderRemoved") || "{{count}} ordenação(ões) inválida(s) removida(s).").replace("{{count}}", String(removedCount)));
                        }
                        return validorder;
                    }
                    return prevOrder;
                }
            }["QueryBuilder.useEffect"]);
        }
    }["QueryBuilder.useEffect"], [
        columns,
        table_list,
        setConditions,
        hydrated,
        addNotification,
        setOrderBy,
        t
    ]);
    // Validar joins quando as tabelas mudam
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "QueryBuilder.useEffect": ()=>{
            if (!hydrated || !table_list.length) return;
            setAdvancedConditions({
                "QueryBuilder.useEffect": (prevCond)=>{
                    const { newCond, removedJoins, changed } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$query_build_util$2f$validateColumnExistence$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sanitizeAdvancedConditions"])(prevCond, columns, table_list[0], table_list);
                    if (removedJoins.length > 0) {
                        addNotification("info", t("builder.joinsRemoved") || "JOINs Removidos", `${t("builder.joinsRemovedDesc") || "Os seguintes JOINs foram removidos:"} ${removedJoins.join(", ")}.`);
                    }
                    return changed ? newCond : prevCond;
                }
            }["QueryBuilder.useEffect"]);
        }
    }["QueryBuilder.useEffect"], [
        table_list,
        setAdvancedConditions,
        hydrated,
        addNotification,
        columns,
        t
    ]);
    // ---------------- HANDLERS ----------------
    const addCondition = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "QueryBuilder.useCallback[addCondition]": ()=>{
            if (lengthCondition >= maxConditions) {
                addNotification("warning", t("builder.limitReached") || "Limite Atingido", t("builder.limitMessage") || `Máximo de ${maxConditions} condições permitidas.`);
                return;
            }
            if (!columns.length || !columns[0]?.colunas?.length) {
                addNotification("error", t("builder.noColumns") || "Sem Colunas", t("builder.noColumnsMessage") || "Não há colunas disponíveis para adicionar condição.");
                return;
            }
            const table = columns[0];
            const col = table.colunas[0];
            const newCondition = {
                table_name_fil: table.table_name,
                column: col.nome,
                operator: "=",
                value: "",
                logicalOperator: lengthCondition > 0 ? "AND" : undefined,
                column_type: col.tipo,
                length: col.length || 10,
                is_nullable: col.is_nullable
            };
            setConditions({
                "QueryBuilder.useCallback[addCondition]": (prev)=>[
                        ...prev,
                        newCondition
                    ]
            }["QueryBuilder.useCallback[addCondition]"]);
            addNotification("success", t("builder.conditionAdded") || "Condição Adicionada", t("builder.conditionAddedMessage") || "Nova condição de filtro adicionada.");
        }
    }["QueryBuilder.useCallback[addCondition]"], [
        columns,
        lengthCondition,
        maxConditions,
        setConditions,
        addNotification,
        t
    ]);
    const updateCondition = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "QueryBuilder.useCallback[updateCondition]": (index, field, value)=>{
            setConditions({
                "QueryBuilder.useCallback[updateCondition]": (prevConditions)=>prevConditions.map({
                        "QueryBuilder.useCallback[updateCondition]": (condition, i)=>{
                            if (i !== index) return condition;
                            let updatedCondition = {
                                ...condition,
                                [field]: value
                            };
                            if (field === "table_name_fil" || field === "column") {
                                const targetTableName = field === "table_name_fil" ? value : condition.table_name_fil;
                                const targetColumnName = field === "column" ? value : condition.column;
                                const table = columns.find({
                                    "QueryBuilder.useCallback[updateCondition].table": (t)=>t.table_name === targetTableName
                                }["QueryBuilder.useCallback[updateCondition].table"]);
                                const columnMeta = table?.colunas.find({
                                    "QueryBuilder.useCallback[updateCondition]": (c)=>c.nome === targetColumnName
                                }["QueryBuilder.useCallback[updateCondition]"]);
                                if (columnMeta) {
                                    updatedCondition = {
                                        ...updatedCondition,
                                        column_type: columnMeta.tipo,
                                        length: columnMeta.length || 10,
                                        is_nullable: columnMeta.is_nullable
                                    };
                                }
                            }
                            if (field === "operator" && (value === "IS NULL" || value === "IS NOT NULL")) {
                                updatedCondition.value = "null";
                            }
                            if (condition.operator && (condition.operator === "IS NULL" || condition.operator === "IS NOT NULL") && field === "operator" && !(value === "IS NULL" || value === "IS NOT NULL")) {
                                updatedCondition.value = "";
                            }
                            return updatedCondition;
                        }
                    }["QueryBuilder.useCallback[updateCondition]"])
            }["QueryBuilder.useCallback[updateCondition]"]);
        }
    }["QueryBuilder.useCallback[updateCondition]"], [
        columns,
        setConditions
    ]);
    const removeCondition = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "QueryBuilder.useCallback[removeCondition]": (index)=>{
            setConditions({
                "QueryBuilder.useCallback[removeCondition]": (prevConditions)=>{
                    const updated = prevConditions.filter({
                        "QueryBuilder.useCallback[removeCondition].updated": (_, i)=>i !== index
                    }["QueryBuilder.useCallback[removeCondition].updated"]);
                    if (updated.length > 0 && updated[0].logicalOperator) {
                        updated[0] = {
                            ...updated[0],
                            logicalOperator: undefined
                        };
                    }
                    return updated;
                }
            }["QueryBuilder.useCallback[removeCondition]"]);
            addNotification("info", t("builder.conditionRemoved") || "Condição Removida", t("builder.conditionRemovedMessage") || "Condição de filtro removida.");
        }
    }["QueryBuilder.useCallback[removeCondition]"], [
        setConditions,
        addNotification,
        t
    ]);
    const onBaseTableChange = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "QueryBuilder.useCallback[onBaseTableChange]": (newBaseTable)=>{
            if (newBaseTable === table_list[0]) {
                addNotification("info", t("builder.tableUnchanged") || "Tabela Base Inalterada", `"${newBaseTable}" já é a tabela base atual.`);
                return;
            }
            if (!table_list.includes(newBaseTable)) {
                addNotification("error", t("builder.tableNotFound") || "Tabela Não Encontrada", `A tabela "${newBaseTable}" não existe na lista.`);
                return;
            }
            const newTableOrder = [
                newBaseTable,
                ...table_list.filter({
                    "QueryBuilder.useCallback[onBaseTableChange]": (table)=>table !== newBaseTable
                }["QueryBuilder.useCallback[onBaseTableChange]"])
            ];
            setTable_list(newTableOrder);
            addNotification("success", t("builder.tableChanged") || "Tabela Base Alterada", `Tabela base alterada para "${newBaseTable}".`);
        }
    }["QueryBuilder.useCallback[onBaseTableChange]"], [
        table_list,
        setTable_list,
        addNotification,
        t
    ]);
    const clearAllConditions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "QueryBuilder.useCallback[clearAllConditions]": ()=>{
            setConditions([]);
            addNotification("info", t("builder.conditionsCleared") || "Condições Limpas", t("builder.conditionsClearedMessage") || "Todas as condições foram removidas.");
        }
    }["QueryBuilder.useCallback[clearAllConditions]"], [
        setConditions,
        addNotification,
        t
    ]);
    const clearCache = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "QueryBuilder.useCallback[clearCache]": ()=>{
            setConditions([]);
            setAdvancedConditions({});
            setSelect([]);
            setDistinctList({
                useDistinct: false,
                distinct_columns: []
            });
            removerCacheLocalStorage?.();
            addNotification("success", t("builder.cacheCleared") || "Cache Limpo", t("builder.cacheClearedMessage") || "Todas as configurações resetadas.");
        }
    }["QueryBuilder.useCallback[clearCache]"], [
        setConditions,
        setSelect,
        setAdvancedConditions,
        setDistinctList,
        removerCacheLocalStorage,
        addNotification,
        t
    ]);
    // ---------------- RENDER ----------------
    if (!hydrated) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: `bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6 ${className}`,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-center py-8",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"
                    }, void 0, false, {
                        fileName: "[project]/app/component/query-builder-component.tsx",
                        lineNumber: 338,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "ml-2 text-gray-600 font-medium",
                        children: t("common.loading") || "Carregando..."
                    }, void 0, false, {
                        fileName: "[project]/app/component/query-builder-component.tsx",
                        lineNumber: 339,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/app/component/query-builder-component.tsx",
                lineNumber: 337,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0))
        }, void 0, false, {
            fileName: "[project]/app/component/query-builder-component.tsx",
            lineNumber: 336,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0));
    }
    if (columns.length === 0) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: `bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6 ${className}`,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-center py-10 text-gray-500",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                        className: "w-12 h-12 text-gray-300 mx-auto mb-3"
                    }, void 0, false, {
                        fileName: "[project]/app/component/query-builder-component.tsx",
                        lineNumber: 349,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                        className: "text-lg font-bold text-gray-900 mb-1",
                        children: t("builder.noColumnsAvailable") || "Nenhuma coluna disponível"
                    }, void 0, false, {
                        fileName: "[project]/app/component/query-builder-component.tsx",
                        lineNumber: 350,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-sm font-medium text-gray-500",
                        children: t("builder.noColumnsHint") || "Configure as tabelas e colunas para começar."
                    }, void 0, false, {
                        fileName: "[project]/app/component/query-builder-component.tsx",
                        lineNumber: 351,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/app/component/query-builder-component.tsx",
                lineNumber: 348,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0))
        }, void 0, false, {
            fileName: "[project]/app/component/query-builder-component.tsx",
            lineNumber: 347,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0));
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden ${className}`,
        "aria-label": "Query Builder",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$BuildQueryComponent$2f$headerQueryBuild$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                title: title || t("builder.title") || "Construtor de Consultas",
                lengthCondition: conditions.length,
                maxConditions: maxConditions,
                conditions: conditions,
                select: select,
                showPreview: showPreview,
                setShowPreview: setShowPreview,
                setShowTableModal: setShowTableModal,
                addCondition: addCondition,
                clearAllConditions: clearAllConditions,
                LimparCacheLocalStorage: clearCache
            }, void 0, false, {
                fileName: "[project]/app/component/query-builder-component.tsx",
                lineNumber: 360,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            notifications.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "border-b border-gray-100 bg-gray-50/50",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "p-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center justify-between mb-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                    className: "text-sm font-bold text-gray-700",
                                    children: [
                                        t("builder.notifications") || "Notificações",
                                        " (",
                                        notifications.length,
                                        ")"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/component/query-builder-component.tsx",
                                    lineNumber: 379,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                notifications.length > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: clearAllNotifications,
                                    className: "text-xs font-semibold text-gray-500 hover:text-red-600 transition-colors",
                                    children: t("actions.clearAll") || "Limpar todas"
                                }, void 0, false, {
                                    fileName: "[project]/app/component/query-builder-component.tsx",
                                    lineNumber: 383,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/component/query-builder-component.tsx",
                            lineNumber: 378,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-2 max-h-48 overflow-y-auto pr-1",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$NotificationComponent$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                notifications: notifications,
                                onRemove: removeNotification,
                                onClearAll: clearAllNotifications,
                                position: "inline",
                                showHeader: false,
                                maxHeight: "max-h-48"
                            }, void 0, false, {
                                fileName: "[project]/app/component/query-builder-component.tsx",
                                lineNumber: 389,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/app/component/query-builder-component.tsx",
                            lineNumber: 388,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/component/query-builder-component.tsx",
                    lineNumber: 377,
                    columnNumber: 11
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/app/component/query-builder-component.tsx",
                lineNumber: 376,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0)),
            showTableModal && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$BuildQueryComponent$2f$TableSelectModal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TableSelectModal"], {
                allTables: [
                    ...new Set(columns.flatMap((s)=>s.colunas.map((c)=>`${s.table_name}.${c.nome}`)))
                ],
                initialAliases: aliasTables,
                selected: select,
                onClose: ()=>setShowTableModal(false),
                onSave: (items, useDistinct, cols, aliases)=>{
                    setSelect(items || []);
                    setDistinctList({
                        useDistinct: !!useDistinct,
                        distinct_columns: cols || []
                    });
                    setAliasTables(aliases || {});
                    addNotification("success", t("builder.columnsUpdated") || "Colunas Atualizadas", `${items?.length || 0} coluna(s) selecionada(s).`);
                }
            }, void 0, false, {
                fileName: "[project]/app/component/query-builder-component.tsx",
                lineNumber: 404,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0)),
            showPreview && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-gray-50 border-b border-gray-200 p-4",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bg-gray-900 text-blue-300 p-4 rounded-xl font-mono text-xs sm:text-sm overflow-x-auto shadow-inner border border-gray-800",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center justify-between text-gray-500 mb-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-bold tracking-wider uppercase text-[10px]",
                                    children: "-- SQL Preview"
                                }, void 0, false, {
                                    fileName: "[project]/app/component/query-builder-component.tsx",
                                    lineNumber: 423,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>{
                                        navigator.clipboard.writeText(sqlPreview);
                                        addNotification("success", t("builder.sqlCopied") || "SQL Copiado", t("builder.sqlCopiedMessage") || "Consulta SQL copiada.");
                                    },
                                    className: "px-3 py-1 text-xs font-bold bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white rounded-md transition-colors border border-gray-700",
                                    children: t("actions.copy") || "Copiar"
                                }, void 0, false, {
                                    fileName: "[project]/app/component/query-builder-component.tsx",
                                    lineNumber: 424,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/component/query-builder-component.tsx",
                            lineNumber: 422,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("pre", {
                            className: "whitespace-pre-wrap leading-relaxed",
                            children: sqlPreview || t("builder.noValidCondition") || "-- Nenhuma condição válida"
                        }, void 0, false, {
                            fileName: "[project]/app/component/query-builder-component.tsx",
                            lineNumber: 434,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/component/query-builder-component.tsx",
                    lineNumber: 421,
                    columnNumber: 11
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/app/component/query-builder-component.tsx",
                lineNumber: 420,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "p-4 lg:p-6 space-y-6",
                children: [
                    lengthCondition === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-center py-10 sm:py-14 border-2 border-dashed border-gray-200 rounded-2xl bg-gray-50/50",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "w-14 h-14 bg-white border border-gray-200 shadow-sm rounded-full flex items-center justify-center mx-auto mb-4",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                    className: "w-6 h-6 text-blue-500"
                                }, void 0, false, {
                                    fileName: "[project]/app/component/query-builder-component.tsx",
                                    lineNumber: 444,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/app/component/query-builder-component.tsx",
                                lineNumber: 443,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                className: "text-lg font-bold text-gray-900 mb-2",
                                children: t("builder.noConditionAdded") || "Nenhuma condição adicionada"
                            }, void 0, false, {
                                fileName: "[project]/app/component/query-builder-component.tsx",
                                lineNumber: 446,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm text-gray-500 mb-6 max-w-md mx-auto font-medium",
                                children: t("builder.noConditionHint") || "Clique em 'Adicionar' para criar condições de filtro e refinar seus resultados."
                            }, void 0, false, {
                                fileName: "[project]/app/component/query-builder-component.tsx",
                                lineNumber: 447,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: addCondition,
                                disabled: !columns.length || !columns[0]?.colunas?.length,
                                className: "px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 mx-auto font-semibold transition-colors",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                                        className: "w-4 h-4"
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/query-builder-component.tsx",
                                        lineNumber: 455,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    t("builder.addFirstCondition") || "Adicionar Primeira Condição"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/component/query-builder-component.tsx",
                                lineNumber: 450,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/component/query-builder-component.tsx",
                        lineNumber: 442,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-4 max-h-64 sm:max-h-80 lg:max-h-[400px] overflow-y-auto pr-2",
                        children: conditions.map((condition, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$FiltroCondicaoItem$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                index: index,
                                condition: condition,
                                columns: columns,
                                showLogicalOperator: showLogicalOperators && index > 0,
                                updateCondition: updateCondition,
                                removeCondition: removeCondition
                            }, `condition-${index}-${condition.table_name_fil}-${condition.column}`, false, {
                                fileName: "[project]/app/component/query-builder-component.tsx",
                                lineNumber: 462,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0)))
                    }, void 0, false, {
                        fileName: "[project]/app/component/query-builder-component.tsx",
                        lineNumber: 460,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-4 pt-2",
                        children: [
                            isMobile && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setShowAdvancedOptions(!showAdvancedOptions),
                                className: "w-full flex items-center justify-between p-3.5 bg-gray-50 border border-gray-200 rounded-xl text-sm font-bold text-gray-700 hover:bg-gray-100 transition-colors shadow-sm",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: t("builder.advancedOptions") || "Opções Avançadas"
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/query-builder-component.tsx",
                                        lineNumber: 482,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                        className: `w-4 h-4 transition-transform ${showAdvancedOptions ? "rotate-180" : ""}`
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/query-builder-component.tsx",
                                        lineNumber: 483,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/component/query-builder-component.tsx",
                                lineNumber: 478,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `${isMobile && !showAdvancedOptions ? "hidden" : "block"} space-y-4`,
                                children: [
                                    columns.length > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "border border-gray-200 p-4 sm:p-5 rounded-xl bg-gray-50 shadow-sm",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-xs font-bold uppercase tracking-wider text-gray-500 mb-3",
                                                children: t("builder.configureJoins") || "Configurar junções (JOINs)"
                                            }, void 0, false, {
                                                fileName: "[project]/app/component/query-builder-component.tsx",
                                                lineNumber: 491,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "bg-white p-1 rounded-lg border border-gray-200 overflow-x-auto shadow-sm",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$JoinOptions$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["JoinOptions"], {
                                                    advancedConditions: advancedConditions,
                                                    setAdvancedConditions: setAdvancedConditions,
                                                    columns: columns,
                                                    addNotification: addNotification,
                                                    table_list: table_list,
                                                    onBaseTableChange: onBaseTableChange
                                                }, void 0, false, {
                                                    fileName: "[project]/app/component/query-builder-component.tsx",
                                                    lineNumber: 495,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0))
                                            }, void 0, false, {
                                                fileName: "[project]/app/component/query-builder-component.tsx",
                                                lineNumber: 494,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/component/query-builder-component.tsx",
                                        lineNumber: 490,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "border border-gray-200 p-4 sm:p-5 rounded-xl bg-gray-50 shadow-sm",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-xs font-bold uppercase tracking-wider text-gray-500 mb-3",
                                                children: t("builder.configureOrderBy") || "Ordenação dos resultados"
                                            }, void 0, false, {
                                                fileName: "[project]/app/component/query-builder-component.tsx",
                                                lineNumber: 508,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "bg-white p-1 rounded-lg border border-gray-200 overflow-x-auto shadow-sm",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$OrderByOptions$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["OrderByOptions"], {
                                                    columns: columns,
                                                    orderBy: orderBy,
                                                    setOrderBy: setOrderBy
                                                }, void 0, false, {
                                                    fileName: "[project]/app/component/query-builder-component.tsx",
                                                    lineNumber: 512,
                                                    columnNumber: 17
                                                }, ("TURBOPACK compile-time value", void 0))
                                            }, void 0, false, {
                                                fileName: "[project]/app/component/query-builder-component.tsx",
                                                lineNumber: 511,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/component/query-builder-component.tsx",
                                        lineNumber: 507,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/component/query-builder-component.tsx",
                                lineNumber: 487,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/component/query-builder-component.tsx",
                        lineNumber: 476,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/app/component/query-builder-component.tsx",
                lineNumber: 440,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "border-t border-gray-200 bg-gray-50 p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col sm:flex-row items-center gap-4 flex-1",
                        children: [
                            lengthCondition > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-sm font-medium text-gray-600 bg-white px-3 py-1.5 rounded-lg border border-gray-200 shadow-sm",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-bold text-gray-900",
                                        children: validConditionsCount
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/query-builder-component.tsx",
                                        lineNumber: 524,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    " ",
                                    t("common.of") || "de",
                                    " ",
                                    lengthCondition,
                                    " ",
                                    t("builder.validConditions") || "condição(ões) válida(s)"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/component/query-builder-component.tsx",
                                lineNumber: 523,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            table_list.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-sm font-medium text-gray-600 bg-white px-3 py-1.5 rounded-lg border border-gray-200 shadow-sm",
                                children: [
                                    t("builder.baseTable") || "Tabela base",
                                    ": ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        className: "text-blue-600 ml-1",
                                        children: table_list[0]
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/query-builder-component.tsx",
                                        lineNumber: 529,
                                        columnNumber: 58
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/component/query-builder-component.tsx",
                                lineNumber: 528,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/component/query-builder-component.tsx",
                        lineNumber: 521,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: executeQuery,
                        disabled: isExecuting,
                        className: "w-full sm:w-auto px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 font-bold text-sm transition-colors shadow-sm focus:ring-2 focus:ring-blue-500/50",
                        children: isExecuting ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"
                                }, void 0, false, {
                                    fileName: "[project]/app/component/query-builder-component.tsx",
                                    lineNumber: 542,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                t("builder.executing") || "Executando..."
                            ]
                        }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__["Play"], {
                                    className: "w-4 h-4"
                                }, void 0, false, {
                                    fileName: "[project]/app/component/query-builder-component.tsx",
                                    lineNumber: 547,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                t("builder.executeQuery") || "Executar Consulta",
                                validConditionsCount > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "bg-blue-500 text-white text-[10px] px-1.5 py-0.5 rounded-md ml-1 font-mono",
                                    children: validConditionsCount
                                }, void 0, false, {
                                    fileName: "[project]/app/component/query-builder-component.tsx",
                                    lineNumber: 550,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true)
                    }, void 0, false, {
                        fileName: "[project]/app/component/query-builder-component.tsx",
                        lineNumber: 535,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/app/component/query-builder-component.tsx",
                lineNumber: 520,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/app/component/query-builder-component.tsx",
        lineNumber: 358,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(QueryBuilder, "NBt73VxfGgJigrGRPvA7WHDVLGw=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useI18n"],
        __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$localStoreUse$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$localStoreUse$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$localStoreUse$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$localStoreUse$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$BuildQueryComponent$2f$useGenerateSQL$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGenerateSQL"],
        __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$NotificationComponent$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useNotifications"],
        __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$BuildQueryComponent$2f$onExecuteQuery$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExecuteQuery"]
    ];
});
_c = QueryBuilder;
const __TURBOPACK__default__export__ = /*#__PURE__*/ _c1 = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].memo(QueryBuilder);
var _c, _c1;
__turbopack_context__.k.register(_c, "QueryBuilder");
__turbopack_context__.k.register(_c1, "%default%");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/component/ScrollableTable.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ScrollableTable
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$ResultadosQueryComponent$2f$HeaderControls$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/component/ResultadosQueryComponent/HeaderControls.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$ResultadosQueryComponent$2f$VirtualizedHeader$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/component/ResultadosQueryComponent/VirtualizedHeader.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$ResultadosQueryComponent$2f$VirtualizedRow$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/component/ResultadosQueryComponent/VirtualizedRow.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/context/I18nContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/search.js [app-client] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/loader-circle.js [app-client] (ecmascript) <export default as Loader2>");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
function ScrollableTable({ columns, headers, queryResults, totalFromDb, onLoadMore, handleRowClick, selectedItems, isSelectionMode = false, selectAll }) {
    _s();
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useI18n"])();
    const scrollRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const containerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const isLoadingRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const scrollTimerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [isMobile, setIsMobile] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [hoveredRow, setHoveredRow] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [scrollTop, setScrollTop] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [search, setSearch] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [sortColumn, setSortColumn] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [sortDirection, setSortDirection] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("asc");
    const [hiddenColumns, setHiddenColumns] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(new Set());
    const [showColumnManager, setShowColumnManager] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const ROW_HEIGHT = 60;
    const OVERSCAN = 10;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ScrollableTable.useEffect": ()=>{
            const checkMobile = {
                "ScrollableTable.useEffect.checkMobile": ()=>{
                    const mobile = window.innerWidth < 768;
                    setIsMobile({
                        "ScrollableTable.useEffect.checkMobile": (prev)=>prev !== mobile ? mobile : prev
                    }["ScrollableTable.useEffect.checkMobile"]);
                }
            }["ScrollableTable.useEffect.checkMobile"];
            checkMobile();
            const resizeHandler = {
                "ScrollableTable.useEffect.resizeHandler": ()=>requestAnimationFrame(checkMobile)
            }["ScrollableTable.useEffect.resizeHandler"];
            window.addEventListener('resize', resizeHandler);
            return ({
                "ScrollableTable.useEffect": ()=>window.removeEventListener('resize', resizeHandler)
            })["ScrollableTable.useEffect"];
        }
    }["ScrollableTable.useEffect"], []);
    const visibleColumns = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ScrollableTable.useMemo[visibleColumns]": ()=>columns.filter({
                "ScrollableTable.useMemo[visibleColumns]": (col)=>!hiddenColumns.has(col)
            }["ScrollableTable.useMemo[visibleColumns]"])
    }["ScrollableTable.useMemo[visibleColumns]"], [
        columns,
        hiddenColumns
    ]);
    const [debouncedSearch, setDebouncedSearch] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ScrollableTable.useEffect": ()=>{
            const timer = setTimeout({
                "ScrollableTable.useEffect.timer": ()=>{
                    setDebouncedSearch(search);
                }
            }["ScrollableTable.useEffect.timer"], 300);
            return ({
                "ScrollableTable.useEffect": ()=>clearTimeout(timer)
            })["ScrollableTable.useEffect"];
        }
    }["ScrollableTable.useEffect"], [
        search
    ]);
    const processedResults = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ScrollableTable.useMemo[processedResults]": ()=>{
            if (!debouncedSearch.trim() && !sortColumn) {
                return queryResults;
            }
            let rows = queryResults;
            if (debouncedSearch.trim()) {
                const term = debouncedSearch.toLowerCase();
                rows = rows.filter({
                    "ScrollableTable.useMemo[processedResults]": (row)=>{
                        for(let i = 0; i < visibleColumns.length; i++){
                            const column = visibleColumns[i];
                            const value = row[column];
                            if (value != null && String(value).toLowerCase().includes(term)) {
                                return true;
                            }
                        }
                        return false;
                    }
                }["ScrollableTable.useMemo[processedResults]"]);
            }
            if (sortColumn && sortDirection !== "none") {
                rows = rows.slice().sort({
                    "ScrollableTable.useMemo[processedResults]": (a, b)=>{
                        const aVal = a[sortColumn];
                        const bVal = b[sortColumn];
                        if (aVal == null && bVal == null) return 0;
                        if (aVal == null) return 1;
                        if (bVal == null) return -1;
                        if (typeof aVal === 'number' && typeof bVal === 'number') {
                            return sortDirection === "asc" ? aVal - bVal : bVal - aVal;
                        }
                        const strA = String(aVal);
                        const strB = String(bVal);
                        if (sortDirection === "asc") {
                            return strA.localeCompare(strB, 'pt-BR', {
                                numeric: true
                            });
                        } else {
                            return strB.localeCompare(strA, 'pt-BR', {
                                numeric: true
                            });
                        }
                    }
                }["ScrollableTable.useMemo[processedResults]"]);
            }
            return rows;
        }
    }["ScrollableTable.useMemo[processedResults]"], [
        queryResults,
        debouncedSearch,
        sortColumn,
        sortDirection,
        visibleColumns
    ]);
    const { visibleRows, totalHeight } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ScrollableTable.useMemo": ()=>{
            const containerHeight = isMobile ? 400 : 500;
            const visibleCount = Math.ceil(containerHeight / ROW_HEIGHT) + OVERSCAN * 2;
            const startIndex = Math.max(0, Math.floor(scrollTop / ROW_HEIGHT) - OVERSCAN);
            const endIndex = Math.min(processedResults.length, startIndex + visibleCount);
            const visibleRows = [];
            for(let i = startIndex; i < endIndex; i++){
                visibleRows.push({
                    index: i,
                    position: i * ROW_HEIGHT
                });
            }
            return {
                visibleRows,
                totalHeight: processedResults.length * ROW_HEIGHT
            };
        }
    }["ScrollableTable.useMemo"], [
        processedResults,
        scrollTop,
        isMobile
    ]);
    const handleScroll = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ScrollableTable.useCallback[handleScroll]": (e)=>{
            const newScrollTop = e.currentTarget.scrollTop;
            setScrollTop(newScrollTop);
            if (scrollTimerRef.current) {
                clearTimeout(scrollTimerRef.current);
            }
            scrollTimerRef.current = setTimeout({
                "ScrollableTable.useCallback[handleScroll]": ()=>{
                    const el = scrollRef.current;
                    if (!el || isLoadingRef.current || debouncedSearch.length > 0) return;
                    const { scrollTop, clientHeight, scrollHeight } = el;
                    const nearBottom = scrollTop + clientHeight >= scrollHeight - 100;
                    if (nearBottom && queryResults.length < totalFromDb) {
                        isLoadingRef.current = true;
                        onLoadMore();
                        setTimeout({
                            "ScrollableTable.useCallback[handleScroll]": ()=>{
                                isLoadingRef.current = false;
                            }
                        }["ScrollableTable.useCallback[handleScroll]"], 300);
                    }
                }
            }["ScrollableTable.useCallback[handleScroll]"], 50);
        }
    }["ScrollableTable.useCallback[handleScroll]"], [
        onLoadMore,
        queryResults.length,
        totalFromDb,
        debouncedSearch.length
    ]);
    const toggleSort = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ScrollableTable.useCallback[toggleSort]": (col)=>{
            if (sortColumn === col) {
                if (sortDirection === "asc") {
                    setSortDirection("desc");
                } else if (sortDirection === "desc") {
                    setSortDirection("none");
                    setSortColumn(null);
                } else {
                    setSortDirection("asc");
                    setSortColumn(col);
                }
            } else {
                setSortColumn(col);
                setSortDirection("asc");
            }
        }
    }["ScrollableTable.useCallback[toggleSort]"], [
        sortColumn,
        sortDirection
    ]);
    const toggleColumnVisibility = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ScrollableTable.useCallback[toggleColumnVisibility]": (column)=>{
            setHiddenColumns({
                "ScrollableTable.useCallback[toggleColumnVisibility]": (prev)=>{
                    const newHidden = new Set(prev);
                    if (newHidden.has(column)) {
                        newHidden.delete(column);
                    } else {
                        newHidden.add(column);
                    }
                    return newHidden;
                }
            }["ScrollableTable.useCallback[toggleColumnVisibility]"]);
        }
    }["ScrollableTable.useCallback[toggleColumnVisibility]"], []);
    const calculateColumnWidth = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ScrollableTable.useCallback[calculateColumnWidth]": (columnName, type)=>{
            const nameWidth = columnName.length * 8;
            const typeWidth = type ? type.length * 6 : 0;
            const padding = 32;
            const iconSpace = 40;
            const calculatedWidth = Math.max(nameWidth + typeWidth + padding + iconSpace, 120);
            return Math.min(calculatedWidth, 400);
        }
    }["ScrollableTable.useCallback[calculateColumnWidth]"], []);
    const columnStyles = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ScrollableTable.useMemo[columnStyles]": ()=>{
            const styles = {};
            headers.forEach({
                "ScrollableTable.useMemo[columnStyles]": (header)=>{
                    const autoWidth = calculateColumnWidth(header.name, header.type);
                    switch(header.type){
                        case "number":
                            styles[header.name] = {
                                flex: `0 0 ${Math.max(autoWidth, 80)}px`,
                                minWidth: `${Math.max(autoWidth, 80)}px`,
                                maxWidth: `${Math.max(autoWidth, 80)}px`,
                                textAlign: "right"
                            };
                            break;
                        case "date":
                            styles[header.name] = {
                                flex: `0 0 ${Math.max(autoWidth, 120)}px`,
                                minWidth: `${Math.max(autoWidth, 120)}px`,
                                maxWidth: `${Math.max(autoWidth, 120)}px`
                            };
                            break;
                        case "id":
                            styles[header.name] = {
                                flex: `0 0 ${Math.max(autoWidth, 100)}px`,
                                minWidth: `${Math.max(autoWidth, 100)}px`,
                                maxWidth: `${Math.max(autoWidth, 100)}px`
                            };
                            break;
                        default:
                            styles[header.name] = {
                                flex: `0 0 ${autoWidth}px`,
                                minWidth: `${autoWidth}px`,
                                maxWidth: `${autoWidth}px`
                            };
                    }
                }
            }["ScrollableTable.useMemo[columnStyles]"]);
            return styles;
        }
    }["ScrollableTable.useMemo[columnStyles]"], [
        headers,
        calculateColumnWidth
    ]);
    const rowData = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ScrollableTable.useMemo[rowData]": ()=>({
                rows: processedResults,
                visibleColumns,
                headers,
                isSelectionMode,
                selectedItems,
                handleRowClickWrapper: handleRowClick,
                hoveredRow,
                setHoveredRow,
                getRowId: ({
                    "ScrollableTable.useMemo[rowData]": (row)=>row.id || `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`
                })["ScrollableTable.useMemo[rowData]"],
                columnStyles
            })
    }["ScrollableTable.useMemo[rowData]"], [
        processedResults,
        visibleColumns,
        headers,
        isSelectionMode,
        selectedItems,
        handleRowClick,
        hoveredRow,
        columnStyles
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ScrollableTable.useEffect": ()=>{
            return ({
                "ScrollableTable.useEffect": ()=>{
                    if (scrollTimerRef.current) {
                        clearTimeout(scrollTimerRef.current);
                    }
                }
            })["ScrollableTable.useEffect"];
        }
    }["ScrollableTable.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col space-y-4 p-4 lg:p-5",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$ResultadosQueryComponent$2f$HeaderControls$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                search: search,
                setSearch: setSearch,
                showColumnManager: showColumnManager,
                setShowColumnManager: setShowColumnManager,
                columns: columns,
                hiddenColumns: hiddenColumns,
                headers: headers,
                toggleColumnVisibility: toggleColumnVisibility
            }, void 0, false, {
                fileName: "[project]/app/component/ScrollableTable.tsx",
                lineNumber: 280,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: scrollRef,
                onScroll: handleScroll,
                className: "overflow-auto rounded-xl border border-gray-200 bg-white shadow-sm scrollbar-thin scrollbar-thumb-gray-200",
                style: {
                    maxHeight: isMobile ? '70vh' : '600px',
                    position: 'relative'
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$ResultadosQueryComponent$2f$VirtualizedHeader$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VirtualizedHeader"], {
                        visibleColumns: visibleColumns,
                        headers: headers,
                        sortColumn: sortColumn,
                        sortDirection: sortDirection,
                        toggleSort: toggleSort,
                        isSelectionMode: isSelectionMode,
                        selectAll: selectAll,
                        isMobile: isMobile,
                        columnStyles: columnStyles
                    }, void 0, false, {
                        fileName: "[project]/app/component/ScrollableTable.tsx",
                        lineNumber: 300,
                        columnNumber: 9
                    }, this),
                    processedResults.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(EmptyState, {
                        search: search,
                        t: t
                    }, void 0, false, {
                        fileName: "[project]/app/component/ScrollableTable.tsx",
                        lineNumber: 313,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        ref: containerRef,
                        style: {
                            height: totalHeight,
                            position: 'relative'
                        },
                        children: visibleRows.map(({ index, position })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$ResultadosQueryComponent$2f$VirtualizedRow$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VirtualizedRow"], {
                                index: index,
                                style: {
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    width: '100%',
                                    height: ROW_HEIGHT,
                                    transform: `translateY(${position}px)`
                                },
                                data: rowData
                            }, index, false, {
                                fileName: "[project]/app/component/ScrollableTable.tsx",
                                lineNumber: 323,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/app/component/ScrollableTable.tsx",
                        lineNumber: 315,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/component/ScrollableTable.tsx",
                lineNumber: 291,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(LoadingIndicator, {
                isLoading: isLoadingRef.current,
                hasSearch: debouncedSearch.length > 0,
                currentCount: queryResults.length,
                totalCount: totalFromDb,
                t: t
            }, void 0, false, {
                fileName: "[project]/app/component/ScrollableTable.tsx",
                lineNumber: 341,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/component/ScrollableTable.tsx",
        lineNumber: 279,
        columnNumber: 5
    }, this);
}
_s(ScrollableTable, "iptGq2r2lQDizxnA0UxkhIhzb/0=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useI18n"]
    ];
});
_c = ScrollableTable;
// ============================================================
// 🔸 SUB-COMPONENTES
// ============================================================
const EmptyState = ({ search, t })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col items-center justify-center py-16 px-4 m-4 border-2 border-dashed border-gray-200 rounded-xl bg-gray-50/50",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-14 h-14 bg-white rounded-full flex items-center justify-center border border-gray-200 shadow-sm mb-4",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                    className: "w-6 h-6 text-gray-400"
                }, void 0, false, {
                    fileName: "[project]/app/component/ScrollableTable.tsx",
                    lineNumber: 359,
                    columnNumber: 7
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/app/component/ScrollableTable.tsx",
                lineNumber: 358,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-lg font-bold text-gray-900 mb-1",
                children: search ? t("table.noResultFound") || "Nenhum resultado encontrado" : t("table.noRecordsAvailable") || "Nenhum registro disponível"
            }, void 0, false, {
                fileName: "[project]/app/component/ScrollableTable.tsx",
                lineNumber: 361,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0)),
            search && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-sm font-medium text-gray-500",
                children: t("table.adjustSearch") || "Tente ajustar os critérios de busca."
            }, void 0, false, {
                fileName: "[project]/app/component/ScrollableTable.tsx",
                lineNumber: 364,
                columnNumber: 16
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/app/component/ScrollableTable.tsx",
        lineNumber: 357,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
_c1 = EmptyState;
const LoadingIndicator = ({ isLoading, hasSearch, currentCount, totalCount, t })=>{
    if (!isLoading || hasSearch || currentCount >= totalCount) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex justify-center py-3 bg-blue-50 border border-blue-200 rounded-lg shadow-sm animate-in fade-in zoom-in-95",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center space-x-3 text-blue-700",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                    className: "w-4 h-4 animate-spin"
                }, void 0, false, {
                    fileName: "[project]/app/component/ScrollableTable.tsx",
                    lineNumber: 386,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "text-sm font-bold tracking-wide",
                    children: t("table.loadingMore") || "Carregando mais registros..."
                }, void 0, false, {
                    fileName: "[project]/app/component/ScrollableTable.tsx",
                    lineNumber: 387,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/app/component/ScrollableTable.tsx",
            lineNumber: 385,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/app/component/ScrollableTable.tsx",
        lineNumber: 384,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_c2 = LoadingIndicator;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "ScrollableTable");
__turbopack_context__.k.register(_c1, "EmptyState");
__turbopack_context__.k.register(_c2, "LoadingIndicator");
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
"[project]/app/component/InteractiveResultTable.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$ScrollableTable$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/component/ScrollableTable.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$ConfirmDeleteModal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/component/ConfirmDeleteModal.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$ResultadosQueryComponent$2f$ResultsHeader$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/component/ResultadosQueryComponent/ResultsHeader.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$axioCuston$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/context/axioCuston.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$useDeleteOperations$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/hook/useDeleteOperations.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$logger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/util/logger.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/context/I18nContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$getPrimarykeyValorOfRow$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/hook/getPrimarykeyValorOfRow.ts [app-client] (ecmascript)");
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
const logger = (0, __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$logger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createLogger"])({
    component: "InteractiveResultTable"
});
function ResultTable({ queryResults, responseModal, modalFetchOpen, setOptionModalTable, setModalFetchOpen, setQueryResults, columnsInfo = [], setSelectedRow }) {
    _s();
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useI18n"])();
    const [confirmDelete, setConfirmDelete] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        isOpen: false,
        type: "single",
        lista: [],
        payloadSelectedRow: undefined
    });
    const [showMobileMenu, setShowMobileMenu] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [selectedItems, setSelectedItems] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(new Set());
    const [isSelectionMode, setIsSelectionMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [openModalConfirmeDelete, setOpenModalConfirmeDele] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const mobileMenuRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const { getPrimaryKeysInfo } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$getPrimarykeyValorOfRow$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePrimaryKeyExtractor"])(columnsInfo);
    const { eliminarRegistrosSelecionados, eliminarTodosRegistros, state: { isDeleting, deleteProgress }, setDeleteProgress, setIsDeleting } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$useDeleteOperations$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useDeleteOperations"])();
    const columns = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ResultTable.useMemo[columns]": ()=>Object.keys(queryResults.preview[0] || {})
    }["ResultTable.useMemo[columns]"], [
        queryResults.preview
    ]);
    const headers = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ResultTable.useMemo[headers]": ()=>{
            return logger.measureSync("Formatar cabeçalhos da tabela", {
                "ResultTable.useMemo[headers]": ()=>{
                    const columnLookup = new Map();
                    columnsInfo.forEach({
                        "ResultTable.useMemo[headers]": (info)=>info.colunas.forEach({
                                "ResultTable.useMemo[headers]": (col)=>columnLookup.set(col.nome, {
                                        tipo: col.tipo,
                                        table: info.table_name
                                    })
                            }["ResultTable.useMemo[headers]"])
                    }["ResultTable.useMemo[headers]"]);
                    return columns.map({
                        "ResultTable.useMemo[headers]": (col, index)=>{
                            const currentColumn = queryResults.columns?.[index];
                            const nameColOriginal = currentColumn?.split(".")[2] || currentColumn?.split(".")[1] || currentColumn || col;
                            const info = columnLookup.get(nameColOriginal);
                            const tipo = info?.tipo || "unknown";
                            const redirectUrl = tipo === "id" || col.toLowerCase().includes("_id") ? `/detalhes/${info?.table}/${col}` : undefined;
                            return {
                                name: col?.substring?.(col?.indexOf?.(".") + 1) || col,
                                type: tipo,
                                redirectUrl
                            };
                        }
                    }["ResultTable.useMemo[headers]"]);
                }
            }["ResultTable.useMemo[headers]"]);
        }
    }["ResultTable.useMemo[headers]"], [
        columns,
        columnsInfo,
        queryResults.columns
    ]);
    const handleConfirmDelete = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ResultTable.useCallback[handleConfirmDelete]": async ()=>{
            return logger.measure("Operação de exclusão confirmada", {
                "ResultTable.useCallback[handleConfirmDelete]": async ()=>{
                    setIsDeleting(true);
                    try {
                        if (confirmDelete.type === "all") {
                            await eliminarTodosRegistros(queryResults, setQueryResults);
                        } else if (confirmDelete.type === "select") {
                            await eliminarRegistrosSelecionados(confirmDelete.lista, queryResults, setQueryResults);
                            setSelectedItems(new Set());
                            setIsSelectionMode(false);
                        }
                        setDeleteProgress(100);
                    } catch (error) {
                        logger.error("Erro na operação de exclusão", error);
                        throw error;
                    } finally{
                        setTimeout({
                            "ResultTable.useCallback[handleConfirmDelete]": ()=>{
                                setConfirmDelete({
                                    "ResultTable.useCallback[handleConfirmDelete]": (prev)=>({
                                            ...prev,
                                            isOpen: false
                                        })
                                }["ResultTable.useCallback[handleConfirmDelete]"]);
                                setIsDeleting(false);
                                setDeleteProgress(0);
                                setOpenModalConfirmeDele(false);
                            }
                        }["ResultTable.useCallback[handleConfirmDelete]"], 300);
                    }
                }
            }["ResultTable.useCallback[handleConfirmDelete]"]);
        }
    }["ResultTable.useCallback[handleConfirmDelete]"], [
        confirmDelete,
        eliminarRegistrosSelecionados,
        eliminarTodosRegistros,
        queryResults,
        setQueryResults,
        setDeleteProgress,
        setIsDeleting
    ]);
    const handleRowClick = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ResultTable.useCallback[handleRowClick]": (row, index)=>{
            if (isSelectionMode) {
                setSelectedItems({
                    "ResultTable.useCallback[handleRowClick]": (prev)=>{
                        const next = new Set(prev);
                        if (next.has(index)) next.delete(index);
                        else next.add(index);
                        return next;
                    }
                }["ResultTable.useCallback[handleRowClick]"]);
                return;
            }
            const tabelasAssociadas = new Set();
            Object.keys(row).forEach({
                "ResultTable.useCallback[handleRowClick]": (campo, idx)=>{
                    const fullColumnName = queryResults.columns[idx] || campo;
                    if (!fullColumnName) return;
                    const parts = fullColumnName.split(".");
                    const tableName = parts.length >= 3 ? parts.slice(0, -1).join(".") : parts[0];
                    if (tableName?.trim()) {
                        tabelasAssociadas.add(tableName.trim());
                    }
                }
            }["ResultTable.useCallback[handleRowClick]"]);
            const tabelas = Array.from(tabelasAssociadas);
            setSelectedRow?.({
                row,
                nameColumns: tabelas.length <= 1 ? columns : queryResults.columns,
                index,
                orderBy: queryResults.QueryPayload?.orderBy,
                tableName: tabelas
            });
        }
    }["ResultTable.useCallback[handleRowClick]"], [
        isSelectionMode,
        queryResults.columns,
        queryResults.QueryPayload,
        setSelectedRow,
        columns
    ]);
    const carregarMaisLinhas = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ResultTable.useCallback[carregarMaisLinhas]": async ()=>{
            const query = queryResults.QueryPayload;
            if (!query) return;
            return logger.measure("Carregar mais linhas", {
                "ResultTable.useCallback[carregarMaisLinhas]": async ()=>{
                    query.offset = queryResults.preview.length;
                    query.isCountQuery = false;
                    try {
                        const { data } = await __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$axioCuston$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].post("/exe/execute_query/", query, {
                            withCredentials: true
                        });
                        if (data.success) {
                            setQueryResults({
                                ...queryResults,
                                preview: [
                                    ...queryResults.preview,
                                    ...data.preview
                                ]
                            });
                        }
                    } catch (error) {
                        logger.error("Erro ao carregar mais linhas", error);
                    }
                }
            }["ResultTable.useCallback[carregarMaisLinhas]"]);
        }
    }["ResultTable.useCallback[carregarMaisLinhas]"], [
        queryResults,
        setQueryResults
    ]);
    const toggleSelectionMode = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ResultTable.useCallback[toggleSelectionMode]": ()=>{
            setIsSelectionMode({
                "ResultTable.useCallback[toggleSelectionMode]": (prev)=>!prev
            }["ResultTable.useCallback[toggleSelectionMode]"]);
            setSelectedItems(new Set());
        }
    }["ResultTable.useCallback[toggleSelectionMode]"], []);
    const selectAll = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ResultTable.useCallback[selectAll]": ()=>{
            const allSelected = selectedItems.size === queryResults.preview.length;
            setSelectedItems(allSelected ? new Set() : new Set(queryResults.preview.map({
                "ResultTable.useCallback[selectAll]": (_, i)=>i
            }["ResultTable.useCallback[selectAll]"])));
        }
    }["ResultTable.useCallback[selectAll]"], [
        selectedItems.size,
        queryResults.preview
    ]);
    const clearSelection = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ResultTable.useCallback[clearSelection]": ()=>{
            setSelectedItems(new Set());
        }
    }["ResultTable.useCallback[clearSelection]"], []);
    const selectionState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ResultTable.useMemo[selectionState]": ()=>{
            const totalItems = queryResults.preview.length;
            const selectedCount = selectedItems.size;
            return {
                selectedCount,
                isAllSelected: selectedCount > 0 && selectedCount === totalItems,
                isSomeSelected: selectedCount > 0 && selectedCount < totalItems,
                isEmpty: selectedCount === 0,
                selectedRecords: Array.from(selectedItems).map({
                    "ResultTable.useMemo[selectionState]": (index)=>({
                            row: queryResults.preview[index],
                            index,
                            tableName: [],
                            nameColumns: [],
                            orderBy: queryResults.QueryPayload?.orderBy
                        })
                }["ResultTable.useMemo[selectionState]"])
            };
        }
    }["ResultTable.useMemo[selectionState]"], [
        selectedItems,
        queryResults.preview,
        queryResults.QueryPayload
    ]);
    const confirmeDelet_open_modal_for_selection_table = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ResultTable.useCallback[confirmeDelet_open_modal_for_selection_table]": ()=>{
            setOptionModalTable("oneDelet");
            setModalFetchOpen(true);
            setOpenModalConfirmeDele(true);
        }
    }["ResultTable.useCallback[confirmeDelet_open_modal_for_selection_table]"], [
        setOptionModalTable,
        setModalFetchOpen
    ]);
    const handleDeleteSelection = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ResultTable.useCallback[handleDeleteSelection]": ()=>{
            const tablesForDelete = responseModal || [];
            if (!tablesForDelete.length) {
                logger.warn("Nenhuma tabela foi selecionada para exclusão.");
                return;
            }
            const selectedLista = getPrimaryKeysInfo(selectionState.selectedRecords, tablesForDelete);
            if (!selectedLista.length) {
                logger.warn("Nenhum registro válido foi montado para exclusão.");
                return;
            }
            logger.info("Solicitando confirmação para eliminar seleção em lote", {
                selectedCount: selectionState.selectedCount,
                indices: selectedLista.map({
                    "ResultTable.useCallback[handleDeleteSelection]": (item)=>item.rowDeletes
                }["ResultTable.useCallback[handleDeleteSelection]"]),
                tablesForDelete
            });
            setConfirmDelete({
                isOpen: true,
                type: "select",
                total: selectionState.selectedCount,
                lista: selectedLista,
                payloadSelectedRow: queryResults.QueryPayload
            });
        }
    }["ResultTable.useCallback[handleDeleteSelection]"], [
        responseModal,
        getPrimaryKeysInfo,
        selectionState.selectedRecords,
        selectionState.selectedCount,
        queryResults.QueryPayload
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ResultTable.useEffect": ()=>{
            if (openModalConfirmeDelete && !modalFetchOpen) {
                handleDeleteSelection();
                setOpenModalConfirmeDele(false);
            }
        }
    }["ResultTable.useEffect"], [
        openModalConfirmeDelete,
        modalFetchOpen,
        handleDeleteSelection
    ]);
    const { selectedCount, isAllSelected, isSomeSelected } = selectionState;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "bg-white rounded-xl shadow-sm border border-gray-200 animate-in fade-in zoom-in-95 duration-200",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$ResultadosQueryComponent$2f$ResultsHeader$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                queryResults: queryResults,
                isSelectionMode: isSelectionMode,
                isDeleting: isDeleting,
                deleteProgress: deleteProgress,
                selectedCount: selectedCount,
                isAllSelected: isAllSelected,
                isSomeSelected: isSomeSelected,
                showMobileMenu: showMobileMenu,
                mobileMenuRef: mobileMenuRef,
                setQueryResults: setQueryResults,
                toggleSelectionMode: toggleSelectionMode,
                selectAll: selectAll,
                clearSelection: clearSelection,
                handleDeleteSelection: confirmeDelet_open_modal_for_selection_table,
                setConfirmDelete: setConfirmDelete,
                setShowMobileMenu: setShowMobileMenu,
                columns: columns,
                headers: headers
            }, void 0, false, {
                fileName: "[project]/app/component/InteractiveResultTable.tsx",
                lineNumber: 326,
                columnNumber: 7
            }, this),
            isSelectionMode && selectedCount > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "sm:hidden mt-2 mx-3 flex items-center justify-between bg-blue-50/50 px-4 py-2.5 rounded-lg border border-blue-100",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-sm font-bold text-blue-700",
                        children: [
                            selectedCount,
                            " ",
                            selectedCount > 1 ? t("common.recordsSelected") || "registros selecionados" : t("common.recordSelected") || "registro selecionado"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/component/InteractiveResultTable.tsx",
                        lineNumber: 349,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: selectAll,
                        className: "text-sm font-bold text-blue-600 hover:text-blue-800 transition-colors focus:outline-none",
                        children: selectedCount === queryResults.preview.length ? t("actions.deselectAll") || "Desmarcar Todos" : t("actions.selectAll") || "Selecionar Todos"
                    }, void 0, false, {
                        fileName: "[project]/app/component/InteractiveResultTable.tsx",
                        lineNumber: 355,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/component/InteractiveResultTable.tsx",
                lineNumber: 348,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$ScrollableTable$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    columns: columns,
                    headers: headers,
                    queryResults: queryResults.preview,
                    totalFromDb: queryResults.totalResults || 0,
                    onLoadMore: carregarMaisLinhas,
                    handleRowClick: handleRowClick,
                    selectedItems: isSelectionMode ? selectedItems : undefined,
                    isSelectionMode: isSelectionMode,
                    selectAll: selectAll
                }, void 0, false, {
                    fileName: "[project]/app/component/InteractiveResultTable.tsx",
                    lineNumber: 367,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/component/InteractiveResultTable.tsx",
                lineNumber: 366,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$ConfirmDeleteModal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                isOpen: confirmDelete.isOpen,
                type: confirmDelete.type,
                total: confirmDelete.total,
                lista: confirmDelete.lista,
                isDeleting: isDeleting,
                onClose: ()=>setConfirmDelete((prev)=>({
                            ...prev,
                            isOpen: false
                        })),
                onConfirm: handleConfirmDelete
            }, void 0, false, {
                fileName: "[project]/app/component/InteractiveResultTable.tsx",
                lineNumber: 380,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/component/InteractiveResultTable.tsx",
        lineNumber: 325,
        columnNumber: 5
    }, this);
}
_s(ResultTable, "/u0B5EJ1txjQH2R7fGJNdWDjj4w=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useI18n"],
        __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$getPrimarykeyValorOfRow$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePrimaryKeyExtractor"],
        __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$useDeleteOperations$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useDeleteOperations"]
    ];
});
_c = ResultTable;
const __TURBOPACK__default__export__ = /*#__PURE__*/ _c1 = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].memo(ResultTable);
var _c, _c1;
__turbopack_context__.k.register(_c, "ResultTable");
__turbopack_context__.k.register(_c1, "%default%");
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
"[project]/app/component/MetadataModal.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/circle-alert.js [app-client] (ecmascript) <export default as AlertCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/util/index.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$services$2f$popups$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/services/popups.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$func$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/util/func.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$useRowDelete$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/hook/useRowDelete.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$logger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/util/logger.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$ConfirmDeleteModal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/component/ConfirmDeleteModal.tsx [app-client] (ecmascript)"); // 🔹 Importado o modal padronizado
var __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/context/I18nContext.tsx [app-client] (ecmascript)"); // 🔹 Importado
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$ResultadosQueryComponent$2f$FieldEditor$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/component/ResultadosQueryComponent/FieldEditor.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$ResultadosQueryComponent$2f$ModalFooter$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/component/ResultadosQueryComponent/ModalFooter.tsx [app-client] (ecmascript)");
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
const logger = (0, __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$logger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createLogger"])({
    component: "RowDetailsModal"
});
const RowDetailsModal = ({ isOpen, setModalFetchOpen, responseModal, setResponseModal, modalFetchOpen, setOptionModalTable, onClose, row, informacaosOftables, onSave, onDelete })=>{
    _s();
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useI18n"])();
    const [editedFields, setEditedFields] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    const [enabledFields, setEnabledFields] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [errors, setErrors] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    const { openReferencePopup: viewReferenceTable } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$services$2f$popups$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePopupReference"])();
    // Memoização das tabelas selecionadas
    const selectedTables = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "RowDetailsModal.useMemo[selectedTables]": ()=>{
            if (!row?.tableName || !informacaosOftables) return [];
            return Object.entries(informacaosOftables).filter({
                "RowDetailsModal.useMemo[selectedTables]": ([keyName])=>{
                    return row?.tableName?.some({
                        "RowDetailsModal.useMemo[selectedTables]": (tName)=>{
                            if (!tName) return false;
                            // 1. Possibilidade: Match exato ("public.users" === "public.users")
                            if (tName === keyName) return true;
                            // 2. Possibilidade: tName tem uma coluna pendurada ("public.users.id" vs "public.users")
                            if (tName.startsWith(`${keyName}.`)) return true;
                            // Desmontamos as strings para analisar a fundo
                            const tParts = tName.split(".");
                            const kParts = keyName.split(".");
                            // Extraímos a base da tabela (sempre o último elemento do array)
                            // Ex: "public.db_fields" vira "db_fields"
                            const tBase = tParts[tParts.length - 1];
                            const kBase = kParts[kParts.length - 1];
                            // Se as tabelas base NÃO são iguais, verificamos um último fallback
                            if (tBase !== kBase) {
                                // Fallback: e se tName for "tabela.coluna" (ex: "users.id") e keyName for "users"?
                                if (tParts.length >= 2 && tParts[tParts.length - 2] === kBase) {
                                    return true;
                                }
                                return false;
                            }
                            // 3. Possibilidade: As tabelas base são IGUAIS (ex: "db_fields" e "db_fields").
                            // Agora verificamos a segurança: há conflito de schema?
                            const tSchema = tParts.length > 1 ? tParts[tParts.length - 2] : null;
                            const kSchema = kParts.length > 1 ? kParts[kParts.length - 2] : null;
                            // Se AMBOS forneceram um schema, eles DEVEM ser iguais. 
                            // (Isso impede que "audit.users" dê match com "public.users")
                            if (tSchema && kSchema && tSchema !== kSchema) {
                                return false;
                            }
                            // 4. Possibilidade: Base igual, e apenas um (ou nenhum) tem schema (ex: "db_fields" === "public.db_fields")
                            return true;
                        }
                    }["RowDetailsModal.useMemo[selectedTables]"]);
                }
            }["RowDetailsModal.useMemo[selectedTables]"]).map({
                "RowDetailsModal.useMemo[selectedTables]": ([keyName, colunas])=>({
                        message: "",
                        executado_em: "",
                        connection_id: 0,
                        schema_name: keyName.includes(".") ? keyName.split(".")[0] : "",
                        table_name: keyName,
                        total_colunas: colunas?.length || 0,
                        colunas: colunas || []
                    })
            }["RowDetailsModal.useMemo[selectedTables]"]);
        }
    }["RowDetailsModal.useMemo[selectedTables]"], [
        row,
        informacaosOftables
    ]);
    // Usa o hook de delete
    const { handleDelete, showDeleteConfirm, setShowDeleteConfirm, isDeleting } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$useRowDelete$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRowDelete"])({
        row,
        selectedTables,
        responseModal,
        setResponseModal,
        onDelete,
        onClose
    });
    // Verificação de mudanças
    const hasChanges = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "RowDetailsModal.useMemo[hasChanges]": ()=>{
            return Object.values(editedFields).some({
                "RowDetailsModal.useMemo[hasChanges]": (field)=>field.hasChanged
            }["RowDetailsModal.useMemo[hasChanges]"]);
        }
    }["RowDetailsModal.useMemo[hasChanges]"], [
        editedFields
    ]);
    const handleViewReference = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "RowDetailsModal.useCallback[handleViewReference]": (refTable, refField, refValue, name)=>{
            viewReferenceTable({
                table: refTable,
                field: refField,
                value: refValue
            }, {
                name
            });
        }
    }["RowDetailsModal.useCallback[handleViewReference]"], [
        viewReferenceTable
    ]);
    // Reset do modal quando abrir/fechar
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "RowDetailsModal.useEffect": ()=>{
            if (!isOpen || !row?.row) {
                setEditedFields({});
                setEnabledFields({});
                setErrors({});
                setShowDeleteConfirm(false);
                return;
            }
            const initialEditedFields = {};
            const initialEnabledFields = {};
            const rowEntries = Object.entries(row.row);
            const nameColumns = row.nameColumns || [];
            const mainTableName = row.tableName?.[0] || "unknown_table";
            rowEntries.forEach({
                "RowDetailsModal.useEffect": ([key, value], index)=>{
                    let fullColumnName;
                    let tableName;
                    let pureColumnName = key; // <-- Nova variável para guardar o nome limpo
                    if (index < nameColumns.length && nameColumns[index]) {
                        fullColumnName = nameColumns[index];
                        // console.log("fullColumnName:", fullColumnName);
                        if (typeof fullColumnName === "string" && fullColumnName.includes(".")) {
                            const parts = fullColumnName.split(".");
                            // O último elemento é SEMPRE a coluna, não importa quantos schemas tenha
                            pureColumnName = parts[parts.length - 1];
                            // Se tiver 3 ou mais partes (ex: schema.tabela.coluna)
                            if (parts.length >= 3) {
                                tableName = parts.slice(0, -1).join("."); // Junta tudo exceto a coluna
                            } else {
                                // Se tiver 2 partes (ex: tabela.coluna)
                                tableName = parts[0];
                            }
                        } else {
                            tableName = mainTableName;
                            pureColumnName = fullColumnName; // Se for só "name", ele mesmo é o puro
                        }
                    } else {
                        fullColumnName = key;
                        tableName = mainTableName;
                    }
                    const safeColumnName = typeof fullColumnName === "string" ? fullColumnName : key;
                    // console.log("safeColumnName:", safeColumnName);
                    initialEditedFields[safeColumnName] = {
                        value: value !== null && value !== undefined ? String(value) : "",
                        tableName,
                        // columnName: pureColumnName, // <-- Agora o nome limpo da coluna vai junto no state!
                        hasChanged: false,
                        type_column: typeof value
                    };
                    initialEnabledFields[safeColumnName] = false;
                }
            }["RowDetailsModal.useEffect"]);
            // console.log(initialEditedFields)
            setEditedFields(initialEditedFields);
            setEnabledFields(initialEnabledFields);
        }
    }["RowDetailsModal.useEffect"], [
        row,
        isOpen,
        informacaosOftables,
        setShowDeleteConfirm
    ]);
    // Handler para mudanças nos campos
    const handleFieldChange = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "RowDetailsModal.useCallback[handleFieldChange]": (key, value, tableName, columnType, isNullable)=>{
            let error = (0, __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["validateField"])(columnType, String(value));
            if (!isNullable && (value === "" || value === null || value === undefined)) {
                error = t("common.requiredField") || "Este campo é obrigatório.";
            }
            setErrors({
                "RowDetailsModal.useCallback[handleFieldChange]": (prev)=>({
                        ...prev,
                        [key]: error || ""
                    })
            }["RowDetailsModal.useCallback[handleFieldChange]"]);
            setEditedFields({
                "RowDetailsModal.useCallback[handleFieldChange]": (prev)=>{
                    const originalValue = row?.row?.[key] ?? "";
                    const hasChanged = String(originalValue) !== value;
                    return {
                        ...prev,
                        [key]: {
                            value,
                            tableName,
                            hasChanged,
                            type_column: columnType
                        }
                    };
                }
            }["RowDetailsModal.useCallback[handleFieldChange]"]);
        }
    }["RowDetailsModal.useCallback[handleFieldChange]"], [
        row?.row,
        t
    ]);
    // Handler para salvar
    const handleSave = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "RowDetailsModal.useCallback[handleSave]": async ()=>{
            if (!onSave || !hasChanges) return;
            const hasErrors = Object.values(errors).some({
                "RowDetailsModal.useCallback[handleSave].hasErrors": (error)=>error
            }["RowDetailsModal.useCallback[handleSave].hasErrors"]);
            if (hasErrors) {
                logger.warn("Não é possível salvar: existem erros de validação");
                return;
            }
            if (!window.confirm(t("actions.confirmEdit") || "Tens a certeza que queres editar?")) return;
            setIsLoading(true);
            try {
                const tables_primary_keys_values = Object.entries(editedFields).filter({
                    "RowDetailsModal.useCallback[handleSave].tables_primary_keys_values": ([, field])=>field.hasChanged
                }["RowDetailsModal.useCallback[handleSave].tables_primary_keys_values"]).reduce({
                    "RowDetailsModal.useCallback[handleSave].tables_primary_keys_values": (acc, [key, field])=>{
                        const table = selectedTables.find({
                            "RowDetailsModal.useCallback[handleSave].tables_primary_keys_values.table": (t)=>t.table_name === field.tableName
                        }["RowDetailsModal.useCallback[handleSave].tables_primary_keys_values.table"]);
                        if (!table) return acc;
                        if (!acc[table.table_name]) {
                            const primaryKeyField = (0, __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$func$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findIdentifierField"])(table.table_name, selectedTables)?.nome;
                            const primary_key_name = `${table.table_name}.${primaryKeyField}`;
                            acc[table.table_name] = {
                                primaryKey: primary_key_name,
                                valor: String(row?.row?.[primary_key_name]) ?? "null"
                            };
                        }
                        acc[table.table_name][key] = field.value;
                        return acc;
                    }
                }["RowDetailsModal.useCallback[handleSave].tables_primary_keys_values"], {});
                const updatedRow = Object.entries(editedFields).filter({
                    "RowDetailsModal.useCallback[handleSave].updatedRow": ([, field])=>field.hasChanged
                }["RowDetailsModal.useCallback[handleSave].updatedRow"]).reduce({
                    "RowDetailsModal.useCallback[handleSave].updatedRow": (acc, [key, field])=>{
                        // 1. Usa o tableName seguro que já garantimos no useEffect
                        const tableName = field.tableName;
                        // 2. Extrai a coluna pegando SEMPRE o último elemento da chave
                        const keyParts = key.split(".");
                        const column = keyParts[keyParts.length - 1];
                        if (!acc[tableName]) acc[tableName] = {};
                        acc[tableName][column] = {
                            value: String(field.value),
                            type_column: field.type_column
                        };
                        return acc;
                    }
                }["RowDetailsModal.useCallback[handleSave].updatedRow"], {});
                logger.success("Campos alterados:", updatedRow);
                await onSave(updatedRow, tables_primary_keys_values, row?.index ?? -1);
                onClose();
            } catch (error) {
                logger.error("Erro ao salvar:", error);
            } finally{
                setIsLoading(false);
            }
        }
    }["RowDetailsModal.useCallback[handleSave]"], [
        onSave,
        hasChanges,
        errors,
        editedFields,
        onClose,
        row,
        selectedTables,
        t
    ]);
    // Handler para alternar edição
    const toggleEdit = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "RowDetailsModal.useCallback[toggleEdit]": (field)=>{
            setEnabledFields({
                "RowDetailsModal.useCallback[toggleEdit]": (prev)=>({
                        ...prev,
                        [field]: !prev[field]
                    })
            }["RowDetailsModal.useCallback[toggleEdit]"]);
        }
    }["RowDetailsModal.useCallback[toggleEdit]"], []);
    const [openModalConfirmeDelete, setOpenModalConfirmeDele] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "RowDetailsModal.useEffect": ()=>{
            if (openModalConfirmeDelete) {
                if (!modalFetchOpen) setShowDeleteConfirm(true);
            }
        }
    }["RowDetailsModal.useEffect"], [
        openModalConfirmeDelete,
        modalFetchOpen
    ]);
    const confirmeDelet_open_modal_for_selection_table = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "RowDetailsModal.useCallback[confirmeDelet_open_modal_for_selection_table]": ()=>{
            setOptionModalTable("oneDelet");
            setModalFetchOpen(true);
            setOpenModalConfirmeDele(true);
        }
    }["RowDetailsModal.useCallback[confirmeDelet_open_modal_for_selection_table]"], []);
    // Handler para fechar modal
    const handleClose = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "RowDetailsModal.useCallback[handleClose]": ()=>{
            if (hasChanges) {
                const confirmClose = window.confirm(t("actions.confirmDiscard") || "Você tem alterações não salvas. Deseja realmente fechar?");
                if (!confirmClose) return;
            }
            onClose();
        }
    }["RowDetailsModal.useCallback[handleClose]"], [
        hasChanges,
        onClose,
        t
    ]);
    // Handler para clique no overlay
    const handleOverlayClick = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "RowDetailsModal.useCallback[handleOverlayClick]": (e)=>{
            if (e.target === e.currentTarget) {
                handleClose();
            }
        }
    }["RowDetailsModal.useCallback[handleOverlayClick]"], [
        handleClose
    ]);
    // console.log(selectedTables)
    // Early return se modal não deve ser exibido
    if (!isOpen || !row || selectedTables.length === 0) {
        return null;
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 bg-gray-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "modal-title",
        "aria-label": t("modals.rowDetails") || "Modal de Detalhes da Linha",
        onClick: handleOverlayClick,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-white rounded-2xl shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col animate-in fade-in zoom-in-95 duration-200",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                    className: "flex justify-between items-center border-b border-gray-200 p-5 bg-gray-50 rounded-t-2xl",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    id: "modal-title",
                                    className: "text-xl font-bold text-gray-900",
                                    children: t("modals.rowDetails") || "Detalhes da Linha"
                                }, void 0, false, {
                                    fileName: "[project]/app/component/MetadataModal.tsx",
                                    lineNumber: 343,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                hasChanges && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "flex items-center gap-1.5 text-amber-700 bg-amber-50 border border-amber-200 text-xs font-bold px-2 py-1 rounded-md",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
                                            className: "w-3.5 h-3.5"
                                        }, void 0, false, {
                                            fileName: "[project]/app/component/MetadataModal.tsx",
                                            lineNumber: 348,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        t("forms.pendingChanges") || "Alterações pendentes"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/component/MetadataModal.tsx",
                                    lineNumber: 347,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/component/MetadataModal.tsx",
                            lineNumber: 342,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: handleClose,
                            className: "text-gray-400 hover:text-gray-700 hover:bg-gray-200 p-1.5 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500/50",
                            "aria-label": t("actions.close") || "Fechar modal",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                className: "w-5 h-5"
                            }, void 0, false, {
                                fileName: "[project]/app/component/MetadataModal.tsx",
                                lineNumber: 358,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/app/component/MetadataModal.tsx",
                            lineNumber: 353,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/component/MetadataModal.tsx",
                    lineNumber: 341,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                    className: "flex-1 overflow-y-auto p-6 bg-white",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-8",
                        children: selectedTables.map((metadata, tableIndex)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "bg-white rounded-xl p-6 border border-gray-200 shadow-sm",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "text-lg font-bold text-gray-900 mb-5 flex items-center gap-2 pb-3 border-b border-gray-100",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "w-2.5 h-2.5 bg-blue-600 rounded-full"
                                            }, void 0, false, {
                                                fileName: "[project]/app/component/MetadataModal.tsx",
                                                lineNumber: 368,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            t("common.table") || "Tabela",
                                            ": ",
                                            metadata.table_name.substring(metadata.table_name.indexOf(".") + 1)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/component/MetadataModal.tsx",
                                        lineNumber: 367,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "grid grid-cols-1 md:grid-cols-2 gap-5",
                                        children: metadata.colunas.map((col, index)=>{
                                            // 1. Extrai apenas o nome da tabela (remove o schema, se houver)
                                            const justTable = metadata.table_name.includes(".") ? metadata.table_name.split(".").pop() : metadata.table_name;
                                            // 2. Monta as 3 possíveis chaves que podem estar no nosso State
                                            const keyWithSchema = `${metadata.table_name}.${col.nome}`; // Ex: public.users.name
                                            const keyWithTable = `${justTable}.${col.nome}`; // Ex: users.name
                                            const keyJustColumn = col.nome; // Ex: name
                                            // 3. Descobre qual é a chave correta procurando no objeto (do mais específico pro mais genérico)
                                            const correctKey = editedFields[keyWithSchema] ? keyWithSchema : editedFields[keyWithTable] ? keyWithTable : editedFields[keyJustColumn] ? keyJustColumn : null;
                                            // 4. Agora sim, pegamos os valores corretamente e separados!
                                            const editedField = correctKey ? editedFields[correctKey] : null;
                                            // console.log("Chave encontrada:", correctKey);
                                            // console.log("Estado do campo:", editedField);
                                            if (!editedField) return null;
                                            const isEnabled = correctKey ? enabledFields[correctKey] : false;
                                            const hasError = correctKey ? errors[correctKey] : "";
                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$ResultadosQueryComponent$2f$FieldEditor$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FieldEditor"], {
                                                col: col,
                                                qualifiedName: correctKey,
                                                metadata: metadata,
                                                editedField: editedField,
                                                isEnabled: isEnabled,
                                                hasError: hasError,
                                                onFieldChange: handleFieldChange,
                                                onToggleEdit: toggleEdit,
                                                onViewReference: handleViewReference
                                            }, `${correctKey}_${index}`, false, {
                                                fileName: "[project]/app/component/MetadataModal.tsx",
                                                lineNumber: 401,
                                                columnNumber: 23
                                            }, ("TURBOPACK compile-time value", void 0));
                                        })
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/MetadataModal.tsx",
                                        lineNumber: 372,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, `${metadata.table_name}_${tableIndex}`, true, {
                                fileName: "[project]/app/component/MetadataModal.tsx",
                                lineNumber: 366,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0)))
                    }, void 0, false, {
                        fileName: "[project]/app/component/MetadataModal.tsx",
                        lineNumber: 364,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                }, void 0, false, {
                    fileName: "[project]/app/component/MetadataModal.tsx",
                    lineNumber: 363,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$ResultadosQueryComponent$2f$ModalFooter$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    onDelete: confirmeDelet_open_modal_for_selection_table,
                    onCancel: handleClose,
                    onSave: handleSave,
                    isLoading: isLoading,
                    isDeleting: isDeleting,
                    isSaving: isLoading,
                    disableSave: !hasChanges || isLoading || isDeleting || Object.values(errors).some((error)=>error)
                }, void 0, false, {
                    fileName: "[project]/app/component/MetadataModal.tsx",
                    lineNumber: 422,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$ConfirmDeleteModal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    isOpen: showDeleteConfirm,
                    type: "single",
                    isDeleting: isDeleting,
                    onClose: ()=>setShowDeleteConfirm(false),
                    onConfirm: handleDelete
                }, void 0, false, {
                    fileName: "[project]/app/component/MetadataModal.tsx",
                    lineNumber: 433,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/app/component/MetadataModal.tsx",
            lineNumber: 338,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/app/component/MetadataModal.tsx",
        lineNumber: 330,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(RowDetailsModal, "XrbKCZRdZ2/IXSmAuaV9gC2e8Q8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useI18n"],
        __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$services$2f$popups$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePopupReference"],
        __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$useRowDelete$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRowDelete"]
    ];
});
_c = RowDetailsModal;
const __TURBOPACK__default__export__ = RowDetailsModal;
var _c;
__turbopack_context__.k.register(_c, "RowDetailsModal");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/component/InfoCard.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "InfoCard",
    ()=>InfoCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$clsx$40$2$2e$1$2e$1$2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
const InfoCard = ({ icon, label, count, color, compact = true })=>{
    _s();
    const countDisplay = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "InfoCard.useMemo[countDisplay]": ()=>{
            if (count === null || count === undefined) return "—";
            return count;
        }
    }["InfoCard.useMemo[countDisplay]"], [
        count
    ]);
    const colorClasses = {
        red: "text-red-600 bg-red-50 border-red-100",
        green: "text-green-600 bg-green-50 border-green-100",
        blue: "text-blue-600 bg-blue-50 border-blue-100",
        yellow: "text-yellow-600 bg-yellow-50 border-yellow-100",
        purple: "text-purple-600 bg-purple-50 border-purple-100",
        gray: "text-gray-600 bg-gray-50 border-gray-200",
        orange: "text-orange-600 bg-orange-50 border-orange-100",
        indigo: "text-indigo-600 bg-indigo-50 border-indigo-100"
    };
    // Verifica se é um texto longo (como uma string de versão de banco de dados) para não quebrar o layout,
    // substituindo a verificação hardcoded (label === "Versão") que atrapalharia a tradução.
    const isLongText = typeof count === "string" && count.length > 10;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$clsx$40$2$2e$1$2e$1$2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("flex items-center rounded-xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition-shadow", compact ? "px-3 py-2.5 gap-3" : "px-4 py-4 gap-4"),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$clsx$40$2$2e$1$2e$1$2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("flex items-center justify-center rounded-lg border shrink-0", compact ? "w-9 h-9 p-1.5" : "w-12 h-12 p-2.5", colorClasses[color]),
                children: icon
            }, void 0, false, {
                fileName: "[project]/app/component/InfoCard.tsx",
                lineNumber: 48,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col min-w-0 overflow-hidden",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$clsx$40$2$2e$1$2e$1$2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("font-bold text-gray-900", isLongText ? "text-xs leading-tight break-words whitespace-normal line-clamp-2" : "tabular-nums truncate", compact && !isLongText ? "text-base" : "", !compact && !isLongText ? "text-xl" : ""),
                        title: String(countDisplay),
                        children: countDisplay
                    }, void 0, false, {
                        fileName: "[project]/app/component/InfoCard.tsx",
                        lineNumber: 59,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$clsx$40$2$2e$1$2e$1$2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("text-gray-500 truncate font-medium", compact ? "text-xs mt-0.5" : "text-sm mt-1"),
                        children: label
                    }, void 0, false, {
                        fileName: "[project]/app/component/InfoCard.tsx",
                        lineNumber: 70,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/app/component/InfoCard.tsx",
                lineNumber: 58,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/app/component/InfoCard.tsx",
        lineNumber: 42,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(InfoCard, "HME/5D7hLJ9rZzsfo+52XWcs2dk=");
_c = InfoCard;
var _c;
__turbopack_context__.k.register(_c, "InfoCard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/component/LabeledSelect.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LabeledSelect",
    ()=>LabeledSelect
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/chevron-down.js [app-client] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/check.js [app-client] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/search.js [app-client] (ecmascript) <export default as Search>");
;
var _s = __turbopack_context__.k.signature();
;
;
const LabeledSelectComponent = ({ label, value, onChange, options, placeholder = "Selecione uma ou mais opções", disabled = false, maxSelections, searchable = true })=>{
    _s();
    const [isOpen, setIsOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [searchTerm, setSearchTerm] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const dropdownRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const searchInputRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    // Fecha dropdown ao clicar fora
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LabeledSelectComponent.useEffect": ()=>{
            const handleClickOutside = {
                "LabeledSelectComponent.useEffect.handleClickOutside": (event)=>{
                    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                        setIsOpen(false);
                        setSearchTerm("");
                    }
                }
            }["LabeledSelectComponent.useEffect.handleClickOutside"];
            document.addEventListener("mousedown", handleClickOutside);
            return ({
                "LabeledSelectComponent.useEffect": ()=>document.removeEventListener("mousedown", handleClickOutside)
            })["LabeledSelectComponent.useEffect"];
        }
    }["LabeledSelectComponent.useEffect"], []);
    // Foca no input ao abrir
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LabeledSelectComponent.useEffect": ()=>{
            if (isOpen && searchable) {
                searchInputRef.current?.focus();
            }
        }
    }["LabeledSelectComponent.useEffect"], [
        isOpen,
        searchable
    ]);
    // Labels selecionados
    const selectedLabels = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "LabeledSelectComponent.useMemo[selectedLabels]": ()=>{
            const values = Array.isArray(value) ? value : [
                value
            ];
            return values.map({
                "LabeledSelectComponent.useMemo[selectedLabels]": (val)=>options.find({
                        "LabeledSelectComponent.useMemo[selectedLabels]": (o)=>o.value === val
                    }["LabeledSelectComponent.useMemo[selectedLabels]"])?.label || val
            }["LabeledSelectComponent.useMemo[selectedLabels]"]);
        }
    }["LabeledSelectComponent.useMemo[selectedLabels]"], [
        value,
        options
    ]);
    // Texto do botão
    const displayText = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "LabeledSelectComponent.useMemo[displayText]": ()=>{
            if (selectedLabels.length === 0) return placeholder;
            if (selectedLabels.length === 1) return selectedLabels[0];
            return `${selectedLabels.length} opções selecionadas`;
        }
    }["LabeledSelectComponent.useMemo[displayText]"], [
        selectedLabels,
        placeholder
    ]);
    // Opções filtradas
    const filteredOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "LabeledSelectComponent.useMemo[filteredOptions]": ()=>{
            if (!searchTerm) return options;
            const lower = searchTerm.toLowerCase();
            return options.filter({
                "LabeledSelectComponent.useMemo[filteredOptions]": (opt)=>opt.label.toLowerCase().includes(lower)
            }["LabeledSelectComponent.useMemo[filteredOptions]"]);
        }
    }["LabeledSelectComponent.useMemo[filteredOptions]"], [
        searchTerm,
        options
    ]);
    const handleToggle = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "LabeledSelectComponent.useCallback[handleToggle]": ()=>{
            if (!disabled) {
                setIsOpen({
                    "LabeledSelectComponent.useCallback[handleToggle]": (prev)=>!prev
                }["LabeledSelectComponent.useCallback[handleToggle]"]);
                setSearchTerm("");
            }
        }
    }["LabeledSelectComponent.useCallback[handleToggle]"], [
        disabled
    ]);
    const handleOptionClick = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "LabeledSelectComponent.useCallback[handleOptionClick]": (optionValue)=>{
            const isSelected = value.includes(optionValue);
            if (isSelected) {
                onChange(optionValue);
            } else if (!maxSelections || value.length < maxSelections) {
                onChange(optionValue);
            }
        }
    }["LabeledSelectComponent.useCallback[handleOptionClick]"], [
        value,
        onChange,
        maxSelections
    ]);
    const handleClearAll = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "LabeledSelectComponent.useCallback[handleClearAll]": ()=>onChange("")
    }["LabeledSelectComponent.useCallback[handleClearAll]"], [
        onChange
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-full",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                className: "block text-sm font-semibold text-gray-800 mb-2",
                children: [
                    label,
                    maxSelections && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-xs font-normal text-gray-500 ml-1",
                        children: [
                            "(máx. ",
                            maxSelections,
                            ")"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/component/LabeledSelect.tsx",
                        lineNumber: 106,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/app/component/LabeledSelect.tsx",
                lineNumber: 103,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative",
                ref: dropdownRef,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: handleToggle,
                        disabled: disabled,
                        className: `
            w-full flex items-center justify-between p-3 
            border-2 rounded-xl transition-all duration-200
            ${disabled ? "bg-gray-100 border-gray-200 cursor-not-allowed text-gray-400" : isOpen ? "border-blue-500 shadow-lg ring-4 ring-blue-500/10" : "border-gray-200 hover:border-gray-300 hover:shadow-md"}
            ${selectedLabels.length > 0 ? "text-gray-900" : "text-gray-500"}
          `,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "truncate text-left",
                                children: displayText
                            }, void 0, false, {
                                fileName: "[project]/app/component/LabeledSelect.tsx",
                                lineNumber: 131,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                className: `ml-2 h-5 w-5 text-gray-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`
                            }, void 0, false, {
                                fileName: "[project]/app/component/LabeledSelect.tsx",
                                lineNumber: 132,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/component/LabeledSelect.tsx",
                        lineNumber: 114,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    isOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute z-50 w-full mt-2 bg-white border border-gray-200 rounded-xl shadow-xl max-h-80 overflow-hidden",
                        children: [
                            searchable && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "p-3 border-b border-gray-100",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "relative",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                            className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400"
                                        }, void 0, false, {
                                            fileName: "[project]/app/component/LabeledSelect.tsx",
                                            lineNumber: 146,
                                            columnNumber: 19
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            ref: searchInputRef,
                                            type: "text",
                                            placeholder: "Buscar opções...",
                                            value: searchTerm,
                                            onChange: (e)=>setSearchTerm(e.target.value),
                                            className: "w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        }, void 0, false, {
                                            fileName: "[project]/app/component/LabeledSelect.tsx",
                                            lineNumber: 147,
                                            columnNumber: 19
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/component/LabeledSelect.tsx",
                                    lineNumber: 145,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/app/component/LabeledSelect.tsx",
                                lineNumber: 144,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0)),
                            value.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "p-2 border-b border-gray-100",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: handleClearAll,
                                    className: "w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors",
                                    children: "Limpar todas as seleções"
                                }, void 0, false, {
                                    fileName: "[project]/app/component/LabeledSelect.tsx",
                                    lineNumber: 162,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/app/component/LabeledSelect.tsx",
                                lineNumber: 161,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "max-h-60 overflow-y-auto",
                                children: filteredOptions.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "p-4 text-center text-gray-500 text-sm",
                                    children: searchTerm ? "Nenhuma opção encontrada" : "Nenhuma opção disponível"
                                }, void 0, false, {
                                    fileName: "[project]/app/component/LabeledSelect.tsx",
                                    lineNumber: 174,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0)) : filteredOptions.map((option)=>{
                                    const isSelected = value.includes(option.value);
                                    const isDisabled = !isSelected && maxSelections && value.length >= maxSelections;
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>!isDisabled && handleOptionClick(option.value),
                                        disabled: !!isDisabled,
                                        className: `
                        w-full flex items-center justify-between p-3 text-left transition-colors
                        ${isDisabled ? "text-gray-400 cursor-not-allowed" : isSelected ? "bg-blue-50 text-blue-700 hover:bg-blue-100" : "text-gray-700 hover:bg-gray-50"}
                      `,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "flex-1 truncate",
                                                children: option.label
                                            }, void 0, false, {
                                                fileName: "[project]/app/component/LabeledSelect.tsx",
                                                lineNumber: 199,
                                                columnNumber: 23
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            isSelected && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                                className: "h-4 w-4 text-blue-600 ml-2 flex-shrink-0"
                                            }, void 0, false, {
                                                fileName: "[project]/app/component/LabeledSelect.tsx",
                                                lineNumber: 201,
                                                columnNumber: 25
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, option.value, true, {
                                        fileName: "[project]/app/component/LabeledSelect.tsx",
                                        lineNumber: 184,
                                        columnNumber: 21
                                    }, ("TURBOPACK compile-time value", void 0));
                                })
                            }, void 0, false, {
                                fileName: "[project]/app/component/LabeledSelect.tsx",
                                lineNumber: 172,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/component/LabeledSelect.tsx",
                        lineNumber: 141,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/app/component/LabeledSelect.tsx",
                lineNumber: 113,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            value.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-3 flex flex-wrap gap-2",
                children: selectedLabels.map((lbl, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "inline-flex items-center px-3 py-1 bg-gradient-to-r from-blue-500 to-blue-600 text-white text-sm rounded-full shadow-sm hover:shadow-md transition-shadow",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "truncate max-w-32",
                                children: lbl
                            }, void 0, false, {
                                fileName: "[project]/app/component/LabeledSelect.tsx",
                                lineNumber: 220,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>handleOptionClick(value[index]),
                                className: "ml-2 hover:bg-white/20 rounded-full p-0.5 transition-colors",
                                "aria-label": `Remover ${lbl}`,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                    className: "h-3 w-3"
                                }, void 0, false, {
                                    fileName: "[project]/app/component/LabeledSelect.tsx",
                                    lineNumber: 226,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/app/component/LabeledSelect.tsx",
                                lineNumber: 221,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, value[index], true, {
                        fileName: "[project]/app/component/LabeledSelect.tsx",
                        lineNumber: 216,
                        columnNumber: 13
                    }, ("TURBOPACK compile-time value", void 0)))
            }, void 0, false, {
                fileName: "[project]/app/component/LabeledSelect.tsx",
                lineNumber: 214,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0)),
            maxSelections && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-2 text-xs text-gray-500",
                children: [
                    value.length,
                    " de ",
                    maxSelections,
                    " selecionados"
                ]
            }, void 0, true, {
                fileName: "[project]/app/component/LabeledSelect.tsx",
                lineNumber: 235,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/app/component/LabeledSelect.tsx",
        lineNumber: 101,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(LabeledSelectComponent, "SqCRgCI1XtcvTx+wtyQnbpFjGrE=");
_c = LabeledSelectComponent;
const LabeledSelect = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].memo(LabeledSelectComponent);
_c1 = LabeledSelect;
var _c, _c1;
__turbopack_context__.k.register(_c, "LabeledSelectComponent");
__turbopack_context__.k.register(_c1, "LabeledSelect");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/component/ForeignKeySelect.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ForeignKeySelect",
    ()=>ForeignKeySelect
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/chevron-down.js [app-client] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/search.js [app-client] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/check.js [app-client] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$key$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Key$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/key.js [app-client] (ecmascript) <export default as Key>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$refresh$2d$cw$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RefreshCw$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/refresh-cw.js [app-client] (ecmascript) <export default as RefreshCw>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/circle-alert.js [app-client] (ecmascript) <export default as AlertCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/loader-circle.js [app-client] (ecmascript) <export default as Loader2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/chevron-left.js [app-client] (ecmascript) <export default as ChevronLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/chevron-right.js [app-client] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$services$2f$useFetch$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/services/useFetch.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$func$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/util/func.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
function ForeignKeySelect({ referencedTable, referencedField, value, onChange, placeholder = "Escolha uma opção...", disabled = false, required = false, error, className = "", allowClear = false, maxHeight = 256, searchPlaceholder = "Buscar..." }) {
    _s();
    const [isOpen, setIsOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [search, setSearch] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [highlightedIndex, setHighlightedIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(-1);
    const [page, setPage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(1);
    const [totalRows, setTotalRows] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const limit = 50;
    const offset = (page - 1) * limit;
    const searchRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const dropdownRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const buttonRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    // 🔹 Configuração dinâmica da requisição
    const fetchConfig = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ForeignKeySelect.useMemo[fetchConfig]": ()=>({
                initialData: {},
                method: "POST",
                body: {
                    baseTable: referencedTable,
                    select: [],
                    table_list: [
                        referencedTable
                    ],
                    joins: {},
                    where: search ? [
                        {
                            table: referencedTable,
                            column: referencedField,
                            operator: "ILIKE",
                            value: `%${search}%`
                        }
                    ] : [],
                    limit,
                    offset
                },
                config: {
                    withCredentials: true
                }
            })
    }["ForeignKeySelect.useMemo[fetchConfig]"], [
        referencedTable,
        referencedField,
        search,
        page,
        offset
    ]);
    const { data, loading, error: fetchError, refetch } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$services$2f$useFetch$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useFetch"])(`/exe/execute_query/`, fetchConfig);
    // 🔹 Atualiza o total de registros, se disponível
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ForeignKeySelect.useEffect": ()=>{
            if (data?.totalResults) setTotalRows(data.totalResults);
        }
    }["ForeignKeySelect.useEffect"], [
        data
    ]);
    const options = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ForeignKeySelect.useMemo[options]": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$func$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mapToForeignKeyOptions"])(data?.preview || [], referencedField)
    }["ForeignKeySelect.useMemo[options]"], [
        data,
        referencedField
    ]);
    // 🔹 Opção selecionada
    const selectedOption = options?.find((opt)=>opt.id === value);
    const selectedLabel = selectedOption?.dados || "";
    const handleSelect = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ForeignKeySelect.useCallback[handleSelect]": (option)=>{
            onChange(option.id, option);
            setIsOpen(false);
            setSearch("");
            setHighlightedIndex(-1);
        }
    }["ForeignKeySelect.useCallback[handleSelect]"], [
        onChange
    ]);
    const handleClear = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ForeignKeySelect.useCallback[handleClear]": (e)=>{
            e.stopPropagation();
            onChange("", null);
        }
    }["ForeignKeySelect.useCallback[handleClear]"], [
        onChange
    ]);
    const handleRefresh = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ForeignKeySelect.useCallback[handleRefresh]": async (e)=>{
            e.stopPropagation();
            await refetch();
        }
    }["ForeignKeySelect.useCallback[handleRefresh]"], [
        refetch
    ]);
    const handleToggle = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ForeignKeySelect.useCallback[handleToggle]": ()=>{
            if (disabled) return;
            setIsOpen({
                "ForeignKeySelect.useCallback[handleToggle]": (prev)=>!prev
            }["ForeignKeySelect.useCallback[handleToggle]"]);
            setSearch("");
            setPage(1);
        }
    }["ForeignKeySelect.useCallback[handleToggle]"], [
        disabled
    ]);
    // 🔹 Paginação
    const handleNextPage = ()=>setPage((prev)=>prev + 1);
    const handlePrevPage = ()=>setPage((prev)=>Math.max(1, prev - 1));
    const totalPages = totalRows ? Math.ceil(totalRows / limit) : 1;
    const OptionItem = ({ option, index })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            onClick: ()=>handleSelect(option),
            onMouseEnter: ()=>setHighlightedIndex(index),
            className: `w-full text-left px-4 py-3 transition-colors flex items-center justify-between group
                ${highlightedIndex === index ? "bg-blue-100" : value === option.id ? "bg-blue-50 text-blue-600" : "hover:bg-gray-50 text-gray-700"}`,
            role: "option",
            "aria-selected": value === option.id,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "min-w-0 flex-1",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "font-medium text-sm truncate",
                            children: option.dados
                        }, void 0, false, {
                            fileName: "[project]/app/component/ForeignKeySelect.tsx",
                            lineNumber: 137,
                            columnNumber: 17
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-xs text-gray-500",
                            children: [
                                "ID: ",
                                option.id
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/component/ForeignKeySelect.tsx",
                            lineNumber: 138,
                            columnNumber: 17
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/component/ForeignKeySelect.tsx",
                    lineNumber: 136,
                    columnNumber: 13
                }, this),
                value === option.id && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                    className: "w-4 h-4 text-blue-600 flex-shrink-0 ml-2"
                }, void 0, false, {
                    fileName: "[project]/app/component/ForeignKeySelect.tsx",
                    lineNumber: 140,
                    columnNumber: 37
                }, this)
            ]
        }, option.id, true, {
            fileName: "[project]/app/component/ForeignKeySelect.tsx",
            lineNumber: 125,
            columnNumber: 9
        }, this);
    const getStatusClasses = ()=>{
        if (error) return "border-red-300 ring-2 ring-red-100 bg-red-50";
        if (isOpen) return "border-blue-500 ring-2 ring-blue-100 bg-blue-50";
        if (disabled) return "border-gray-200 bg-gray-50 cursor-not-allowed";
        return "border-gray-300 hover:border-gray-400 bg-white";
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `relative w-full ${className}`,
        ref: dropdownRef,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-2 mb-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "flex items-center text-xs px-2 py-1 rounded-full bg-green-100 text-green-700 font-medium",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$key$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Key$3e$__["Key"], {
                                className: "w-3 h-3 mr-1"
                            }, void 0, false, {
                                fileName: "[project]/app/component/ForeignKeySelect.tsx",
                                lineNumber: 156,
                                columnNumber: 21
                            }, this),
                            `${referencedTable}.${referencedField}`
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/component/ForeignKeySelect.tsx",
                        lineNumber: 155,
                        columnNumber: 17
                    }, this),
                    required && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-red-500 text-xs",
                        children: "*"
                    }, void 0, false, {
                        fileName: "[project]/app/component/ForeignKeySelect.tsx",
                        lineNumber: 159,
                        columnNumber: 30
                    }, this),
                    loading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                        className: "w-3 h-3 animate-spin text-blue-500"
                    }, void 0, false, {
                        fileName: "[project]/app/component/ForeignKeySelect.tsx",
                        lineNumber: 160,
                        columnNumber: 29
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/component/ForeignKeySelect.tsx",
                lineNumber: 154,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                ref: buttonRef,
                type: "button",
                onClick: handleToggle,
                disabled: disabled,
                className: `w-full flex items-center justify-between px-4 py-3 text-left rounded-lg transition-all duration-200 ${getStatusClasses()}`,
                "aria-haspopup": "listbox",
                "aria-expanded": isOpen,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-1 min-w-0",
                        children: selectedLabel ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-sm text-gray-900 font-medium",
                                    children: selectedLabel
                                }, void 0, false, {
                                    fileName: "[project]/app/component/ForeignKeySelect.tsx",
                                    lineNumber: 176,
                                    columnNumber: 29
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-xs text-gray-500",
                                    children: [
                                        "ID: ",
                                        value
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/component/ForeignKeySelect.tsx",
                                    lineNumber: 177,
                                    columnNumber: 29
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/component/ForeignKeySelect.tsx",
                            lineNumber: 175,
                            columnNumber: 25
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-sm text-gray-500",
                            children: placeholder
                        }, void 0, false, {
                            fileName: "[project]/app/component/ForeignKeySelect.tsx",
                            lineNumber: 180,
                            columnNumber: 25
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/component/ForeignKeySelect.tsx",
                        lineNumber: 173,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-1 ml-2",
                        children: [
                            allowClear && value && !disabled && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                role: "button",
                                onClick: handleClear,
                                className: "p-1 hover:bg-gray-200 rounded-full transition-colors",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                    className: "w-3 h-3 text-gray-400"
                                }, void 0, false, {
                                    fileName: "[project]/app/component/ForeignKeySelect.tsx",
                                    lineNumber: 191,
                                    columnNumber: 29
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/app/component/ForeignKeySelect.tsx",
                                lineNumber: 186,
                                columnNumber: 25
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                role: "button",
                                onClick: handleRefresh,
                                className: "p-1 hover:bg-gray-200 rounded-full transition-colors",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$refresh$2d$cw$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RefreshCw$3e$__["RefreshCw"], {
                                    className: `w-3 h-3 text-gray-400 ${loading ? 'animate-spin' : ''}`
                                }, void 0, false, {
                                    fileName: "[project]/app/component/ForeignKeySelect.tsx",
                                    lineNumber: 199,
                                    columnNumber: 25
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/app/component/ForeignKeySelect.tsx",
                                lineNumber: 194,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                className: `w-4 h-4 text-gray-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`
                            }, void 0, false, {
                                fileName: "[project]/app/component/ForeignKeySelect.tsx",
                                lineNumber: 201,
                                columnNumber: 21
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/component/ForeignKeySelect.tsx",
                        lineNumber: 184,
                        columnNumber: 17
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/component/ForeignKeySelect.tsx",
                lineNumber: 164,
                columnNumber: 13
            }, this),
            error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-1 flex items-center gap-1 text-red-600 text-xs",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
                        className: "w-3 h-3"
                    }, void 0, false, {
                        fileName: "[project]/app/component/ForeignKeySelect.tsx",
                        lineNumber: 208,
                        columnNumber: 21
                    }, this),
                    error
                ]
            }, void 0, true, {
                fileName: "[project]/app/component/ForeignKeySelect.tsx",
                lineNumber: 207,
                columnNumber: 17
            }, this),
            fetchError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-1 flex items-center gap-1 text-red-600 text-xs",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
                        className: "w-3 h-3"
                    }, void 0, false, {
                        fileName: "[project]/app/component/ForeignKeySelect.tsx",
                        lineNumber: 214,
                        columnNumber: 21
                    }, this),
                    "Erro ao carregar dados"
                ]
            }, void 0, true, {
                fileName: "[project]/app/component/ForeignKeySelect.tsx",
                lineNumber: 213,
                columnNumber: 17
            }, this),
            isOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute z-[9999] backdrop-blur-sm w-full mt-2 bg-gray-800/40 border border-gray-300 rounded-xl shadow-xl",
                style: {
                    maxHeight
                },
                role: "listbox",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "p-4 border-b border-gray-200 bg-gray-50 rounded-t-xl",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "relative",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                    className: "absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400"
                                }, void 0, false, {
                                    fileName: "[project]/app/component/ForeignKeySelect.tsx",
                                    lineNumber: 225,
                                    columnNumber: 29
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    ref: searchRef,
                                    type: "text",
                                    placeholder: searchPlaceholder,
                                    value: search,
                                    onChange: (e)=>{
                                        setSearch(e.target.value);
                                        setPage(1);
                                    },
                                    className: "w-full pl-10 pr-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                }, void 0, false, {
                                    fileName: "[project]/app/component/ForeignKeySelect.tsx",
                                    lineNumber: 226,
                                    columnNumber: 29
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/component/ForeignKeySelect.tsx",
                            lineNumber: 224,
                            columnNumber: 25
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/component/ForeignKeySelect.tsx",
                        lineNumber: 223,
                        columnNumber: 21
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "max-h-48 overflow-y-auto",
                        children: loading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center justify-center py-8",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                    className: "w-5 h-5 animate-spin text-blue-500 mr-2"
                                }, void 0, false, {
                                    fileName: "[project]/app/component/ForeignKeySelect.tsx",
                                    lineNumber: 240,
                                    columnNumber: 33
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-sm text-gray-500",
                                    children: "Carregando..."
                                }, void 0, false, {
                                    fileName: "[project]/app/component/ForeignKeySelect.tsx",
                                    lineNumber: 241,
                                    columnNumber: 33
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/component/ForeignKeySelect.tsx",
                            lineNumber: 239,
                            columnNumber: 29
                        }, this) : options.length > 0 ? options.map((opt, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(OptionItem, {
                                option: opt,
                                index: i
                            }, opt.id, false, {
                                fileName: "[project]/app/component/ForeignKeySelect.tsx",
                                lineNumber: 245,
                                columnNumber: 33
                            }, this)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "px-4 py-6 text-center text-gray-500 text-sm",
                            children: "Nenhum resultado"
                        }, void 0, false, {
                            fileName: "[project]/app/component/ForeignKeySelect.tsx",
                            lineNumber: 248,
                            columnNumber: 29
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/component/ForeignKeySelect.tsx",
                        lineNumber: 237,
                        columnNumber: 21
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between px-4 py-2 border-t border-gray-200 bg-gray-50",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: handlePrevPage,
                                disabled: page === 1 || loading,
                                className: "flex items-center gap-1 text-sm text-gray-600 hover:text-blue-600 disabled:opacity-40",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__["ChevronLeft"], {
                                        className: "w-4 h-4"
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/ForeignKeySelect.tsx",
                                        lineNumber: 259,
                                        columnNumber: 29
                                    }, this),
                                    " Anterior"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/component/ForeignKeySelect.tsx",
                                lineNumber: 254,
                                columnNumber: 25
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-xs text-gray-500",
                                children: [
                                    "Página ",
                                    page,
                                    " de ",
                                    totalPages
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/component/ForeignKeySelect.tsx",
                                lineNumber: 261,
                                columnNumber: 25
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: handleNextPage,
                                disabled: page >= totalPages || loading,
                                className: "flex items-center gap-1 text-sm text-gray-600 hover:text-blue-600 disabled:opacity-40",
                                children: [
                                    "Próxima ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                        className: "w-4 h-4"
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/ForeignKeySelect.tsx",
                                        lineNumber: 269,
                                        columnNumber: 37
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/component/ForeignKeySelect.tsx",
                                lineNumber: 264,
                                columnNumber: 25
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/component/ForeignKeySelect.tsx",
                        lineNumber: 253,
                        columnNumber: 21
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/component/ForeignKeySelect.tsx",
                lineNumber: 221,
                columnNumber: 17
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/component/ForeignKeySelect.tsx",
        lineNumber: 152,
        columnNumber: 9
    }, this);
}
_s(ForeignKeySelect, "QDbUDAkUhwH33om8oymEJw2ytlA=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$services$2f$useFetch$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useFetch"]
    ];
});
_c = ForeignKeySelect;
var _c;
__turbopack_context__.k.register(_c, "ForeignKeySelect");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/component/criar-registro.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$key$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Key$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/key.js [app-client] (ecmascript) <export default as Key>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$save$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Save$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/save.js [app-client] (ecmascript) <export default as Save>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/circle-alert.js [app-client] (ecmascript) <export default as AlertCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$database$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Database$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/database.js [app-client] (ecmascript) <export default as Database>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/loader-circle.js [app-client] (ecmascript) <export default as Loader2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/util/index.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$ForeignKeySelect$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/component/ForeignKeySelect.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$axioCuston$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/context/axioCuston.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$DynamicInputByTypeWithNullable$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/component/DynamicInputByTypeWithNullable.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/context/I18nContext.tsx [app-client] (ecmascript)");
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
const CriarRegistroNovo = ({ isOpen, onClose, informacaosOftables, onSave })=>{
    _s();
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useI18n"])();
    const [editedFields, setEditedFields] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [errors, setErrors] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    // Tabelas selecionadas
    const selectedTables = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "CriarRegistroNovo.useMemo[selectedTables]": ()=>informacaosOftables ?? []
    }["CriarRegistroNovo.useMemo[selectedTables]"], [
        informacaosOftables
    ]);
    // Detecta se houve mudanças
    const hasChanges = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "CriarRegistroNovo.useMemo[hasChanges]": ()=>Object.values(editedFields).some({
                "CriarRegistroNovo.useMemo[hasChanges]": (field)=>field.hasChanged
            }["CriarRegistroNovo.useMemo[hasChanges]"])
    }["CriarRegistroNovo.useMemo[hasChanges]"], [
        editedFields
    ]);
    // Reset inicial
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CriarRegistroNovo.useEffect": ()=>{
            if (!isOpen || !informacaosOftables) {
                setEditedFields({});
                setErrors({});
                return;
            }
            // Inicializa campos vazios para criação
            const initialFields = {};
            informacaosOftables.forEach({
                "CriarRegistroNovo.useEffect": (table)=>{
                    table.colunas.forEach({
                        "CriarRegistroNovo.useEffect": (col)=>{
                            const key = `${table.table_name}.${col.nome}`;
                            initialFields[key] = {
                                value: "",
                                tableName: table.table_name,
                                hasChanged: false,
                                type_column: col.tipo
                            };
                        }
                    }["CriarRegistroNovo.useEffect"]);
                }
            }["CriarRegistroNovo.useEffect"]);
            setEditedFields(initialFields);
        }
    }["CriarRegistroNovo.useEffect"], [
        isOpen,
        informacaosOftables
    ]);
    // Atualiza campo
    const handleFieldChange = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CriarRegistroNovo.useCallback[handleFieldChange]": (key, value, tableName, columnType, isNullable)=>{
            let error = (0, __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["validateField"])(columnType, String(value));
            // Valida NOT NULL
            if (!isNullable && (value === "" || value === null || value === undefined)) {
                error = t("common.requiredField") || "Este campo é obrigatório.";
            }
            setErrors({
                "CriarRegistroNovo.useCallback[handleFieldChange]": (prev)=>({
                        ...prev,
                        [key]: error || ""
                    })
            }["CriarRegistroNovo.useCallback[handleFieldChange]"]);
            setEditedFields({
                "CriarRegistroNovo.useCallback[handleFieldChange]": (prev)=>({
                        ...prev,
                        [key]: {
                            value,
                            tableName,
                            hasChanged: true,
                            type_column: columnType
                        }
                    })
            }["CriarRegistroNovo.useCallback[handleFieldChange]"]);
        }
    }["CriarRegistroNovo.useCallback[handleFieldChange]"], [
        t
    ]);
    // Seleciona opção FK
    const handleFkSelect = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CriarRegistroNovo.useCallback[handleFkSelect]": (key, option, tableName, columnType)=>{
            handleFieldChange(key, option?.id || "", tableName, columnType);
        }
    }["CriarRegistroNovo.useCallback[handleFkSelect]"], [
        handleFieldChange
    ]);
    // Salvar novo registro
    const handleSave = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CriarRegistroNovo.useCallback[handleSave]": async ()=>{
            if (!onSave || !hasChanges) return;
            if (Object.values(errors).some({
                "CriarRegistroNovo.useCallback[handleSave]": (e)=>e
            }["CriarRegistroNovo.useCallback[handleSave]"])) {
                console.warn("Não é possível salvar: existem erros de validação");
                return;
            }
            if (!window.confirm(t("actions.confirmCreate") || "Tem certeza que deseja criar este registro?")) return;
            setIsLoading(true);
            try {
                const createdRow = Object.entries(editedFields).reduce({
                    "CriarRegistroNovo.useCallback[handleSave].createdRow": (acc, [key, field])=>{
                        if (!field.hasChanged) return acc;
                        const [tableName, column] = key.split(".");
                        if (!acc[tableName]) acc[tableName] = {};
                        acc[tableName][column] = {
                            value: String(field.value),
                            type_column: field.type_column
                        };
                        return acc;
                    }
                }["CriarRegistroNovo.useCallback[handleSave].createdRow"], {});
                console.log("Novo registro a ser salvo:", createdRow);
                await __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$axioCuston$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].post("/exe/insert_row", {
                    createdRow
                }, {
                    withCredentials: true
                });
                if (onSave) onSave(createdRow);
                onClose?.(); // Fecha modal após salvar
            } catch (err) {
                console.error("Erro ao salvar:", err);
            } finally{
                setIsLoading(false);
            }
        }
    }["CriarRegistroNovo.useCallback[handleSave]"], [
        onSave,
        hasChanges,
        errors,
        editedFields,
        onClose,
        t
    ]);
    // Fechar modal
    const handleClose = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CriarRegistroNovo.useCallback[handleClose]": ()=>{
            if (hasChanges && !window.confirm(t("actions.confirmDiscard") || "Você tem alterações não salvas. Deseja realmente fechar?")) {
                return;
            }
            onClose();
        }
    }["CriarRegistroNovo.useCallback[handleClose]"], [
        hasChanges,
        onClose,
        t
    ]);
    const handleOverlayClick = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CriarRegistroNovo.useCallback[handleOverlayClick]": (e)=>{
            if (e.target === e.currentTarget) handleClose();
        }
    }["CriarRegistroNovo.useCallback[handleOverlayClick]"], [
        handleClose
    ]);
    if (!isOpen || selectedTables.length === 0) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 bg-gray-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "modal-title",
        onClick: handleOverlayClick,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-white rounded-2xl shadow-xl w-full max-w-5xl max-h-[90vh] flex flex-col animate-in fade-in zoom-in duration-200",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                    className: "flex justify-between items-center border-b border-gray-200 p-6 bg-gray-50 rounded-t-2xl",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center border border-blue-200",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$database$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Database$3e$__["Database"], {
                                        className: "w-6 h-6 text-blue-600"
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/criar-registro.tsx",
                                        lineNumber: 183,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/app/component/criar-registro.tsx",
                                    lineNumber: 182,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            id: "modal-title",
                                            className: "text-xl font-bold text-gray-900",
                                            children: t("forms.createRecordTitle") || "Criar Novo Registro"
                                        }, void 0, false, {
                                            fileName: "[project]/app/component/criar-registro.tsx",
                                            lineNumber: 186,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-sm text-gray-500 font-medium mt-0.5",
                                            children: t("forms.createRecordDesc") || "Preencha os campos abaixo para inserir no banco de dados."
                                        }, void 0, false, {
                                            fileName: "[project]/app/component/criar-registro.tsx",
                                            lineNumber: 189,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/component/criar-registro.tsx",
                                    lineNumber: 185,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                hasChanges && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "hidden sm:flex ml-4 items-center gap-1.5 text-amber-700 text-xs font-bold bg-amber-50 px-2.5 py-1 rounded-md border border-amber-200",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
                                            className: "w-4 h-4"
                                        }, void 0, false, {
                                            fileName: "[project]/app/component/criar-registro.tsx",
                                            lineNumber: 195,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        t("forms.pendingChanges") || "Alterações pendentes"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/component/criar-registro.tsx",
                                    lineNumber: 194,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/component/criar-registro.tsx",
                            lineNumber: 181,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: handleClose,
                            className: "text-gray-400 hover:text-gray-700 hover:bg-gray-200 p-2 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500/50",
                            "aria-label": t("actions.close") || "Fechar modal",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                className: "w-5 h-5"
                            }, void 0, false, {
                                fileName: "[project]/app/component/criar-registro.tsx",
                                lineNumber: 205,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/app/component/criar-registro.tsx",
                            lineNumber: 200,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/component/criar-registro.tsx",
                    lineNumber: 180,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                    className: "flex-1 overflow-y-auto p-6 bg-white",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-8",
                        children: selectedTables.map((metadata, tableIndex)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "bg-white rounded-xl p-6 border border-gray-200 shadow-sm",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-3 mb-6 pb-4 border-b border-gray-100",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center border border-gray-200",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-gray-600 text-sm font-bold",
                                                    children: "T"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/component/criar-registro.tsx",
                                                    lineNumber: 220,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0))
                                            }, void 0, false, {
                                                fileName: "[project]/app/component/criar-registro.tsx",
                                                lineNumber: 219,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: "text-lg font-bold text-gray-900",
                                                children: metadata.table_name
                                            }, void 0, false, {
                                                fileName: "[project]/app/component/criar-registro.tsx",
                                                lineNumber: 222,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-xs font-bold text-gray-500 bg-gray-100 px-2 py-1 rounded-md ml-auto",
                                                children: [
                                                    metadata.colunas.length,
                                                    " ",
                                                    t("common.fields") || "campos"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/component/criar-registro.tsx",
                                                lineNumber: 225,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/component/criar-registro.tsx",
                                        lineNumber: 218,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6",
                                        children: metadata.colunas.map((col, index)=>{
                                            const qualifiedName = `${metadata.table_name}.${col.nome}`;
                                            const fieldState = editedFields[qualifiedName];
                                            if (!fieldState) return null;
                                            const hasError = errors[qualifiedName];
                                            const hasChanged = fieldState.hasChanged;
                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: `bg-gray-50 rounded-xl p-5 border transition-all duration-200 ${hasChanged ? "border-blue-300 bg-blue-50/30 ring-2 ring-blue-50" : hasError ? "border-red-300 bg-red-50/30 ring-2 ring-red-50" : "border-gray-200"}`,
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        htmlFor: qualifiedName,
                                                        className: "block text-sm font-medium text-gray-700 mb-3",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex flex-wrap items-center gap-2 mb-2",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: `text-sm ${hasChanged ? "text-blue-700 font-bold" : "text-gray-900 font-semibold"}`,
                                                                    children: [
                                                                        col.nome,
                                                                        !col.is_nullable && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-red-500 ml-0.5",
                                                                            children: "*"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/component/criar-registro.tsx",
                                                                            lineNumber: 262,
                                                                            columnNumber: 52
                                                                        }, ("TURBOPACK compile-time value", void 0))
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/app/component/criar-registro.tsx",
                                                                    lineNumber: 256,
                                                                    columnNumber: 29
                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                col.is_primary_key && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$util$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
                                                                    color: "yellow",
                                                                    icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$key$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Key$3e$__["Key"], {
                                                                        className: "w-3 h-3"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/component/criar-registro.tsx",
                                                                        lineNumber: 266,
                                                                        columnNumber: 59
                                                                    }, void 0),
                                                                    text: "PK"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/component/criar-registro.tsx",
                                                                    lineNumber: 266,
                                                                    columnNumber: 31
                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                col.is_auto_increment && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$util$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
                                                                    color: "blue",
                                                                    text: "AUTO"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/component/criar-registro.tsx",
                                                                    lineNumber: 270,
                                                                    columnNumber: 31
                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$util$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
                                                                    color: "gray",
                                                                    text: col.tipo
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/component/criar-registro.tsx",
                                                                    lineNumber: 273,
                                                                    columnNumber: 29
                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                hasChanged && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$util$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
                                                                    color: "blue",
                                                                    text: t("common.changed") || "Alterado"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/component/criar-registro.tsx",
                                                                    lineNumber: 275,
                                                                    columnNumber: 44
                                                                }, ("TURBOPACK compile-time value", void 0))
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/component/criar-registro.tsx",
                                                            lineNumber: 255,
                                                            columnNumber: 27
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/component/criar-registro.tsx",
                                                        lineNumber: 251,
                                                        columnNumber: 25
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-gray-900",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$DynamicInputByTypeWithNullable$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                                is_nullable: col.is_nullable,
                                                                enum_values: col.enum_valores_encontrados,
                                                                type: col.tipo,
                                                                value: fieldState.value,
                                                                onChange: (val)=>handleFieldChange(qualifiedName, val, metadata.table_name, col.tipo, col.is_nullable),
                                                                disabled: col.is_auto_increment,
                                                                "aria-invalid": !!hasError
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/component/criar-registro.tsx",
                                                                lineNumber: 280,
                                                                columnNumber: 27
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            col.is_foreign_key && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "mt-2",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$ForeignKeySelect$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ForeignKeySelect"], {
                                                                    referencedTable: col.referenced_table,
                                                                    referencedField: col.field_references,
                                                                    value: fieldState.value,
                                                                    onChange: (valor, option)=>handleFkSelect(qualifiedName, option, metadata.table_name, col.tipo)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/component/criar-registro.tsx",
                                                                    lineNumber: 299,
                                                                    columnNumber: 31
                                                                }, ("TURBOPACK compile-time value", void 0))
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/component/criar-registro.tsx",
                                                                lineNumber: 298,
                                                                columnNumber: 29
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/component/criar-registro.tsx",
                                                        lineNumber: 279,
                                                        columnNumber: 25
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    hasError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "mt-2 flex items-center gap-1.5 text-red-600 text-xs font-medium",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
                                                                className: "w-3.5 h-3.5"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/component/criar-registro.tsx",
                                                                lineNumber: 313,
                                                                columnNumber: 29
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            hasError
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/component/criar-registro.tsx",
                                                        lineNumber: 312,
                                                        columnNumber: 27
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, `${qualifiedName}_${index}`, true, {
                                                fileName: "[project]/app/component/criar-registro.tsx",
                                                lineNumber: 241,
                                                columnNumber: 23
                                            }, ("TURBOPACK compile-time value", void 0));
                                        })
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/criar-registro.tsx",
                                        lineNumber: 231,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, `${metadata.table_name}_${tableIndex}`, true, {
                                fileName: "[project]/app/component/criar-registro.tsx",
                                lineNumber: 213,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0)))
                    }, void 0, false, {
                        fileName: "[project]/app/component/criar-registro.tsx",
                        lineNumber: 211,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                }, void 0, false, {
                    fileName: "[project]/app/component/criar-registro.tsx",
                    lineNumber: 210,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
                    className: "flex justify-end gap-3 p-5 border-t border-gray-200 bg-gray-50 rounded-b-2xl",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: handleClose,
                            className: "px-5 py-2.5 text-sm font-medium rounded-lg bg-white border border-gray-300 text-gray-700 hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-400",
                            disabled: isLoading,
                            children: t("actions.cancel") || "Cancelar"
                        }, void 0, false, {
                            fileName: "[project]/app/component/criar-registro.tsx",
                            lineNumber: 328,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: handleSave,
                            disabled: !hasChanges || isLoading || Object.values(errors).some((e)=>e),
                            className: "px-5 py-2.5 text-sm font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-blue-500/50",
                            children: isLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                        className: "w-4 h-4 animate-spin"
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/criar-registro.tsx",
                                        lineNumber: 343,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    t("actions.saving") || "Salvando..."
                                ]
                            }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$save$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Save$3e$__["Save"], {
                                        className: "w-4 h-4"
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/criar-registro.tsx",
                                        lineNumber: 348,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    t("actions.createRecord") || "Criar novo registro"
                                ]
                            }, void 0, true)
                        }, void 0, false, {
                            fileName: "[project]/app/component/criar-registro.tsx",
                            lineNumber: 336,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/component/criar-registro.tsx",
                    lineNumber: 327,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/app/component/criar-registro.tsx",
            lineNumber: 177,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/app/component/criar-registro.tsx",
        lineNumber: 170,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(CriarRegistroNovo, "1edGH+B23bmNuoWFBdTd44/kDds=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useI18n"]
    ];
});
_c = CriarRegistroNovo;
const __TURBOPACK__default__export__ = CriarRegistroNovo;
var _c;
__turbopack_context__.k.register(_c, "CriarRegistroNovo");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/component/ModalIntermediario.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ModalAutoCreate
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$save$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Save$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/save.js [app-client] (ecmascript) <export default as Save>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/circle-alert.js [app-client] (ecmascript) <export default as AlertCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/plus.js [app-client] (ecmascript) <export default as Plus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/trash-2.js [app-client] (ecmascript) <export default as Trash2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$DynamicInputByType$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/component/DynamicInputByType.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$axioCuston$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/context/axioCuston.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
function ModalAutoCreate({ isOpen, onClose, onConfirm, setModelDeCriacaoDeRegistro, metadataList }) {
    _s();
    const [tabelas, setTabelas] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [quantidade, setQuantidade] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(1);
    const [camposPadronizados, setCamposPadronizados] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [chooseOp, setChooseOp] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [errors, setErrors] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    // Campos válidos para TODAS as tabelas escolhidas (interseção)
    const camposValidos = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ModalAutoCreate.useMemo[camposValidos]": ()=>{
            if (!metadataList?.length || !tabelas.length) return [];
            // Para múltiplas tabelas, só mostrar campos que existem em TODAS
            const tabelasSelecionadas = metadataList.filter({
                "ModalAutoCreate.useMemo[camposValidos].tabelasSelecionadas": (t)=>tabelas.includes(t.table_name)
            }["ModalAutoCreate.useMemo[camposValidos].tabelasSelecionadas"]);
            if (tabelasSelecionadas.length === 1) {
                return tabelasSelecionadas[0].colunas.filter({
                    "ModalAutoCreate.useMemo[camposValidos]": (c)=>!c.is_auto_increment && !c.is_primary_key
                }["ModalAutoCreate.useMemo[camposValidos]"]);
            }
            return tabelasSelecionadas.flatMap({
                "ModalAutoCreate.useMemo[camposValidos]": (tabela)=>tabela.colunas.filter({
                        "ModalAutoCreate.useMemo[camposValidos]": (c)=>!c.is_auto_increment && !c.is_primary_key
                    }["ModalAutoCreate.useMemo[camposValidos]"])
            }["ModalAutoCreate.useMemo[camposValidos]"]);
        }
    }["ModalAutoCreate.useMemo[camposValidos]"], [
        metadataList,
        tabelas
    ]);
    // Campos disponíveis (não selecionados ainda)
    const camposDisponiveis = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ModalAutoCreate.useMemo[camposDisponiveis]": ()=>{
            const camposJaSelecionados = new Set(camposPadronizados.map({
                "ModalAutoCreate.useMemo[camposDisponiveis]": (cp)=>cp.campo
            }["ModalAutoCreate.useMemo[camposDisponiveis]"]).filter(Boolean));
            return camposValidos.filter({
                "ModalAutoCreate.useMemo[camposDisponiveis]": (c)=>!camposJaSelecionados.has(c.nome)
            }["ModalAutoCreate.useMemo[camposDisponiveis]"]);
        }
    }["ModalAutoCreate.useMemo[camposDisponiveis]"], [
        camposValidos,
        camposPadronizados
    ]);
    const validarFormulario = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ModalAutoCreate.useCallback[validarFormulario]": ()=>{
            const newErrors = {};
            if (!tabelas.length) {
                newErrors.tabelas = "Selecione pelo menos uma tabela";
            }
            if (quantidade < 1 || quantidade > 1000) {
                newErrors.quantidade = "Quantidade deve estar entre 1 e 1000";
            }
            // Validar campos padronizados
            camposPadronizados.forEach({
                "ModalAutoCreate.useCallback[validarFormulario]": (cp)=>{
                    if (cp.campo && !cp.valor.trim()) {
                        newErrors[`campo_${cp.id}`] = "Campo selecionado deve ter um valor";
                    }
                    if (!cp.campo && cp.valor.trim()) {
                        newErrors[`campo_${cp.id}`] = "Valor preenchido deve ter um campo selecionado";
                    }
                }
            }["ModalAutoCreate.useCallback[validarFormulario]"]);
            // Verificar duplicatas
            const camposDuplicados = camposPadronizados.map({
                "ModalAutoCreate.useCallback[validarFormulario].camposDuplicados": (cp)=>cp.campo
            }["ModalAutoCreate.useCallback[validarFormulario].camposDuplicados"]).filter(Boolean).filter({
                "ModalAutoCreate.useCallback[validarFormulario].camposDuplicados": (campo, index, array)=>array.indexOf(campo) !== index
            }["ModalAutoCreate.useCallback[validarFormulario].camposDuplicados"]);
            if (camposDuplicados.length > 0) {
                camposDuplicados.forEach({
                    "ModalAutoCreate.useCallback[validarFormulario]": (campo)=>{
                        const campoId = camposPadronizados.find({
                            "ModalAutoCreate.useCallback[validarFormulario]": (cp)=>cp.campo === campo
                        }["ModalAutoCreate.useCallback[validarFormulario]"])?.id;
                        if (campoId) {
                            newErrors[`campo_${campoId}`] = "Campo duplicado";
                        }
                    }
                }["ModalAutoCreate.useCallback[validarFormulario]"]);
            }
            setErrors(newErrors);
            return Object.keys(newErrors).length === 0;
        }
    }["ModalAutoCreate.useCallback[validarFormulario]"], [
        tabelas,
        quantidade,
        camposPadronizados
    ]);
    const resetForm = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ModalAutoCreate.useCallback[resetForm]": ()=>{
            setTabelas([]);
            setQuantidade(1);
            setCamposPadronizados([]);
            setErrors({});
            setChooseOp(0);
        }
    }["ModalAutoCreate.useCallback[resetForm]"], []);
    const handleConfirm = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ModalAutoCreate.useCallback[handleConfirm]": async ()=>{
            if (!validarFormulario()) return;
            const configs = tabelas.map({
                "ModalAutoCreate.useCallback[handleConfirm].configs": (tableName)=>{
                    const tabelaSelecionada = metadataList.find({
                        "ModalAutoCreate.useCallback[handleConfirm].configs.tabelaSelecionada": (t)=>t.table_name === tableName
                    }["ModalAutoCreate.useCallback[handleConfirm].configs.tabelaSelecionada"]);
                    const camposValidosTabela = camposPadronizados.filter({
                        "ModalAutoCreate.useCallback[handleConfirm].configs.camposValidosTabela": (cp)=>cp.campo && cp.valor.trim()
                    }["ModalAutoCreate.useCallback[handleConfirm].configs.camposValidosTabela"]);
                    return {
                        schema: tabelaSelecionada?.schema_name,
                        tabela: tableName,
                        quantidade,
                        camposPadronizados: camposValidosTabela.length > 0 ? camposValidosTabela : undefined
                    };
                }
            }["ModalAutoCreate.useCallback[handleConfirm].configs"]);
            try {
                await __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$axioCuston$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].post("/exe/auto-create", {
                    "configs": configs
                }, {
                    withCredentials: true
                });
            } catch (error) {
                console.log(error);
            }
            onConfirm(configs);
            resetForm();
            onClose();
        }
    }["ModalAutoCreate.useCallback[handleConfirm]"], [
        tabelas,
        quantidade,
        camposPadronizados,
        metadataList,
        onConfirm,
        validarFormulario,
        onClose,
        resetForm
    ]);
    const adicionarCampo = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ModalAutoCreate.useCallback[adicionarCampo]": ()=>{
            if (camposDisponiveis.length === 0) return;
            const novoId = `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
            setCamposPadronizados({
                "ModalAutoCreate.useCallback[adicionarCampo]": (prev)=>[
                        ...prev,
                        {
                            id: novoId,
                            campo: "",
                            valor: ""
                        }
                    ]
            }["ModalAutoCreate.useCallback[adicionarCampo]"]);
        }
    }["ModalAutoCreate.useCallback[adicionarCampo]"], [
        camposDisponiveis.length
    ]);
    const removerCampo = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ModalAutoCreate.useCallback[removerCampo]": (id)=>{
            setCamposPadronizados({
                "ModalAutoCreate.useCallback[removerCampo]": (prev)=>prev.filter({
                        "ModalAutoCreate.useCallback[removerCampo]": (cp)=>cp.id !== id
                    }["ModalAutoCreate.useCallback[removerCampo]"])
            }["ModalAutoCreate.useCallback[removerCampo]"]);
            setErrors({
                "ModalAutoCreate.useCallback[removerCampo]": (prev)=>{
                    const newErrors = {
                        ...prev
                    };
                    delete newErrors[`campo_${id}`];
                    return newErrors;
                }
            }["ModalAutoCreate.useCallback[removerCampo]"]);
        }
    }["ModalAutoCreate.useCallback[removerCampo]"], []);
    const atualizarCampo = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ModalAutoCreate.useCallback[atualizarCampo]": (id, propriedade, valor)=>{
            setCamposPadronizados({
                "ModalAutoCreate.useCallback[atualizarCampo]": (prev)=>prev.map({
                        "ModalAutoCreate.useCallback[atualizarCampo]": (cp)=>cp.id === id ? {
                                ...cp,
                                [propriedade]: valor
                            } : cp
                    }["ModalAutoCreate.useCallback[atualizarCampo]"])
            }["ModalAutoCreate.useCallback[atualizarCampo]"]);
            // Limpar erro específico do campo ao atualizá-lo
            if (errors[`campo_${id}`]) {
                setErrors({
                    "ModalAutoCreate.useCallback[atualizarCampo]": (prev)=>{
                        const newErrors = {
                            ...prev
                        };
                        delete newErrors[`campo_${id}`];
                        return newErrors;
                    }
                }["ModalAutoCreate.useCallback[atualizarCampo]"]);
            }
        }
    }["ModalAutoCreate.useCallback[atualizarCampo]"], [
        errors
    ]);
    const handleClose = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ModalAutoCreate.useCallback[handleClose]": ()=>{
            resetForm();
            onClose();
        }
    }["ModalAutoCreate.useCallback[handleClose]"], [
        resetForm,
        onClose
    ]);
    const handleTabelaChange = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ModalAutoCreate.useCallback[handleTabelaChange]": (e)=>{
            const values = Array.from(e.target.selectedOptions, {
                "ModalAutoCreate.useCallback[handleTabelaChange].values": (option)=>option.value
            }["ModalAutoCreate.useCallback[handleTabelaChange].values"]);
            setTabelas(values);
            setCamposPadronizados([]); // Reset campos ao mudar tabelas
            setErrors({}); // Limpar erros
        }
    }["ModalAutoCreate.useCallback[handleTabelaChange]"], []);
    if (!isOpen) return null;
    // Tela de escolha da operação
    if (chooseOp === 0) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "fixed inset-0 bg-black/50 flex items-center justify-center z-50",
            onClick: (e)=>e.target === e.currentTarget && handleClose(),
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-white rounded-xl shadow-lg w-full max-w-md p-6 flex flex-col items-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "text-lg font-bold text-gray-800 mb-4",
                        children: "Como deseja criar registros?"
                    }, void 0, false, {
                        fileName: "[project]/app/component/ModalIntermediario.tsx",
                        lineNumber: 201,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col gap-4 w-full",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 w-full transition-colors",
                                onClick: ()=>{
                                    setModelDeCriacaoDeRegistro();
                                    handleClose();
                                },
                                children: "Criar registro manualmente"
                            }, void 0, false, {
                                fileName: "[project]/app/component/ModalIntermediario.tsx",
                                lineNumber: 205,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "px-4 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700 w-full transition-colors",
                                onClick: ()=>setChooseOp(1),
                                children: "Usar gerador automático"
                            }, void 0, false, {
                                fileName: "[project]/app/component/ModalIntermediario.tsx",
                                lineNumber: 214,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/component/ModalIntermediario.tsx",
                        lineNumber: 204,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: handleClose,
                        className: "mt-6 px-4 py-2 rounded-lg border text-gray-700 bg-gray-50 hover:bg-gray-100 transition-colors",
                        children: "Cancelar"
                    }, void 0, false, {
                        fileName: "[project]/app/component/ModalIntermediario.tsx",
                        lineNumber: 221,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/component/ModalIntermediario.tsx",
                lineNumber: 200,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/app/component/ModalIntermediario.tsx",
            lineNumber: 196,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 text-black",
        onClick: (e)=>e.target === e.currentTarget && handleClose(),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-white rounded-xl shadow-lg w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex justify-between items-center border-b p-6",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "text-lg font-bold text-gray-800",
                            children: "Gerar registros automáticos"
                        }, void 0, false, {
                            fileName: "[project]/app/component/ModalIntermediario.tsx",
                            lineNumber: 240,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: handleClose,
                            className: "text-gray-400 hover:text-gray-600 transition-colors",
                            "aria-label": "Fechar",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                className: "w-5 h-5"
                            }, void 0, false, {
                                fileName: "[project]/app/component/ModalIntermediario.tsx",
                                lineNumber: 248,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/app/component/ModalIntermediario.tsx",
                            lineNumber: 243,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/component/ModalIntermediario.tsx",
                    lineNumber: 239,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex-1 overflow-y-auto p-6",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "block text-sm font-medium mb-2",
                                        children: "Tabela(s) *"
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/ModalIntermediario.tsx",
                                        lineNumber: 257,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                        multiple: true,
                                        value: tabelas,
                                        onChange: handleTabelaChange,
                                        className: `w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${errors.tabelas ? 'border-red-500' : ''}`,
                                        size: Math.min(metadataList.length, 6),
                                        children: metadataList.map((t, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: t.table_name,
                                                children: t.table_name
                                            }, t.table_name + index, false, {
                                                fileName: "[project]/app/component/ModalIntermediario.tsx",
                                                lineNumber: 269,
                                                columnNumber: 19
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/ModalIntermediario.tsx",
                                        lineNumber: 260,
                                        columnNumber: 15
                                    }, this),
                                    errors.tabelas && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm text-red-600 mt-1",
                                        children: errors.tabelas
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/ModalIntermediario.tsx",
                                        lineNumber: 275,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm text-gray-500 mt-1",
                                        children: "Use Ctrl/Cmd + clique para selecionar múltiplas tabelas"
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/ModalIntermediario.tsx",
                                        lineNumber: 277,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/component/ModalIntermediario.tsx",
                                lineNumber: 256,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "block text-sm font-medium mb-2",
                                        children: "Quantidade de registros *"
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/ModalIntermediario.tsx",
                                        lineNumber: 284,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "number",
                                        min: 1,
                                        max: 1000,
                                        value: quantidade,
                                        onChange: (e)=>setQuantidade(parseInt(e.target.value)),
                                        className: `w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${errors.quantidade ? 'border-red-500' : ''}`
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/ModalIntermediario.tsx",
                                        lineNumber: 287,
                                        columnNumber: 15
                                    }, this),
                                    errors.quantidade && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm text-red-600 mt-1",
                                        children: errors.quantidade
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/ModalIntermediario.tsx",
                                        lineNumber: 297,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/component/ModalIntermediario.tsx",
                                lineNumber: 283,
                                columnNumber: 13
                            }, this),
                            tabelas.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex justify-between items-center mb-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                className: "block text-sm font-medium",
                                                children: "Campos padronizados (opcional)"
                                            }, void 0, false, {
                                                fileName: "[project]/app/component/ModalIntermediario.tsx",
                                                lineNumber: 305,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onClick: adicionarCampo,
                                                disabled: camposDisponiveis.length === 0,
                                                className: "flex items-center gap-2 px-3 py-2 text-sm bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                                                        className: "w-4 h-4"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/component/ModalIntermediario.tsx",
                                                        lineNumber: 313,
                                                        columnNumber: 21
                                                    }, this),
                                                    "Adicionar campo"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/component/ModalIntermediario.tsx",
                                                lineNumber: 308,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/component/ModalIntermediario.tsx",
                                        lineNumber: 304,
                                        columnNumber: 17
                                    }, this),
                                    tabelas.length > 1 && camposValidos.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mb-4 p-4 bg-amber-50 border border-amber-200 rounded-lg",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-sm text-amber-800 flex items-center gap-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
                                                    className: "w-4 h-4 flex-shrink-0"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/component/ModalIntermediario.tsx",
                                                    lineNumber: 321,
                                                    columnNumber: 23
                                                }, this),
                                                "As tabelas selecionadas não possuem campos em comum. Campos padronizados não estarão disponíveis."
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/component/ModalIntermediario.tsx",
                                            lineNumber: 320,
                                            columnNumber: 21
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/ModalIntermediario.tsx",
                                        lineNumber: 319,
                                        columnNumber: 19
                                    }, this),
                                    camposPadronizados.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-sm text-gray-500 italic p-4 bg-gray-50 rounded-lg",
                                        children: "Nenhum campo padronizado. Os valores serão gerados automaticamente."
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/ModalIntermediario.tsx",
                                        lineNumber: 329,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "space-y-4",
                                        children: camposPadronizados.map((cp, index)=>{
                                            const campoSelecionado = camposValidos.find((c)=>c.nome === cp.campo);
                                            const temErro = errors[`campo_${cp.id}`];
                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: `p-4 border rounded-lg ${temErro ? 'border-red-200 bg-red-50' : 'bg-gray-50'}`,
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex justify-between items-start mb-3",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-sm font-medium text-gray-700",
                                                                children: [
                                                                    "Campo #",
                                                                    index + 1
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/component/ModalIntermediario.tsx",
                                                                lineNumber: 342,
                                                                columnNumber: 27
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                onClick: ()=>removerCampo(cp.id),
                                                                className: "text-red-500 hover:text-red-700 transition-colors",
                                                                "aria-label": `Remover campo ${index + 1}`,
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__["Trash2"], {
                                                                    className: "w-4 h-4"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/component/ModalIntermediario.tsx",
                                                                    lineNumber: 350,
                                                                    columnNumber: 29
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/component/ModalIntermediario.tsx",
                                                                lineNumber: 345,
                                                                columnNumber: 27
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/component/ModalIntermediario.tsx",
                                                        lineNumber: 341,
                                                        columnNumber: 25
                                                    }, this),
                                                    temErro && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-sm text-red-600 mb-3 flex items-center gap-1",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
                                                                className: "w-4 h-4"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/component/ModalIntermediario.tsx",
                                                                lineNumber: 356,
                                                                columnNumber: 29
                                                            }, this),
                                                            temErro
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/component/ModalIntermediario.tsx",
                                                        lineNumber: 355,
                                                        columnNumber: 27
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "grid grid-cols-1 md:grid-cols-2 gap-4",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                        className: "block text-sm font-medium mb-1",
                                                                        children: "Campo"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/component/ModalIntermediario.tsx",
                                                                        lineNumber: 364,
                                                                        columnNumber: 29
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                                        value: cp.campo,
                                                                        onChange: (e)=>atualizarCampo(cp.id, 'campo', e.target.value),
                                                                        className: "w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                                value: "",
                                                                                children: "-- Selecione --"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/app/component/ModalIntermediario.tsx",
                                                                                lineNumber: 370,
                                                                                columnNumber: 31
                                                                            }, this),
                                                                            cp.campo && !camposDisponiveis.find((c)=>c.nome === cp.campo) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                                value: cp.campo,
                                                                                children: [
                                                                                    cp.campo,
                                                                                    campoSelecionado?.is_foreign_key ? ` (FK → ${campoSelecionado.referenced_table || "?"})` : ""
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/app/component/ModalIntermediario.tsx",
                                                                                lineNumber: 373,
                                                                                columnNumber: 33
                                                                            }, this),
                                                                            camposDisponiveis.map((c, inde)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                                    value: c.nome,
                                                                                    children: [
                                                                                        c.nome,
                                                                                        c.is_foreign_key ? ` (FK → ${c.referenced_table || "?"})` : ""
                                                                                    ]
                                                                                }, c.nome + "_" + inde, true, {
                                                                                    fileName: "[project]/app/component/ModalIntermediario.tsx",
                                                                                    lineNumber: 381,
                                                                                    columnNumber: 33
                                                                                }, this))
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/app/component/ModalIntermediario.tsx",
                                                                        lineNumber: 365,
                                                                        columnNumber: 29
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/component/ModalIntermediario.tsx",
                                                                lineNumber: 363,
                                                                columnNumber: 27
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                        className: "block text-sm font-medium mb-1",
                                                                        children: "Valor"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/component/ModalIntermediario.tsx",
                                                                        lineNumber: 393,
                                                                        columnNumber: 29
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$DynamicInputByType$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                                        enum_values: campoSelecionado?.enum_valores_encontrados,
                                                                        type: campoSelecionado?.tipo || "text",
                                                                        value: cp.valor,
                                                                        onChange: (val)=>atualizarCampo(cp.id, 'valor', val),
                                                                        disabled: campoSelecionado?.is_auto_increment,
                                                                        "aria-invalid": !!temErro
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/component/ModalIntermediario.tsx",
                                                                        lineNumber: 394,
                                                                        columnNumber: 29
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/component/ModalIntermediario.tsx",
                                                                lineNumber: 392,
                                                                columnNumber: 27
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/component/ModalIntermediario.tsx",
                                                        lineNumber: 361,
                                                        columnNumber: 25
                                                    }, this),
                                                    campoSelecionado && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "mt-3 space-y-2",
                                                        children: [
                                                            campoSelecionado.is_foreign_key && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm text-amber-600 flex items-center gap-1",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
                                                                        className: "w-4 h-4"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/component/ModalIntermediario.tsx",
                                                                        lineNumber: 410,
                                                                        columnNumber: 33
                                                                    }, this),
                                                                    "Este campo é chave estrangeira → depende de valores em",
                                                                    " ",
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "font-bold",
                                                                        children: campoSelecionado.referenced_table
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/component/ModalIntermediario.tsx",
                                                                        lineNumber: 412,
                                                                        columnNumber: 33
                                                                    }, this),
                                                                    " ",
                                                                    "(",
                                                                    campoSelecionado.field_references,
                                                                    ")"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/component/ModalIntermediario.tsx",
                                                                lineNumber: 409,
                                                                columnNumber: 31
                                                            }, this),
                                                            !campoSelecionado.is_nullable && !campoSelecionado.default && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm text-red-600 flex items-center gap-1",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
                                                                        className: "w-4 h-4"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/component/ModalIntermediario.tsx",
                                                                        lineNumber: 420,
                                                                        columnNumber: 33
                                                                    }, this),
                                                                    "Este campo é obrigatório e não possui valor padrão."
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/component/ModalIntermediario.tsx",
                                                                lineNumber: 419,
                                                                columnNumber: 31
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm text-blue-600",
                                                                children: [
                                                                    "Tipo: ",
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "font-bold",
                                                                        children: campoSelecionado.tipo
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/component/ModalIntermediario.tsx",
                                                                        lineNumber: 425,
                                                                        columnNumber: 37
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/component/ModalIntermediario.tsx",
                                                                lineNumber: 424,
                                                                columnNumber: 29
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/component/ModalIntermediario.tsx",
                                                        lineNumber: 407,
                                                        columnNumber: 27
                                                    }, this)
                                                ]
                                            }, cp.id + "==" + index, true, {
                                                fileName: "[project]/app/component/ModalIntermediario.tsx",
                                                lineNumber: 340,
                                                columnNumber: 23
                                            }, this);
                                        })
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/ModalIntermediario.tsx",
                                        lineNumber: 334,
                                        columnNumber: 17
                                    }, this),
                                    Object.values(camposDisponiveis).every((campos)=>campos.length === 0) && camposPadronizados.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm text-gray-500 mt-2",
                                        children: "Todos os campos disponíveis foram selecionados para suas respectivas tabelas."
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/ModalIntermediario.tsx",
                                        lineNumber: 436,
                                        columnNumber: 21
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/component/ModalIntermediario.tsx",
                                lineNumber: 303,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/component/ModalIntermediario.tsx",
                        lineNumber: 254,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/app/component/ModalIntermediario.tsx",
                    lineNumber: 253,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex justify-between items-center p-6 border-t bg-gray-50",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>setChooseOp(0),
                            className: "px-4 py-2 rounded-lg border text-gray-700 bg-white hover:bg-gray-50 transition-colors",
                            children: "← Voltar"
                        }, void 0, false, {
                            fileName: "[project]/app/component/ModalIntermediario.tsx",
                            lineNumber: 447,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex gap-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: handleClose,
                                    className: "px-4 py-2 rounded-lg border text-gray-700 bg-white hover:bg-gray-50 transition-colors",
                                    children: "Cancelar"
                                }, void 0, false, {
                                    fileName: "[project]/app/component/ModalIntermediario.tsx",
                                    lineNumber: 455,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: handleConfirm,
                                    disabled: tabelas.length === 0,
                                    className: "px-4 py-2 rounded-lg bg-blue-600 text-white flex items-center gap-2 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$save$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Save$3e$__["Save"], {
                                            className: "w-4 h-4"
                                        }, void 0, false, {
                                            fileName: "[project]/app/component/ModalIntermediario.tsx",
                                            lineNumber: 466,
                                            columnNumber: 15
                                        }, this),
                                        "Gerar ",
                                        quantidade,
                                        " registro",
                                        quantidade !== 1 ? 's' : ''
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/component/ModalIntermediario.tsx",
                                    lineNumber: 461,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/component/ModalIntermediario.tsx",
                            lineNumber: 454,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/component/ModalIntermediario.tsx",
                    lineNumber: 446,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/component/ModalIntermediario.tsx",
            lineNumber: 237,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/component/ModalIntermediario.tsx",
        lineNumber: 233,
        columnNumber: 5
    }, this);
}
_s(ModalAutoCreate, "q6gL7vCU88HTRNbmu8zPDhdbBB4=");
_c = ModalAutoCreate;
var _c;
__turbopack_context__.k.register(_c, "ModalAutoCreate");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/component/columns-displayComponent/RenderItem.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "RenderItem",
    ()=>RenderItem
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/check.js [app-client] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/circle-check-big.js [app-client] (ecmascript) <export default as CheckCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$key$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Key$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/key.js [app-client] (ecmascript) <export default as Key>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/lock.js [app-client] (ecmascript) <export default as Lock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/circle-x.js [app-client] (ecmascript) <export default as XCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$clsx$40$2$2e$1$2e$1$2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs [app-client] (ecmascript)");
"use client";
;
;
;
function RenderItem({ column, index, isSelected, // themeClasses,
currentTheme = "light", onColumnClick, handleColumnClick, handleColumnSelect, getColumnIcon }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        onClick: ()=>handleColumnClick(column),
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$clsx$40$2$2e$1$2e$1$2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("relative p-4 rounded-xl border transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500/50 overflow-hidden", isSelected ? "bg-blue-50/30 border-blue-500 shadow-sm" : "bg-white border-gray-200 hover:border-blue-300 hover:bg-gray-50", onColumnClick && "hover:shadow-md hover:-translate-y-0.5"),
        role: "button",
        tabIndex: 0,
        "aria-pressed": isSelected,
        "aria-label": `Coluna ${column.nome}`,
        onKeyDown: (e)=>{
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onColumnClick?.(column);
            }
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute top-3 right-3 z-10 p-1",
                onClick: (e)=>handleColumnSelect(column, e),
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$clsx$40$2$2e$1$2e$1$2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("w-5 h-5 rounded flex items-center justify-center transition-all cursor-pointer border", isSelected ? "bg-blue-600 border-blue-600 text-white" : "bg-white border-gray-300 text-transparent hover:border-blue-400"),
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                        className: "w-3.5 h-3.5",
                        strokeWidth: 3
                    }, void 0, false, {
                        fileName: "[project]/app/component/columns-displayComponent/RenderItem.tsx",
                        lineNumber: 70,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/app/component/columns-displayComponent/RenderItem.tsx",
                    lineNumber: 62,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/component/columns-displayComponent/RenderItem.tsx",
                lineNumber: 58,
                columnNumber: 7
            }, this),
            isSelected && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute top-0 left-0 w-full h-1 bg-blue-600 rounded-t-xl"
            }, void 0, false, {
                fileName: "[project]/app/component/columns-displayComponent/RenderItem.tsx",
                lineNumber: 76,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-start gap-3 pr-8",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-0.5 p-2 bg-gray-50 rounded-lg border border-gray-100 text-gray-500 shrink-0",
                        children: getColumnIcon(column, currentTheme)
                    }, void 0, false, {
                        fileName: "[project]/app/component/columns-displayComponent/RenderItem.tsx",
                        lineNumber: 81,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-1 min-w-0",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2 mb-1.5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-bold text-gray-900 truncate",
                                        title: column.nome,
                                        children: column.nome
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/columns-displayComponent/RenderItem.tsx",
                                        lineNumber: 89,
                                        columnNumber: 13
                                    }, this),
                                    column.is_primary_key && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "bg-amber-50 p-1 rounded border border-amber-200 flex-shrink-0",
                                        title: "Chave Primária",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$key$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Key$3e$__["Key"], {
                                            className: "w-3 h-3 text-amber-600",
                                            "aria-label": "Chave primária"
                                        }, void 0, false, {
                                            fileName: "[project]/app/component/columns-displayComponent/RenderItem.tsx",
                                            lineNumber: 94,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/columns-displayComponent/RenderItem.tsx",
                                        lineNumber: 93,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/component/columns-displayComponent/RenderItem.tsx",
                                lineNumber: 88,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-wrap items-center gap-2 text-xs mb-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-mono bg-gray-100 text-gray-700 border border-gray-200 px-1.5 py-0.5 rounded truncate max-w-[120px] sm:max-w-[80px]",
                                        title: column.tipo.toUpperCase(),
                                        children: column.tipo.toUpperCase()
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/columns-displayComponent/RenderItem.tsx",
                                        lineNumber: 101,
                                        columnNumber: 13
                                    }, this),
                                    column.is_nullable ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-gray-500 flex items-center gap-1 font-medium bg-gray-50 px-1.5 py-0.5 rounded border border-gray-100",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                                                className: "w-3 h-3 text-gray-400"
                                            }, void 0, false, {
                                                fileName: "[project]/app/component/columns-displayComponent/RenderItem.tsx",
                                                lineNumber: 110,
                                                columnNumber: 17
                                            }, this),
                                            " NULL"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/component/columns-displayComponent/RenderItem.tsx",
                                        lineNumber: 109,
                                        columnNumber: 15
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-gray-700 flex items-center gap-1 font-medium bg-red-50 border border-red-100 px-1.5 py-0.5 rounded",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__["XCircle"], {
                                                className: "w-3 h-3 text-red-500"
                                            }, void 0, false, {
                                                fileName: "[project]/app/component/columns-displayComponent/RenderItem.tsx",
                                                lineNumber: 114,
                                                columnNumber: 17
                                            }, this),
                                            " NOT NULL"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/component/columns-displayComponent/RenderItem.tsx",
                                        lineNumber: 113,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/component/columns-displayComponent/RenderItem.tsx",
                                lineNumber: 100,
                                columnNumber: 11
                            }, this),
                            column.default != null && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-xs text-gray-500 mb-2 break-words bg-gray-50 p-1.5 rounded-md border border-gray-100",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "mr-1 font-semibold",
                                        children: "Padrão:"
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/columns-displayComponent/RenderItem.tsx",
                                        lineNumber: 122,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                        className: "font-mono text-gray-700 break-all bg-white px-1 rounded border border-gray-200",
                                        children: String(column.default)
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/columns-displayComponent/RenderItem.tsx",
                                        lineNumber: 123,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/component/columns-displayComponent/RenderItem.tsx",
                                lineNumber: 121,
                                columnNumber: 13
                            }, this),
                            column.enum_valores_encontrados && column.enum_valores_encontrados.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-wrap gap-1.5 mt-2",
                                children: column.enum_valores_encontrados.map((valor, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[10px] font-bold uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-100 px-2 py-0.5 rounded truncate max-w-[100px]",
                                        title: valor,
                                        children: valor
                                    }, `${valor}-${idx}-enum`, false, {
                                        fileName: "[project]/app/component/columns-displayComponent/RenderItem.tsx",
                                        lineNumber: 133,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/app/component/columns-displayComponent/RenderItem.tsx",
                                lineNumber: 131,
                                columnNumber: 13
                            }, this),
                            column.is_foreign_key && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-100 px-2 py-1 rounded-md flex items-center gap-1.5 mt-2 w-fit",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__["Lock"], {
                                        className: "w-3 h-3 text-indigo-500"
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/columns-displayComponent/RenderItem.tsx",
                                        lineNumber: 147,
                                        columnNumber: 15
                                    }, this),
                                    column.referenced_table,
                                    " - ",
                                    column.field_references
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/component/columns-displayComponent/RenderItem.tsx",
                                lineNumber: 146,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/component/columns-displayComponent/RenderItem.tsx",
                        lineNumber: 85,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/component/columns-displayComponent/RenderItem.tsx",
                lineNumber: 79,
                columnNumber: 7
            }, this)
        ]
    }, `${column.nome}-${index}-pa`, true, {
        fileName: "[project]/app/component/columns-displayComponent/RenderItem.tsx",
        lineNumber: 36,
        columnNumber: 5
    }, this);
}
_c = RenderItem;
var _c;
__turbopack_context__.k.register(_c, "RenderItem");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/component/columns-displayComponent/FilterableGrid.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FilterableGrid",
    ()=>FilterableGrid
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$constant$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/constant/index.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/util/index.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/search.js [app-client] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpDown$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/arrow-up-down.js [app-client] (ecmascript) <export default as ArrowUpDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/chevron-left.js [app-client] (ecmascript) <export default as ChevronLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/chevron-right.js [app-client] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$database$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Database$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/database.js [app-client] (ecmascript) <export default as Database>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$columns$2d$displayComponent$2f$RenderItem$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/component/columns-displayComponent/RenderItem.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/context/I18nContext.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
function FilterableGrid({ data, onColumnClick, showSearch = false, handleColumnClick, handleColumnSelect, currentTheme, isColumnSelected, searchTerm = "", onSearchChange, showFilter = false, filterType, onFilterChange, showSort = false, sortBy, onSortByChange, sortOrder = "asc", onSortOrderChange, selectable = false, selectedKeys = [], themeClasses, onSelectAll, page = 1, totalPages = 1, onPageChange, isLoading = false, skeleton, emptyState }) {
    _s();
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useI18n"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-full",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col sm:flex-row gap-3 mb-6",
                children: [
                    showSearch && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative flex-1",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
                            }, void 0, false, {
                                fileName: "[project]/app/component/columns-displayComponent/FilterableGrid.tsx",
                                lineNumber: 100,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "text",
                                placeholder: t('grid.searchPlaceholder') || "Buscar colunas...",
                                value: searchTerm,
                                onChange: (e)=>onSearchChange?.(e.target.value),
                                className: "w-full pl-9 pr-4 py-2 text-sm bg-white border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-colors"
                            }, void 0, false, {
                                fileName: "[project]/app/component/columns-displayComponent/FilterableGrid.tsx",
                                lineNumber: 101,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/component/columns-displayComponent/FilterableGrid.tsx",
                        lineNumber: 99,
                        columnNumber: 11
                    }, this),
                    showFilter && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                        value: filterType,
                        onChange: (e)=>onFilterChange?.(e.target.value),
                        className: "px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-colors appearance-none",
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$constant$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FILTER_OPTIONS"].map((opt)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                value: opt.value,
                                children: t(`grid.filter_${opt.value}`) || opt.label
                            }, opt.value, false, {
                                fileName: "[project]/app/component/columns-displayComponent/FilterableGrid.tsx",
                                lineNumber: 118,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/app/component/columns-displayComponent/FilterableGrid.tsx",
                        lineNumber: 112,
                        columnNumber: 11
                    }, this),
                    showSort && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                value: sortBy,
                                onChange: (e)=>onSortByChange?.(e.target.value),
                                className: "px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-colors appearance-none",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "nome",
                                        children: t('grid.sortName') || "Nome"
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/columns-displayComponent/FilterableGrid.tsx",
                                        lineNumber: 133,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "tipo",
                                        children: t('grid.sortType') || "Tipo"
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/columns-displayComponent/FilterableGrid.tsx",
                                        lineNumber: 134,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/component/columns-displayComponent/FilterableGrid.tsx",
                                lineNumber: 128,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>onSortOrderChange?.(sortOrder === "asc" ? "desc" : "asc"),
                                className: "p-2 bg-white border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors",
                                title: sortOrder === "asc" ? t('grid.sortDesc') || "Ordenar Descendente" : t('grid.sortAsc') || "Ordenar Ascendente",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpDown$3e$__["ArrowUpDown"], {
                                    className: "w-4 h-4"
                                }, void 0, false, {
                                    fileName: "[project]/app/component/columns-displayComponent/FilterableGrid.tsx",
                                    lineNumber: 141,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/app/component/columns-displayComponent/FilterableGrid.tsx",
                                lineNumber: 136,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/component/columns-displayComponent/FilterableGrid.tsx",
                        lineNumber: 127,
                        columnNumber: 11
                    }, this),
                    selectable && data.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: onSelectAll,
                        className: "px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors whitespace-nowrap",
                        children: selectedKeys.length === data.length ? t('actions.deselectAll') || "Desmarcar todos" : t('actions.selectAll') || "Selecionar todos"
                    }, void 0, false, {
                        fileName: "[project]/app/component/columns-displayComponent/FilterableGrid.tsx",
                        lineNumber: 147,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/component/columns-displayComponent/FilterableGrid.tsx",
                lineNumber: 97,
                columnNumber: 7
            }, this),
            isLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4",
                children: Array.from({
                    length: 8
                }).map((_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].Fragment, {
                        children: skeleton
                    }, i, false, {
                        fileName: "[project]/app/component/columns-displayComponent/FilterableGrid.tsx",
                        lineNumber: 162,
                        columnNumber: 13
                    }, this))
            }, void 0, false, {
                fileName: "[project]/app/component/columns-displayComponent/FilterableGrid.tsx",
                lineNumber: 160,
                columnNumber: 9
            }, this) : data.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4",
                children: data.map((item, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$columns$2d$displayComponent$2f$RenderItem$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RenderItem"], {
                        column: item,
                        index: i,
                        isSelected: isColumnSelected(item),
                        currentTheme: currentTheme,
                        themeClasses: themeClasses,
                        onColumnClick: onColumnClick,
                        handleColumnClick: handleColumnClick,
                        handleColumnSelect: handleColumnSelect,
                        getColumnIcon: __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getColumnIcon"]
                    }, `${item.tableName}-${item.nome}-${i}`, false, {
                        fileName: "[project]/app/component/columns-displayComponent/FilterableGrid.tsx",
                        lineNumber: 168,
                        columnNumber: 13
                    }, this))
            }, void 0, false, {
                fileName: "[project]/app/component/columns-displayComponent/FilterableGrid.tsx",
                lineNumber: 166,
                columnNumber: 9
            }, this) : emptyState ?? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-center py-12 bg-white border border-dashed border-gray-300 rounded-xl",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$database$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Database$3e$__["Database"], {
                        className: "w-10 h-10 mx-auto mb-3 text-gray-400"
                    }, void 0, false, {
                        fileName: "[project]/app/component/columns-displayComponent/FilterableGrid.tsx",
                        lineNumber: 185,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-gray-500 font-medium",
                        children: t('grid.noItems') || "Nenhum item encontrado"
                    }, void 0, false, {
                        fileName: "[project]/app/component/columns-displayComponent/FilterableGrid.tsx",
                        lineNumber: 186,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/component/columns-displayComponent/FilterableGrid.tsx",
                lineNumber: 184,
                columnNumber: 11
            }, this),
            totalPages > 1 && !isLoading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-center gap-3 mt-8",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>onPageChange?.(Math.max(1, page - 1)),
                        disabled: page === 1,
                        className: "p-2 bg-white border border-gray-300 rounded-lg text-gray-600 disabled:opacity-50 disabled:bg-gray-50 hover:bg-gray-50 transition-colors",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__["ChevronLeft"], {
                            className: "w-4 h-4"
                        }, void 0, false, {
                            fileName: "[project]/app/component/columns-displayComponent/FilterableGrid.tsx",
                            lineNumber: 199,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/component/columns-displayComponent/FilterableGrid.tsx",
                        lineNumber: 194,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-sm font-medium text-gray-600",
                        children: [
                            t('grid.page') || "Página",
                            " ",
                            page,
                            " ",
                            t('common.of') || "de",
                            " ",
                            totalPages
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/component/columns-displayComponent/FilterableGrid.tsx",
                        lineNumber: 201,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>onPageChange?.(Math.min(totalPages, page + 1)),
                        disabled: page === totalPages,
                        className: "p-2 bg-white border border-gray-300 rounded-lg text-gray-600 disabled:opacity-50 disabled:bg-gray-50 hover:bg-gray-50 transition-colors",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                            className: "w-4 h-4"
                        }, void 0, false, {
                            fileName: "[project]/app/component/columns-displayComponent/FilterableGrid.tsx",
                            lineNumber: 209,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/component/columns-displayComponent/FilterableGrid.tsx",
                        lineNumber: 204,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/component/columns-displayComponent/FilterableGrid.tsx",
                lineNumber: 193,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/component/columns-displayComponent/FilterableGrid.tsx",
        lineNumber: 95,
        columnNumber: 5
    }, this);
}
_s(FilterableGrid, "82N5KF9nLzZ6+2WH7KIjzIXRkLw=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useI18n"]
    ];
});
_c = FilterableGrid;
var _c;
__turbopack_context__.k.register(_c, "FilterableGrid");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/component/table-columns-display.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$moon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Moon$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/moon.js [app-client] (ecmascript) <export default as Moon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sun$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sun$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/sun.js [app-client] (ecmascript) <export default as Sun>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/loader-circle.js [app-client] (ecmascript) <export default as Loader2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/plus.js [app-client] (ecmascript) <export default as Plus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$funnel$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Filter$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/funnel.js [app-client] (ecmascript) <export default as Filter>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$useTable$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/hook/useTable.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$util$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/util/index.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$criar$2d$registro$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/component/criar-registro.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$ModalIntermediario$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/component/ModalIntermediario.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$localStoreUse$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/hook/localStoreUse.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$columns$2d$displayComponent$2f$FilterableGrid$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/component/columns-displayComponent/FilterableGrid.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$services$2f$useRelatorio$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/services/useRelatorio.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$services$2f$ReportButton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/services/ReportButton.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/context/I18nContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$constant$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/constant/index.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$SessionContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/context/SessionContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$EditFieldModal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/component/EditFieldModal.tsx [app-client] (ecmascript)");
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
function extractApiErrorMessage(err) {
    const axiosMsg = err?.response?.data?.detail || err?.response?.data?.message || err?.response?.data?.error || err?.message;
    if (typeof axiosMsg === "string" && axiosMsg.trim()) return axiosMsg;
    try {
        return JSON.stringify(err?.response?.data || err);
    } catch  {
        return "Erro inesperado ao comunicar com a API.";
    }
}
const TableColumnsDisplay = ({ names_caches_value, tableNames, columns, setColumns, className = "", isLoading = false, setIsLoading, tabelaExistenteNaDB, error, theme = "light", itemsPerPage = 12, onColumnClick, setSelect, select })=>{
    _s();
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useI18n"])();
    const { api } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$SessionContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSession"])();
    // ✅ garante select sempre como array
    const safeSelect = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "TableColumnsDisplay.useMemo[safeSelect]": ()=>Array.isArray(select) ? select : []
    }["TableColumnsDisplay.useMemo[safeSelect]"], [
        select
    ]);
    // Dark Mode
    const [isDarkMode, setIsDarkMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$localStoreUse$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(names_caches_value._thema, theme === "dark");
    const currentTheme = isDarkMode ? "dark" : "light";
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "TableColumnsDisplay.useEffect": ()=>{
            if (isDarkMode) document.documentElement.classList.add("dark");
            else document.documentElement.classList.remove("dark");
        }
    }["TableColumnsDisplay.useEffect"], [
        isDarkMode
    ]);
    const [openIntermediario, setOpenIntermediario] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [modalCreateOpen, setModalCreateOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$localStoreUse$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(names_caches_value._modal_Create_Open, false);
    // ✅ coluna atualmente selecionada/ativa
    const [selectedColumn, setSelectedColumn] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [showFilters, setShowFilters] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$localStoreUse$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(names_caches_value.consulta_showFilterColunas, false);
    const [hydrated, setHydrated] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [mobileMenuOpen, setMobileMenuOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // ✅ ALERTAS INLINE
    const [alert, setAlert] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const alertTimerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const showAlert = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "TableColumnsDisplay.useCallback[showAlert]": (type, message)=>{
            setAlert({
                type,
                message
            });
            if (alertTimerRef.current) {
                window.clearTimeout(alertTimerRef.current);
                alertTimerRef.current = null;
            }
            alertTimerRef.current = window.setTimeout({
                "TableColumnsDisplay.useCallback[showAlert]": ()=>setAlert(null)
            }["TableColumnsDisplay.useCallback[showAlert]"], 4500);
        }
    }["TableColumnsDisplay.useCallback[showAlert]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "TableColumnsDisplay.useEffect": ()=>{
            return ({
                "TableColumnsDisplay.useEffect": ()=>{
                    if (alertTimerRef.current) window.clearTimeout(alertTimerRef.current);
                }
            })["TableColumnsDisplay.useEffect"];
        }
    }["TableColumnsDisplay.useEffect"], []);
    // Relatório
    const { gerarRelatorio, cancelarGeracao, isLoading: isLoadingRelatorio, error: errorRelatorio, success: successRelatorio, progress: progressRelatorio, tempoEstimado, dadosRelatorio, reset: resetRelatorio } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$services$2f$useRelatorio$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRelatorioAvancado"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "TableColumnsDisplay.useEffect": ()=>setHydrated(true)
    }["TableColumnsDisplay.useEffect"], []);
    const { searchTerm, setSearchTerm, filterType, setFilterType, sortBy, setSortBy, sortOrder, setSortOrder, currentPage, setCurrentPage, filteredAndSortedColumns } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$useTable$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTableColumns"])(columns);
    // ✅ modal 3-em-1
    const [fieldModalOpen, setFieldModalOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [fieldModalMode, setFieldModalMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("edit");
    const [selectedTableForCreate, setSelectedTableForCreate] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const totalPages = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "TableColumnsDisplay.useMemo[totalPages]": ()=>Math.ceil(filteredAndSortedColumns.length / itemsPerPage)
    }["TableColumnsDisplay.useMemo[totalPages]"], [
        filteredAndSortedColumns,
        itemsPerPage
    ]);
    const themeClasses = __TURBOPACK__imported__module__$5b$project$5d2f$constant$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["themeClassesMap"][currentTheme === "dark" ? "dark" : "light"];
    const getColumnCount = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "TableColumnsDisplay.useMemo[getColumnCount]": ()=>filteredAndSortedColumns.length
    }["TableColumnsDisplay.useMemo[getColumnCount]"], [
        filteredAndSortedColumns.length
    ]);
    const paginatedColumns = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "TableColumnsDisplay.useMemo[paginatedColumns]": ()=>filteredAndSortedColumns.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)
    }["TableColumnsDisplay.useMemo[paginatedColumns]"], [
        filteredAndSortedColumns,
        currentPage,
        itemsPerPage
    ]);
    const totalCols = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "TableColumnsDisplay.useMemo[totalCols]": ()=>columns?.reduce({
                "TableColumnsDisplay.useMemo[totalCols]": (acc, c)=>acc + (c.total_colunas || 0)
            }["TableColumnsDisplay.useMemo[totalCols]"], 0) || 0
    }["TableColumnsDisplay.useMemo[totalCols]"], [
        columns
    ]);
    // ✅ clicar numa coluna abre EDIT na modal
    const handleColumnClick = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "TableColumnsDisplay.useCallback[handleColumnClick]": (col)=>{
            setSelectedColumn(col);
            setFieldModalMode("edit");
            setFieldModalOpen(true);
            onColumnClick?.(col);
        }
    }["TableColumnsDisplay.useCallback[handleColumnClick]"], [
        onColumnClick
    ]);
    const handleColumnSelect = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "TableColumnsDisplay.useCallback[handleColumnSelect]": (col, event)=>{
            event.stopPropagation();
            const columnKey = `${col.tableName}.${col.nome}`;
            const newSelected = new Set(safeSelect);
            if (newSelected.has(columnKey)) newSelected.delete(columnKey);
            else newSelected.add(columnKey);
            setSelect?.(Array.from(newSelected));
        }
    }["TableColumnsDisplay.useCallback[handleColumnSelect]"], [
        safeSelect,
        setSelect
    ]);
    const isColumnSelected = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "TableColumnsDisplay.useCallback[isColumnSelected]": (col)=>safeSelect.includes(`${col.tableName}.${col.nome}`)
    }["TableColumnsDisplay.useCallback[isColumnSelected]"], [
        safeSelect
    ]);
    const handleSelectAll = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "TableColumnsDisplay.useCallback[handleSelectAll]": ()=>{
            const allKeys = filteredAndSortedColumns.map({
                "TableColumnsDisplay.useCallback[handleSelectAll].allKeys": (col)=>`${col.tableName}.${col.nome}`
            }["TableColumnsDisplay.useCallback[handleSelectAll].allKeys"]);
            const allSelected = allKeys.every({
                "TableColumnsDisplay.useCallback[handleSelectAll].allSelected": (key)=>safeSelect.includes(key)
            }["TableColumnsDisplay.useCallback[handleSelectAll].allSelected"]);
            setSelect?.(allSelected ? [] : allKeys);
        }
    }["TableColumnsDisplay.useCallback[handleSelectAll]"], [
        filteredAndSortedColumns,
        safeSelect,
        setSelect
    ]);
    // ============================================================
    // ✅ Helpers de metadata / tabela
    // ============================================================
    const resolveTableInfo = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "TableColumnsDisplay.useCallback[resolveTableInfo]": (tableName)=>{
            const tn = (tableName || "").trim();
            if (!tn) return null;
            const lastPart = tn.includes(".") ? tn.split(".").pop() : tn;
            const found = columns?.find({
                "TableColumnsDisplay.useCallback[resolveTableInfo]": (t)=>t.table_name === tn
            }["TableColumnsDisplay.useCallback[resolveTableInfo]"]) || columns?.find({
                "TableColumnsDisplay.useCallback[resolveTableInfo]": (t)=>`${t.schema_name}.${t.table_name}` === tn
            }["TableColumnsDisplay.useCallback[resolveTableInfo]"]) || columns?.find({
                "TableColumnsDisplay.useCallback[resolveTableInfo]": (t)=>t.table_name === lastPart
            }["TableColumnsDisplay.useCallback[resolveTableInfo]"]);
            return found || null;
        }
    }["TableColumnsDisplay.useCallback[resolveTableInfo]"], [
        columns
    ]);
    const buildDDLRequestFromField = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "TableColumnsDisplay.useCallback[buildDDLRequestFromField]": (f, opts)=>{
            const tableInf = resolveTableInfo(f.tableName);
            if (!tableInf?.table_name) throw new Error(`Tabela não encontrada no metadata: '${f.tableName}'`);
            if (!tableInf?.connection_id) throw new Error("connection_id não encontrado para esta tabela.");
            const payload = {
                connection_id: tableInf.connection_id,
                schema_name: tableInf.schema_name || null,
                table_name: tableInf.table_name,
                name: f.nome,
                type: String(f.tipo || "").toUpperCase(),
                length: f.length ?? null,
                precision: f.precision ?? null,
                scale: f.scale ?? null,
                is_nullable: !!f.is_nullable,
                is_unique: !!f.is_unique,
                is_primary_key: !!f.is_primary_key,
                is_auto_increment: !!f.is_auto_increment,
                default_value: f.default ?? null,
                comment: f.comentario ?? null,
                referenced_table: f.referenced_table || null,
                referenced_field: f.field_references || null,
                is_foreign_key: !!(f.referenced_table && f.field_references),
                fk_on_delete: f.on_delete_action || "NO ACTION",
                fk_on_update: f.on_update_action || "NO ACTION"
            };
            if (opts?.original_name) payload.original_name = opts.original_name;
            return payload;
        }
    }["TableColumnsDisplay.useCallback[buildDDLRequestFromField]"], [
        resolveTableInfo
    ]);
    // ============================================================
    // ✅ CRUD DDL com tratamento de erros
    // ============================================================
    const withLoading = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "TableColumnsDisplay.useCallback[withLoading]": async (fn)=>{
            setIsLoading?.(true);
            try {
                return await fn();
            } finally{
                setIsLoading?.(false);
            }
        }
    }["TableColumnsDisplay.useCallback[withLoading]"], [
        setIsLoading
    ]);
    const createColumn = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "TableColumnsDisplay.useCallback[createColumn]": async (field)=>{
            await withLoading({
                "TableColumnsDisplay.useCallback[createColumn]": async ()=>{
                    const payload = buildDDLRequestFromField(field);
                    await api.post(`/database/field/`, payload);
                    showAlert("success", `Coluna '${payload.name}' criada em ${payload.table_name}.`);
                    window.dispatchEvent(new CustomEvent("schema:changed", {
                        detail: {
                            table: field.tableName
                        }
                    }));
                    setColumns?.(columns?.map({
                        "TableColumnsDisplay.useCallback[createColumn]": (c)=>c.table_name === field.tableName ? {
                                ...c,
                                colunas: [
                                    ...c.colunas,
                                    field
                                ]
                            } : c
                    }["TableColumnsDisplay.useCallback[createColumn]"]) || []);
                }
            }["TableColumnsDisplay.useCallback[createColumn]"]).catch({
                "TableColumnsDisplay.useCallback[createColumn]": (err)=>{
                    const msg = extractApiErrorMessage(err);
                    showAlert("error", msg);
                    console.error("createColumn error:", err);
                    throw err;
                }
            }["TableColumnsDisplay.useCallback[createColumn]"]);
        }
    }["TableColumnsDisplay.useCallback[createColumn]"], [
        api,
        buildDDLRequestFromField,
        showAlert,
        withLoading
    ]);
    const updateColumn = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "TableColumnsDisplay.useCallback[updateColumn]": async (originalName, updated)=>{
            await withLoading({
                "TableColumnsDisplay.useCallback[updateColumn]": async ()=>{
                    const payload = buildDDLRequestFromField(updated, {
                        original_name: originalName
                    });
                    await api.put(`/database/field/${encodeURIComponent(originalName)}`, payload);
                    const renamed = originalName !== payload.name;
                    showAlert("success", renamed ? `Coluna '${originalName}' renomeada para '${payload.name}'.` : `Coluna '${payload.name}' atualizada com sucesso.`);
                    window.dispatchEvent(new CustomEvent("schema:changed", {
                        detail: {
                            table: updated.tableName
                        }
                    }));
                    setColumns?.(columns?.map({
                        "TableColumnsDisplay.useCallback[updateColumn]": (c)=>{
                            if (c.table_name === updated.tableName) {
                                return {
                                    ...c,
                                    colunas: c.colunas.map({
                                        "TableColumnsDisplay.useCallback[updateColumn]": (col)=>col.nome === originalName ? {
                                                ...col,
                                                ...updated
                                            } : col
                                    }["TableColumnsDisplay.useCallback[updateColumn]"])
                                };
                            }
                            return c;
                        }
                    }["TableColumnsDisplay.useCallback[updateColumn]"]) || []);
                }
            }["TableColumnsDisplay.useCallback[updateColumn]"]).catch({
                "TableColumnsDisplay.useCallback[updateColumn]": (err)=>{
                    const msg = extractApiErrorMessage(err);
                    showAlert("error", msg);
                    console.error("updateColumn error:", err);
                    throw err;
                }
            }["TableColumnsDisplay.useCallback[updateColumn]"]);
        }
    }["TableColumnsDisplay.useCallback[updateColumn]"], [
        api,
        buildDDLRequestFromField,
        showAlert,
        withLoading
    ]);
    const deleteColumn = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "TableColumnsDisplay.useCallback[deleteColumn]": async (tableName, columnName)=>{
            await withLoading({
                "TableColumnsDisplay.useCallback[deleteColumn]": async ()=>{
                    const tableInf = resolveTableInfo(tableName);
                    if (!tableInf?.connection_id) throw new Error("connection_id não encontrado para esta tabela.");
                    if (!tableInf?.table_name) throw new Error("table_name não encontrado para esta tabela.");
                    const qs = new URLSearchParams();
                    qs.set("connection_id", String(tableInf.connection_id));
                    if (tableInf.schema_name) qs.set("schema_name", tableInf.schema_name);
                    await api.delete(`/database/field/${encodeURIComponent(tableInf.table_name)}/${encodeURIComponent(columnName)}?${qs.toString()}`);
                    showAlert("success", `Coluna '${columnName}' removida de ${tableInf.table_name}.`);
                    window.dispatchEvent(new CustomEvent("schema:changed", {
                        detail: {
                            table: tableName
                        }
                    }));
                    setColumns?.(columns?.map({
                        "TableColumnsDisplay.useCallback[deleteColumn]": (c)=>{
                            if (c.table_name === tableName) {
                                return {
                                    ...c,
                                    colunas: c.colunas.filter({
                                        "TableColumnsDisplay.useCallback[deleteColumn]": (col)=>col.nome !== columnName
                                    }["TableColumnsDisplay.useCallback[deleteColumn]"])
                                };
                            }
                            return c;
                        }
                    }["TableColumnsDisplay.useCallback[deleteColumn]"]) || []);
                }
            }["TableColumnsDisplay.useCallback[deleteColumn]"]).catch({
                "TableColumnsDisplay.useCallback[deleteColumn]": (err)=>{
                    const msg = extractApiErrorMessage(err);
                    showAlert("error", msg);
                    console.error("deleteColumn error:", err);
                    throw err;
                }
            }["TableColumnsDisplay.useCallback[deleteColumn]"]);
        }
    }["TableColumnsDisplay.useCallback[deleteColumn]"], [
        api,
        resolveTableInfo,
        showAlert,
        withLoading
    ]);
    // ============================================================
    // ✅ Abrir modais Create/Edit
    // ============================================================
    const openCreateColumnModal = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "TableColumnsDisplay.useCallback[openCreateColumnModal]": ()=>{
            const firstTable = columns?.[0]?.table_name ? columns[0].schema_name ? `${columns[0].schema_name}.${columns[0].table_name}` : columns[0].table_name : "";
            if (!firstTable) {
                showAlert("error", "Não encontrei tabela para criar coluna (metadata vazio).");
                return;
            }
            setSelectedTableForCreate(firstTable);
            setSelectedColumn(null);
            setFieldModalMode("create");
            setFieldModalOpen(true);
        }
    }["TableColumnsDisplay.useCallback[openCreateColumnModal]"], [
        columns,
        showAlert
    ]);
    const openEditSelectedColumnModal = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "TableColumnsDisplay.useCallback[openEditSelectedColumnModal]": ()=>{
            if (!selectedColumn) {
                showAlert("info", "Selecione uma coluna primeiro.");
                return;
            }
            setFieldModalMode("edit");
            setFieldModalOpen(true);
        }
    }["TableColumnsDisplay.useCallback[openEditSelectedColumnModal]"], [
        selectedColumn,
        showAlert
    ]);
    const handleDeleteSelectedColumn = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "TableColumnsDisplay.useCallback[handleDeleteSelectedColumn]": async ()=>{
            if (!selectedColumn) return;
            const ok = window.confirm(`Eliminar a coluna '${selectedColumn.nome}'? Isso é destrutivo.`);
            if (!ok) return;
            await deleteColumn(selectedColumn.tableName, selectedColumn.nome);
            setSelectedColumn(null);
        }
    }["TableColumnsDisplay.useCallback[handleDeleteSelectedColumn]"], [
        selectedColumn,
        deleteColumn
    ]);
    // ============================================================
    const handleGerarRelatorio = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "TableColumnsDisplay.useCallback[handleGerarRelatorio]": async (format)=>{
            if (!columns || columns.length === 0) return;
            const payload = {
                tipo: "metadados",
                body: columns,
                filtros: {
                    tabelas: tableNames,
                    totalColunas: totalCols
                },
                parametros: {
                    formato: format,
                    incluirDetalhes: true
                }
            };
            await gerarRelatorio(payload);
        }
    }["TableColumnsDisplay.useCallback[handleGerarRelatorio]"], [
        columns,
        tableNames,
        totalCols,
        gerarRelatorio
    ]);
    if (!hydrated) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: `bg-white dark:bg-[#1C1C1E] rounded-lg xs:rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 p-3 xs:p-4 sm:p-6 ${className}`,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-xs xs:text-sm text-gray-500 dark:text-gray-400",
                children: t("common.loadingColumns") || "Carregando colunas..."
            }, void 0, false, {
                fileName: "[project]/app/component/table-columns-display.tsx",
                lineNumber: 428,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0))
        }, void 0, false, {
            fileName: "[project]/app/component/table-columns-display.tsx",
            lineNumber: 427,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0));
    }
    if (error) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: `bg-white dark:bg-[#1C1C1E] rounded-lg xs:rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 p-3 xs:p-4 sm:p-6 ${className}`,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$util$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ErrorDisplay"], {
                error: error,
                theme: currentTheme
            }, void 0, false, {
                fileName: "[project]/app/component/table-columns-display.tsx",
                lineNumber: 438,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0))
        }, void 0, false, {
            fileName: "[project]/app/component/table-columns-display.tsx",
            lineNumber: 437,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0));
    }
    function handleRowUpdate(updatedRow) {
        console.log(updatedRow);
    }
    const handleConfirm = ()=>setModalCreateOpen(true);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `bg-white dark:bg-[#1C1C1E] rounded-lg xs:rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 p-3 xs:p-4 sm:p-5 md:p-6 transition-colors duration-300 ${className}`,
        "aria-label": "Exibição_de_Colunas_da_Tabela",
        children: [
            alert && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `mb-3 xs:mb-4 sm:mb-5 p-2 xs:p-3 sm:p-4 rounded-lg xs:rounded-xl border text-xs xs:text-sm font-semibold flex items-center justify-between gap-2 xs:gap-3 animate-in fade-in slide-in-from-top ${alert.type === "success" ? "bg-green-50 border-green-200 text-green-800 dark:bg-green-900/20 dark:border-green-800 dark:text-green-300" : alert.type === "error" ? "bg-red-50 border-red-200 text-red-800 dark:bg-red-900/20 dark:border-red-800 dark:text-red-300" : "bg-blue-50 border-blue-200 text-blue-800 dark:bg-blue-900/20 dark:border-blue-800 dark:text-blue-300"}`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "truncate flex-1",
                        children: alert.message
                    }, void 0, false, {
                        fileName: "[project]/app/component/table-columns-display.tsx",
                        lineNumber: 465,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>setAlert(null),
                        className: "text-[10px] xs:text-[11px] uppercase tracking-wider font-bold hover:underline shrink-0 flex-shrink-0",
                        children: t("actions.close") || "Fechar"
                    }, void 0, false, {
                        fileName: "[project]/app/component/table-columns-display.tsx",
                        lineNumber: 466,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/app/component/table-columns-display.tsx",
                lineNumber: 456,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col gap-3 xs:gap-4 sm:gap-4 mb-4 xs:mb-5 sm:mb-6 pb-3 xs:pb-4 sm:pb-4 border-b border-gray-100 dark:border-gray-800",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between gap-2 xs:gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2 xs:gap-3 min-w-0 flex-1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "text-base xs:text-lg sm:text-xl font-bold text-gray-900 dark:text-white truncate",
                                        children: [
                                            t("common.columns") || "Colunas",
                                            ":"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/component/table-columns-display.tsx",
                                        lineNumber: 480,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-xs xs:text-sm font-medium text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-2 xs:px-3 py-1 xs:py-1.5 rounded-md whitespace-nowrap overflow-hidden text-ellipsis flex-shrink-0 transition-colors",
                                        children: tableNames
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/table-columns-display.tsx",
                                        lineNumber: 483,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/component/table-columns-display.tsx",
                                lineNumber: 479,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setIsDarkMode(!isDarkMode),
                                className: "p-1.5 xs:p-2 rounded-lg xs:rounded-xl border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors flex-shrink-0 outline-none focus:ring-2 focus:ring-blue-500/50",
                                title: t("actions.toggleTheme") || "Alternar tema",
                                "aria-label": t("actions.toggleTheme") || "Alternar tema",
                                children: isDarkMode ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sun$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sun$3e$__["Sun"], {
                                    className: "w-4 h-4 xs:w-4 xs:h-4"
                                }, void 0, false, {
                                    fileName: "[project]/app/component/table-columns-display.tsx",
                                    lineNumber: 495,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$moon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Moon$3e$__["Moon"], {
                                    className: "w-4 h-4 xs:w-4 xs:h-4"
                                }, void 0, false, {
                                    fileName: "[project]/app/component/table-columns-display.tsx",
                                    lineNumber: 497,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/app/component/table-columns-display.tsx",
                                lineNumber: 488,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/component/table-columns-display.tsx",
                        lineNumber: 478,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between gap-2 xs:gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2 text-xs xs:text-sm text-gray-600 dark:text-gray-400 font-medium bg-gray-50 dark:bg-gray-800 px-2 xs:px-3 py-1 xs:py-1.5 rounded-lg border border-gray-100 dark:border-gray-700 transition-colors min-w-0",
                                children: [
                                    isLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                                className: "w-3 xs:w-4 h-3 xs:h-4 animate-spin text-blue-600 dark:text-blue-400 flex-shrink-0"
                                            }, void 0, false, {
                                                fileName: "[project]/app/component/table-columns-display.tsx",
                                                lineNumber: 507,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "truncate",
                                                children: t("common.loading") || "Carregando..."
                                            }, void 0, false, {
                                                fileName: "[project]/app/component/table-columns-display.tsx",
                                                lineNumber: 508,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "truncate",
                                                children: getColumnCount
                                            }, void 0, false, {
                                                fileName: "[project]/app/component/table-columns-display.tsx",
                                                lineNumber: 512,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "hidden xs:inline text-gray-500 dark:text-gray-500",
                                                children: "/"
                                            }, void 0, false, {
                                                fileName: "[project]/app/component/table-columns-display.tsx",
                                                lineNumber: 513,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "hidden xs:inline truncate",
                                                children: totalCols
                                            }, void 0, false, {
                                                fileName: "[project]/app/component/table-columns-display.tsx",
                                                lineNumber: 514,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true),
                                    safeSelect.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-blue-600 dark:text-blue-400 ml-1 border-l border-gray-300 dark:border-gray-600 pl-1 xs:pl-2 whitespace-nowrap text-xs",
                                        children: [
                                            safeSelect.length,
                                            " ✓"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/component/table-columns-display.tsx",
                                        lineNumber: 519,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/component/table-columns-display.tsx",
                                lineNumber: 504,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setMobileMenuOpen(!mobileMenuOpen),
                                className: "md:hidden p-1.5 xs:p-2 rounded-lg xs:rounded-xl border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors flex-shrink-0",
                                title: mobileMenuOpen ? "Fechar menu" : "Abrir menu",
                                "aria-label": mobileMenuOpen ? "Fechar menu" : "Abrir menu",
                                children: mobileMenuOpen ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                    className: "w-4 h-4 xs:w-4 xs:h-4"
                                }, void 0, false, {
                                    fileName: "[project]/app/component/table-columns-display.tsx",
                                    lineNumber: 533,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$funnel$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Filter$3e$__["Filter"], {
                                    className: "w-4 h-4 xs:w-4 xs:h-4"
                                }, void 0, false, {
                                    fileName: "[project]/app/component/table-columns-display.tsx",
                                    lineNumber: 535,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/app/component/table-columns-display.tsx",
                                lineNumber: 526,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/component/table-columns-display.tsx",
                        lineNumber: 503,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `flex flex-wrap items-center gap-2 xs:gap-2 sm:gap-3 transition-all duration-200 ${mobileMenuOpen ? "flex" : "hidden md:flex"}`,
                        children: [
                            columns && columns.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$services$2f$ReportButton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ReportButton"], {
                                onGenerate: handleGerarRelatorio,
                                formats: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$services$2f$ReportButton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FORMATS"],
                                hasResults: true,
                                isLoading: isLoadingRelatorio
                            }, void 0, false, {
                                fileName: "[project]/app/component/table-columns-display.tsx",
                                lineNumber: 547,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            columns && columns.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setOpenIntermediario(true),
                                className: "flex-1 xs:flex-none px-3 xs:px-4 py-1.5 xs:py-2 bg-blue-600 text-white text-xs xs:text-sm font-bold rounded-lg xs:rounded-xl hover:bg-blue-700 transition-colors flex items-center justify-center gap-1.5 xs:gap-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50",
                                title: t("actions.newRecord") || "Criar novo registro",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                                        className: "w-3.5 xs:w-4 h-3.5 xs:h-4 flex-shrink-0"
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/table-columns-display.tsx",
                                        lineNumber: 561,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "hidden sm:inline",
                                        children: t("actions.newRecord") || "Novo Registro"
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/table-columns-display.tsx",
                                        lineNumber: 562,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "sm:hidden",
                                        children: t("actions.new") || "Novo"
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/table-columns-display.tsx",
                                        lineNumber: 563,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/component/table-columns-display.tsx",
                                lineNumber: 556,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: openCreateColumnModal,
                                className: "flex-1 xs:flex-none px-3 xs:px-4 py-1.5 xs:py-2 bg-emerald-600 text-white text-xs xs:text-sm font-bold rounded-lg xs:rounded-xl hover:bg-emerald-700 transition-colors flex items-center justify-center gap-1.5 xs:gap-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50",
                                title: t("actions.addColumn") || "Criar nova coluna",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                                        className: "w-3.5 xs:w-4 h-3.5 xs:h-4 flex-shrink-0"
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/table-columns-display.tsx",
                                        lineNumber: 573,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "hidden sm:inline",
                                        children: t("actions.addColumn") || "Coluna"
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/table-columns-display.tsx",
                                        lineNumber: 574,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "sm:hidden",
                                        children: "+Col"
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/table-columns-display.tsx",
                                        lineNumber: 575,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/component/table-columns-display.tsx",
                                lineNumber: 568,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            selectedColumn && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: handleDeleteSelectedColumn,
                                className: "flex-1 xs:flex-none px-3 xs:px-4 py-1.5 xs:py-2 bg-red-600 text-white text-xs xs:text-sm font-bold rounded-lg xs:rounded-xl hover:bg-red-700 transition-colors flex items-center justify-center gap-1.5 xs:gap-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500/50",
                                title: t("actions.delete") || "Eliminar coluna selecionada",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "hidden xs:inline",
                                        children: t("actions.delete") || "Eliminar"
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/table-columns-display.tsx",
                                        lineNumber: 585,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "xs:hidden",
                                        children: "Del"
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/table-columns-display.tsx",
                                        lineNumber: 586,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/component/table-columns-display.tsx",
                                lineNumber: 580,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            selectedColumn && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: openEditSelectedColumnModal,
                                className: "flex-1 xs:flex-none px-3 xs:px-4 py-1.5 xs:py-2 bg-blue-600 text-white text-xs xs:text-sm font-bold rounded-lg xs:rounded-xl hover:bg-blue-700 transition-colors flex items-center justify-center gap-1.5 xs:gap-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50",
                                title: t("actions.edit") || "Editar coluna selecionada",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "hidden xs:inline",
                                        children: t("actions.edit") || "Editar"
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/table-columns-display.tsx",
                                        lineNumber: 597,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "xs:hidden",
                                        children: "✎"
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/table-columns-display.tsx",
                                        lineNumber: 598,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/component/table-columns-display.tsx",
                                lineNumber: 592,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setShowFilters((prev)=>!prev),
                                className: `flex-1 xs:flex-none px-3 xs:px-4 py-1.5 xs:py-2 text-xs xs:text-sm font-bold rounded-lg xs:rounded-xl flex items-center justify-center gap-1.5 xs:gap-2 transition-colors border focus:outline-none focus:ring-2 focus:ring-blue-500/50 ${showFilters ? "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800" : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700 dark:hover:bg-gray-700"}`,
                                title: showFilters ? "Esconder filtros" : "Mostrar filtros",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$funnel$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Filter$3e$__["Filter"], {
                                        size: 16,
                                        className: "flex-shrink-0"
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/table-columns-display.tsx",
                                        lineNumber: 611,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "hidden sm:inline",
                                        children: showFilters ? t("actions.hideFilters") || "Esconder" : t("actions.showFilters") || "Filtros"
                                    }, void 0, false, {
                                        fileName: "[project]/app/component/table-columns-display.tsx",
                                        lineNumber: 612,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/component/table-columns-display.tsx",
                                lineNumber: 602,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/component/table-columns-display.tsx",
                        lineNumber: 541,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/app/component/table-columns-display.tsx",
                lineNumber: 476,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$EditFieldModal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                isOpen: fieldModalOpen,
                mode: fieldModalMode,
                field: selectedColumn,
                tableName: fieldModalMode === "create" ? selectedTableForCreate : selectedColumn?.tableName,
                tabelaExistenteNaDB: tabelaExistenteNaDB,
                onClose: ()=>setFieldModalOpen(false),
                onCreate: async (newField)=>{
                    await createColumn(newField);
                },
                onUpdate: async (updated)=>{
                    if (!selectedColumn) throw new Error("Coluna original não definida.");
                    await updateColumn(selectedColumn.nome, updated);
                },
                onDelete: async ({ tableName, columnName })=>{
                    await deleteColumn(tableName, columnName);
                }
            }, `${fieldModalMode}-${fieldModalMode === "create" ? selectedTableForCreate : selectedColumn?.tableName}-${selectedColumn?.nome || "new"}`, false, {
                fileName: "[project]/app/component/table-columns-display.tsx",
                lineNumber: 622,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$ModalIntermediario$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                isOpen: openIntermediario,
                setModelDeCriacaoDeRegistro: handleConfirm,
                onClose: ()=>setOpenIntermediario(false),
                onConfirm: (configs)=>console.log("Config recebida do intermediário:", configs),
                metadataList: columns || []
            }, void 0, false, {
                fileName: "[project]/app/component/table-columns-display.tsx",
                lineNumber: 643,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$criar$2d$registro$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                isOpen: modalCreateOpen,
                onClose: ()=>setModalCreateOpen(false),
                informacaosOftables: columns || [],
                onSave: handleRowUpdate
            }, void 0, false, {
                fileName: "[project]/app/component/table-columns-display.tsx",
                lineNumber: 651,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            isLoadingRelatorio && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mb-4 xs:mb-5 sm:mb-6 p-3 xs:p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg xs:rounded-xl transition-colors",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col xs:flex-row justify-between xs:items-center text-xs xs:text-sm font-bold text-blue-800 dark:text-blue-300 gap-2 xs:gap-3 mb-2 xs:mb-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    t("reports.generating") || "Gerando relatório PDF...",
                                    " (",
                                    progressRelatorio,
                                    "%)"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/component/table-columns-display.tsx",
                                lineNumber: 662,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "whitespace-nowrap",
                                children: [
                                    t("reports.estimatedTime") || "Tempo estimado",
                                    ": ",
                                    tempoEstimado,
                                    "s"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/component/table-columns-display.tsx",
                                lineNumber: 663,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/component/table-columns-display.tsx",
                        lineNumber: 661,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-full bg-blue-200 dark:bg-blue-950 rounded-full h-2 mb-2 xs:mb-3",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "bg-blue-600 dark:bg-blue-500 h-2 rounded-full transition-all duration-300",
                            style: {
                                width: `${progressRelatorio}%`
                            }
                        }, void 0, false, {
                            fileName: "[project]/app/component/table-columns-display.tsx",
                            lineNumber: 668,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/app/component/table-columns-display.tsx",
                        lineNumber: 667,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: cancelarGeracao,
                        className: "text-[10px] xs:text-[11px] uppercase tracking-wider font-bold text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300 transition-colors focus:outline-none",
                        children: t("actions.cancel") || "Cancelar"
                    }, void 0, false, {
                        fileName: "[project]/app/component/table-columns-display.tsx",
                        lineNumber: 673,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/app/component/table-columns-display.tsx",
                lineNumber: 660,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0)),
            successRelatorio && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mb-4 xs:mb-5 sm:mb-6 p-3 xs:p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg xs:rounded-xl flex flex-col xs:flex-row justify-between xs:items-center gap-2 xs:gap-3 transition-colors",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-green-800 dark:text-green-300 text-xs xs:text-sm font-bold",
                        children: [
                            "✅ ",
                            t("reports.success") || "Relatório gerado com sucesso!",
                            dadosRelatorio?.geradoEm && ` (${new Date(dadosRelatorio.geradoEm).toLocaleTimeString()})`
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/component/table-columns-display.tsx",
                        lineNumber: 684,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: resetRelatorio,
                        className: "text-green-800 dark:text-green-300 text-[10px] xs:text-[11px] uppercase tracking-wider font-bold hover:underline focus:outline-none",
                        children: t("actions.close") || "Fechar"
                    }, void 0, false, {
                        fileName: "[project]/app/component/table-columns-display.tsx",
                        lineNumber: 688,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/app/component/table-columns-display.tsx",
                lineNumber: 683,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0)),
            errorRelatorio && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mb-4 xs:mb-5 sm:mb-6 p-3 xs:p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg xs:rounded-xl flex flex-col xs:flex-row justify-between xs:items-start xs:items-center gap-2 xs:gap-3 transition-colors",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-red-800 dark:text-red-300 text-xs xs:text-sm font-bold line-clamp-2",
                        children: [
                            "❌ ",
                            t("reports.error") || "Erro ao gerar relatório",
                            ": ",
                            errorRelatorio
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/component/table-columns-display.tsx",
                        lineNumber: 699,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: resetRelatorio,
                        className: "text-red-800 dark:text-red-300 text-[10px] xs:text-[11px] uppercase tracking-wider font-bold hover:underline focus:outline-none whitespace-nowrap",
                        children: t("actions.tryAgain") || "Tentar novamente"
                    }, void 0, false, {
                        fileName: "[project]/app/component/table-columns-display.tsx",
                        lineNumber: 702,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/app/component/table-columns-display.tsx",
                lineNumber: 698,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0)),
            showFilters && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$component$2f$columns$2d$displayComponent$2f$FilterableGrid$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FilterableGrid"], {
                data: paginatedColumns,
                isColumnSelected: isColumnSelected,
                handleColumnClick: handleColumnClick,
                handleColumnSelect: handleColumnSelect,
                onColumnClick: onColumnClick,
                currentTheme: currentTheme,
                showSearch: true,
                searchTerm: searchTerm,
                onSearchChange: setSearchTerm,
                showFilter: true,
                filterType: filterType,
                onFilterChange: setFilterType,
                showSort: true,
                sortBy: sortBy,
                onSortByChange: setSortBy,
                sortOrder: sortOrder,
                onSortOrderChange: setSortOrder,
                selectable: true,
                selectedKeys: safeSelect,
                onSelectAll: handleSelectAll,
                page: currentPage,
                totalPages: totalPages,
                onPageChange: setCurrentPage,
                themeClasses: themeClasses,
                isLoading: isLoading,
                skeleton: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$util$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ColumnSkeleton"], {
                    theme: currentTheme
                }, void 0, false, {
                    fileName: "[project]/app/component/table-columns-display.tsx",
                    lineNumber: 739,
                    columnNumber: 21
                }, void 0),
                emptyState: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-center text-gray-500 dark:text-gray-400 py-6 xs:py-8 text-xs xs:text-sm font-medium",
                    children: t("common.noColumnsFound") || "Nenhuma coluna encontrada"
                }, void 0, false, {
                    fileName: "[project]/app/component/table-columns-display.tsx",
                    lineNumber: 741,
                    columnNumber: 13
                }, void 0)
            }, void 0, false, {
                fileName: "[project]/app/component/table-columns-display.tsx",
                lineNumber: 713,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/app/component/table-columns-display.tsx",
        lineNumber: 450,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(TableColumnsDisplay, "/j09DkAbgIfldOREFLPaPjRND2w=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$I18nContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useI18n"],
        __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$SessionContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSession"],
        __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$localStoreUse$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$localStoreUse$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$localStoreUse$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$services$2f$useRelatorio$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRelatorioAvancado"],
        __TURBOPACK__imported__module__$5b$project$5d2f$hook$2f$useTable$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTableColumns"]
    ];
});
_c = TableColumnsDisplay;
const __TURBOPACK__default__export__ = /*#__PURE__*/ _c1 = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].memo(TableColumnsDisplay);
var _c, _c1;
__turbopack_context__.k.register(_c, "TableColumnsDisplay");
__turbopack_context__.k.register(_c1, "%default%");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/component/Loading_and_error-component.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ErrorScreen",
    ()=>ErrorScreen,
    "LoadingScreen",
    ()=>LoadingScreen
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.6_@opentelemetry+_2a766953f91495e5bb8cc8c82b7af0ea/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/circle-alert.js [app-client] (ecmascript) <export default as AlertCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.514.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/loader-circle.js [app-client] (ecmascript) <export default as Loader2>");
;
;
const LoadingScreen = ({ message })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen flex items-center justify-center bg-gray-50",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "text-center",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                    className: "w-8 h-8 animate-spin text-blue-600 mx-auto mb-4"
                }, void 0, false, {
                    fileName: "[project]/app/component/Loading_and_error-component.tsx",
                    lineNumber: 7,
                    columnNumber: 7
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-gray-600",
                    children: message
                }, void 0, false, {
                    fileName: "[project]/app/component/Loading_and_error-component.tsx",
                    lineNumber: 8,
                    columnNumber: 7
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/app/component/Loading_and_error-component.tsx",
            lineNumber: 6,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/app/component/Loading_and_error-component.tsx",
        lineNumber: 5,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
_c = LoadingScreen;
const ErrorScreen = ({ message })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen flex items-center justify-center bg-gray-50",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "text-center",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$514$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
                    className: "w-8 h-8 text-red-500 mx-auto mb-4"
                }, void 0, false, {
                    fileName: "[project]/app/component/Loading_and_error-component.tsx",
                    lineNumber: 16,
                    columnNumber: 7
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-red-600 mb-4",
                    children: message
                }, void 0, false, {
                    fileName: "[project]/app/component/Loading_and_error-component.tsx",
                    lineNumber: 17,
                    columnNumber: 7
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$opentelemetry$2b$_2a766953f91495e5bb8cc8c82b7af0ea$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: ()=>window.location.reload(),
                    className: "bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700",
                    children: "Tentar Novamente"
                }, void 0, false, {
                    fileName: "[project]/app/component/Loading_and_error-component.tsx",
                    lineNumber: 18,
                    columnNumber: 7
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/app/component/Loading_and_error-component.tsx",
            lineNumber: 15,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/app/component/Loading_and_error-component.tsx",
        lineNumber: 14,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
_c1 = ErrorScreen;
var _c, _c1;
__turbopack_context__.k.register(_c, "LoadingScreen");
__turbopack_context__.k.register(_c1, "ErrorScreen");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=app_component_16d3b787._.js.map