import type { District, Filters, GroupBy, Tier } from '../types';

interface Props {
  filters: Filters;
  onChange: (next: Filters) => void;
  availableDistricts: District[];
}

const TIERS: Tier[] = [1, 2, 3];

const GROUP_OPTIONS: { value: GroupBy; label: string }[] = [
  { value: 'district', label: 'District' },
  { value: 'chain',    label: 'Chain'    },
  { value: 'none',     label: 'Flat'     },
];

export function FilterBar({ filters, onChange, availableDistricts }: Props) {
  const toggle = <T,>(set: Set<T>, value: T): Set<T> => {
    const next = new Set(set);
    next.has(value) ? next.delete(value) : next.add(value);
    return next;
  };

  return (
    <div className="px-5 py-3 border-b border-rule space-y-2.5">
      <input
        type="text"
        value={filters.search}
        onChange={e => onChange({ ...filters, search: e.target.value })}
        placeholder="Search name, district, Instagram, address…"
        className="w-full px-3 py-2 border border-rule rounded-md bg-white text-[13px] text-navy outline-none focus:border-terracotta transition-colors"
      />

      {/* Group by */}
      <div className="flex items-center gap-1.5">
        <span className="text-[9px] uppercase tracking-[0.14em] font-semibold text-muted-soft mr-1">Group by</span>
        {GROUP_OPTIONS.map(opt => (
          <button
            key={opt.value}
            onClick={() => onChange({ ...filters, groupBy: opt.value })}
            className={`text-[10.5px] px-2.5 py-1 rounded-full border transition-colors ${
              filters.groupBy === opt.value
                ? 'bg-navy text-cream border-navy'
                : 'bg-cream-warm text-muted border-transparent hover:bg-terra-pale'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* District chips */}
      <div>
        <div className="text-[9px] uppercase tracking-[0.14em] font-semibold text-muted-soft mb-1">District</div>
        <div className="flex flex-wrap gap-1">
          {availableDistricts.map(d => (
            <Chip
              key={d}
              active={filters.districts.has(d)}
              onClick={() => onChange({ ...filters, districts: toggle(filters.districts, d) })}
            >{d}</Chip>
          ))}
          {filters.districts.size > 0 && (
            <Chip
              active
              variant="clear"
              onClick={() => onChange({ ...filters, districts: new Set() })}
            >Clear</Chip>
          )}
        </div>
      </div>

      {/* Tier + toggles */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="flex items-center gap-1">
          <span className="text-[9px] uppercase tracking-[0.14em] font-semibold text-muted-soft mr-1">Tier</span>
          {TIERS.map(t => (
            <button
              key={t}
              onClick={() => onChange({ ...filters, tiers: toggle(filters.tiers, t) })}
              className={`text-[10.5px] w-6 h-6 rounded-full border transition-colors font-semibold ${
                filters.tiers.has(t)
                  ? 'bg-terracotta text-cream border-terracotta'
                  : 'bg-white text-muted border-rule hover:border-terracotta'
              }`}
            >{t}</button>
          ))}
        </div>

        <label className="flex items-center gap-1.5 text-[11px] text-muted cursor-pointer select-none">
          <input
            type="checkbox"
            checked={filters.hideMassChains}
            onChange={e => onChange({ ...filters, hideMassChains: e.target.checked })}
            className="accent-terracotta"
          />
          Hide mass chains
        </label>
      </div>
    </div>
  );
}

function Chip(props: {
  children: React.ReactNode;
  active?: boolean;
  variant?: 'clear';
  onClick?: () => void;
}) {
  const cls = props.variant === 'clear'
    ? 'bg-transparent text-terracotta border-terracotta hover:bg-terracotta hover:text-cream'
    : props.active
      ? 'bg-navy text-cream border-navy'
      : 'bg-cream-warm text-muted border-transparent hover:bg-terra-pale';
  return (
    <button
      onClick={props.onClick}
      className={`text-[10.5px] px-2.5 py-1 rounded-full border transition-colors ${cls}`}
    >{props.children}</button>
  );
}
