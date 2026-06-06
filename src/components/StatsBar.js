import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { STATUS_COLORS, STATUS_LABELS, STATUSES } from '../lib/icons';
export function StatsBar({ cafes, onStatusClick, activeStatus }) {
    const total = cafes.length;
    const counts = {
        new: 0, contacted: 0, demo: 0, customer: 0, lost: 0,
    };
    for (const c of cafes)
        counts[c.user.status]++;
    return (_jsxs("div", { className: "grid grid-cols-6 gap-1 px-5 py-2.5 border-b border-rule bg-cream", children: [_jsx(Tile, { label: "All", n: total, color: "#0A2540", active: activeStatus === null, onClick: () => onStatusClick?.(null) }), STATUSES.map(s => (_jsx(Tile, { label: STATUS_LABELS[s], n: counts[s], color: STATUS_COLORS[s], active: activeStatus === s, onClick: () => onStatusClick?.(activeStatus === s ? null : s) }, s)))] }));
}
function Tile(props) {
    return (_jsxs("button", { onClick: props.onClick, className: `text-center px-1.5 py-1.5 rounded-md transition-colors ${props.active
            ? 'bg-navy text-cream'
            : 'bg-cream-warm hover:bg-terra-pale text-navy'}`, children: [_jsx("div", { className: "text-[16px] font-bold leading-none tracking-tight", style: { color: props.active ? '#FAF7F2' : props.color }, children: props.n }), _jsx("div", { className: `text-[9px] uppercase tracking-[0.06em] font-medium mt-1 ${props.active ? 'text-cream/80' : 'text-muted'}`, children: props.label })] }));
}
