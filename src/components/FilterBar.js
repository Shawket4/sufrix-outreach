import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const TIERS = [1, 2, 3];
const GROUP_OPTIONS = [
    { value: 'district', label: 'District' },
    { value: 'chain', label: 'Chain' },
    { value: 'none', label: 'Flat' },
];
export function FilterBar({ filters, onChange, availableDistricts }) {
    const toggle = (set, value) => {
        const next = new Set(set);
        next.has(value) ? next.delete(value) : next.add(value);
        return next;
    };
    return (_jsxs("div", { className: "px-5 py-3 border-b border-rule space-y-2.5", children: [_jsx("input", { type: "text", value: filters.search, onChange: e => onChange({ ...filters, search: e.target.value }), placeholder: "Search name, district, Instagram, address\u2026", className: "w-full px-3 py-2 border border-rule rounded-md bg-white text-[13px] text-navy outline-none focus:border-terracotta transition-colors" }), _jsxs("div", { className: "flex items-center gap-1.5", children: [_jsx("span", { className: "text-[9px] uppercase tracking-[0.14em] font-semibold text-muted-soft mr-1", children: "Group by" }), GROUP_OPTIONS.map(opt => (_jsx("button", { onClick: () => onChange({ ...filters, groupBy: opt.value }), className: `text-[10.5px] px-2.5 py-1 rounded-full border transition-colors ${filters.groupBy === opt.value
                            ? 'bg-navy text-cream border-navy'
                            : 'bg-cream-warm text-muted border-transparent hover:bg-terra-pale'}`, children: opt.label }, opt.value)))] }), _jsxs("div", { children: [_jsx("div", { className: "text-[9px] uppercase tracking-[0.14em] font-semibold text-muted-soft mb-1", children: "District" }), _jsxs("div", { className: "flex flex-wrap gap-1", children: [availableDistricts.map(d => (_jsx(Chip, { active: filters.districts.has(d), onClick: () => onChange({ ...filters, districts: toggle(filters.districts, d) }), children: d }, d))), filters.districts.size > 0 && (_jsx(Chip, { active: true, variant: "clear", onClick: () => onChange({ ...filters, districts: new Set() }), children: "Clear" }))] })] }), _jsxs("div", { className: "flex items-center gap-3 flex-wrap", children: [_jsxs("div", { className: "flex items-center gap-1", children: [_jsx("span", { className: "text-[9px] uppercase tracking-[0.14em] font-semibold text-muted-soft mr-1", children: "Tier" }), TIERS.map(t => (_jsx("button", { onClick: () => onChange({ ...filters, tiers: toggle(filters.tiers, t) }), className: `text-[10.5px] w-6 h-6 rounded-full border transition-colors font-semibold ${filters.tiers.has(t)
                                    ? 'bg-terracotta text-cream border-terracotta'
                                    : 'bg-white text-muted border-rule hover:border-terracotta'}`, children: t }, t)))] }), _jsxs("label", { className: "flex items-center gap-1.5 text-[11px] text-muted cursor-pointer select-none", children: [_jsx("input", { type: "checkbox", checked: filters.hideMassChains, onChange: e => onChange({ ...filters, hideMassChains: e.target.checked }), className: "accent-terracotta" }), "Hide mass chains"] })] })] }));
}
function Chip(props) {
    const cls = props.variant === 'clear'
        ? 'bg-transparent text-terracotta border-terracotta hover:bg-terracotta hover:text-cream'
        : props.active
            ? 'bg-navy text-cream border-navy'
            : 'bg-cream-warm text-muted border-transparent hover:bg-terra-pale';
    return (_jsx("button", { onClick: props.onClick, className: `text-[10.5px] px-2.5 py-1 rounded-full border transition-colors ${cls}`, children: props.children }));
}
