import type { Status, Filters, District, Tier } from '../types';
import type { Enriched, Group } from '../lib/filters';
import { Header } from './Header';
import { StatsBar } from './StatsBar';
import { FilterBar } from './FilterBar';
import { ChainGroup } from './ChainGroup';
import { exportCsv, exportJson } from '../lib/export';

interface Props {
  allCafes: Enriched[];               // unfiltered, for stats
  groups: Group[];                    // filtered + grouped
  filters: Filters;
  onFiltersChange: (f: Filters) => void;
  selectedId?: string;
  onSelect: (id: string) => void;
  onReset: () => void;
  availableDistricts: District[];
}

export function Sidebar(props: Props) {
  const { filters, onFiltersChange } = props;

  // Bridge stats-bar click to the status filter
  const activeStatus: Status | null =
    filters.statuses.size === 1 ? Array.from(filters.statuses)[0] : null;

  const setStatusFilter = (s: Status | null) => {
    onFiltersChange({
      ...filters,
      statuses: s === null ? new Set() : new Set([s]),
    });
  };

  const filteredCafes = props.groups.flatMap(g => g.cafes);
  const visibleCount = filteredCafes.length;
  const totalCount = props.allCafes.length;

  return (
    <aside className="flex flex-col h-full bg-cream border-r border-rule overflow-hidden">
      <Header />
      <StatsBar
        cafes={props.allCafes}
        activeStatus={activeStatus}
        onStatusClick={setStatusFilter}
      />
      <FilterBar
        filters={filters}
        onChange={onFiltersChange}
        availableDistricts={props.availableDistricts}
      />

      {/* Count line */}
      <div className="px-5 py-1.5 text-[10px] uppercase tracking-[0.14em] font-semibold text-muted-soft border-b border-rule">
        Showing {visibleCount} of {totalCount}
      </div>

      {/* Group list */}
      <div className="flex-1 overflow-y-auto">
        {props.groups.length === 0 && (
          <div className="px-5 py-12 text-center text-[12px] text-muted-soft">
            No matches.
          </div>
        )}
        {props.groups.map(g => (
          <ChainGroup
            key={g.key}
            group={g}
            selectedId={props.selectedId}
            onSelect={props.onSelect}
            hideChainBadge={filters.groupBy === 'chain' && g.key !== '__independents'}
          />
        ))}
      </div>

      {/* Footer actions */}
      <div className="px-3 py-2.5 border-t border-rule flex gap-1.5 bg-cream-warm">
        <ActionButton onClick={() => exportJson(filteredCafes)}>JSON</ActionButton>
        <ActionButton onClick={() => exportCsv(filteredCafes)}>CSV</ActionButton>
        <ActionButton onClick={props.onReset} variant="danger">Reset</ActionButton>
      </div>
    </aside>
  );
}

function ActionButton(props: {
  children: React.ReactNode;
  onClick: () => void;
  variant?: 'primary' | 'danger';
}) {
  const cls = props.variant === 'danger'
    ? 'hover:text-st-lost hover:border-st-lost'
    : 'hover:text-terracotta hover:border-terracotta';
  return (
    <button
      onClick={props.onClick}
      className={`flex-1 text-[11px] font-semibold px-2.5 py-1.5 rounded-md border border-rule bg-white text-navy transition-colors ${cls}`}
    >
      {props.children}
    </button>
  );
}
