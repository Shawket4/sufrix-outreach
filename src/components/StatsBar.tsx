import type { Status } from '../types';
import type { Enriched } from '../lib/filters';
import { STATUS_COLORS, STATUS_LABELS, STATUSES } from '../lib/icons';

interface Props {
  cafes: Enriched[];                  // ALL cafés (not filtered) so counts are absolute
  onStatusClick?: (s: Status | null) => void;
  activeStatus?: Status | null;
}

export function StatsBar({ cafes, onStatusClick, activeStatus }: Props) {
  const total = cafes.length;
  const counts: Record<Status, number> = {
    new: 0, contacted: 0, demo: 0, customer: 0, lost: 0,
  };
  for (const c of cafes) counts[c.user.status]++;

  return (
    <div className="grid grid-cols-6 gap-1 px-5 py-2.5 border-b border-rule bg-cream">
      <Tile
        label="All"
        n={total}
        color="#0A2540"
        active={activeStatus === null}
        onClick={() => onStatusClick?.(null)}
      />
      {STATUSES.map(s => (
        <Tile
          key={s}
          label={STATUS_LABELS[s]}
          n={counts[s]}
          color={STATUS_COLORS[s]}
          active={activeStatus === s}
          onClick={() => onStatusClick?.(activeStatus === s ? null : s)}
        />
      ))}
    </div>
  );
}

function Tile(props: { label: string; n: number; color: string; active?: boolean; onClick?: () => void; }) {
  return (
    <button
      onClick={props.onClick}
      className={`text-center px-1.5 py-1.5 rounded-md transition-colors ${
        props.active
          ? 'bg-navy text-cream'
          : 'bg-cream-warm hover:bg-terra-pale text-navy'
      }`}
    >
      <div
        className="text-[16px] font-bold leading-none tracking-tight"
        style={{ color: props.active ? '#FAF7F2' : props.color }}
      >
        {props.n}
      </div>
      <div className={`text-[9px] uppercase tracking-[0.06em] font-medium mt-1 ${
        props.active ? 'text-cream/80' : 'text-muted'
      }`}>
        {props.label}
      </div>
    </button>
  );
}
