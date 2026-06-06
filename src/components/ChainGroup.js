import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { CafeRow } from './CafeRow';
import { STATUS_COLORS } from '../lib/icons';
export function ChainGroup({ group, selectedId, onSelect, hideChainBadge }) {
    const [open, setOpen] = useState(true);
    // Status mini-summary
    const summary = {};
    for (const c of group.cafes)
        summary[c.user.status] = (summary[c.user.status] || 0) + 1;
    return (_jsxs("div", { className: "border-b border-rule", children: [_jsxs("button", { onClick: () => setOpen(o => !o), className: "w-full px-5 py-2.5 flex items-center gap-2 bg-cream-warm/60 hover:bg-cream-warm transition-colors", children: [_jsx("span", { className: `text-muted-soft text-[10px] transition-transform ${open ? 'rotate-90' : ''}`, children: "\u25B6" }), _jsxs("div", { className: "flex-1 text-left", children: [_jsxs("div", { className: "text-[12px] font-bold uppercase tracking-[0.08em] text-navy", children: [group.label, _jsxs("span", { className: "ml-2 text-muted-soft font-normal normal-case tracking-normal", children: ["(", group.cafes.length, ")"] })] }), group.sublabel && (_jsx("div", { className: "text-[10px] text-muted-soft mt-0.5", children: group.sublabel }))] }), _jsx("div", { className: "flex items-center gap-1", children: Object.entries(summary).filter(([s]) => s !== 'new').map(([s, n]) => (_jsx("span", { className: "text-[9px] font-semibold px-1.5 py-0.5 rounded-full text-cream", style: { background: STATUS_COLORS[s] }, children: n }, s))) })] }), open && (_jsx("div", { children: group.cafes.map(c => (_jsx(CafeRow, { cafe: c, selected: selectedId === c.id, onClick: () => onSelect(c.id), showChain: !hideChainBadge }, c.id))) }))] }));
}
