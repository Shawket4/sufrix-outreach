import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Header } from './Header';
import { StatsBar } from './StatsBar';
import { FilterBar } from './FilterBar';
import { ChainGroup } from './ChainGroup';
import { exportCsv, exportJson } from '../lib/export';
export function Sidebar(props) {
    const { filters, onFiltersChange } = props;
    // Bridge stats-bar click to the status filter
    const activeStatus = filters.statuses.size === 1 ? Array.from(filters.statuses)[0] : null;
    const setStatusFilter = (s) => {
        onFiltersChange({
            ...filters,
            statuses: s === null ? new Set() : new Set([s]),
        });
    };
    const filteredCafes = props.groups.flatMap(g => g.cafes);
    const visibleCount = filteredCafes.length;
    const totalCount = props.allCafes.length;
    return (_jsxs("aside", { className: "flex flex-col h-full bg-cream border-r border-rule overflow-hidden", children: [_jsx(Header, {}), _jsx(StatsBar, { cafes: props.allCafes, activeStatus: activeStatus, onStatusClick: setStatusFilter }), _jsx(FilterBar, { filters: filters, onChange: onFiltersChange, availableDistricts: props.availableDistricts }), _jsxs("div", { className: "px-5 py-1.5 text-[10px] uppercase tracking-[0.14em] font-semibold text-muted-soft border-b border-rule", children: ["Showing ", visibleCount, " of ", totalCount] }), _jsxs("div", { className: "flex-1 overflow-y-auto", children: [props.groups.length === 0 && (_jsx("div", { className: "px-5 py-12 text-center text-[12px] text-muted-soft", children: "No matches." })), props.groups.map(g => (_jsx(ChainGroup, { group: g, selectedId: props.selectedId, onSelect: props.onSelect, hideChainBadge: filters.groupBy === 'chain' && g.key !== '__independents' }, g.key)))] }), _jsxs("div", { className: "px-3 py-2.5 border-t border-rule flex gap-1.5 bg-cream-warm", children: [_jsx(ActionButton, { onClick: () => exportJson(filteredCafes), children: "JSON" }), _jsx(ActionButton, { onClick: () => exportCsv(filteredCafes), children: "CSV" }), _jsx(ActionButton, { onClick: props.onReset, variant: "danger", children: "Reset" })] })] }));
}
function ActionButton(props) {
    const cls = props.variant === 'danger'
        ? 'hover:text-st-lost hover:border-st-lost'
        : 'hover:text-terracotta hover:border-terracotta';
    return (_jsx("button", { onClick: props.onClick, className: `flex-1 text-[11px] font-semibold px-2.5 py-1.5 rounded-md border border-rule bg-white text-navy transition-colors ${cls}`, children: props.children }));
}
