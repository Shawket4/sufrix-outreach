import { useState } from 'react';
import type { Group } from '../lib/filters';
import { CafeRow } from './CafeRow';
import { STATUS_COLORS } from '../lib/icons';

interface Props {
  group: Group;
  selectedId?: string;
  onSelect: (id: string) => void;
  // hide chain badges inside chain groups (redundant)
  hideChainBadge?: boolean;
}

export function ChainGroup({ group, selectedId, onSelect, hideChainBadge }: Props) {
  const [open, setOpen] = useState(true);

  // Status mini-summary
  const summary: Record<string, number> = {};
  for (const c of group.cafes) summary[c.user.status] = (summary[c.user.status] || 0) + 1;

  return (
    <div className="border-b border-rule">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full px-5 py-2.5 flex items-center gap-2 bg-cream-warm/60 hover:bg-cream-warm transition-colors"
      >
        <span className={`text-muted-soft text-[10px] transition-transform ${open ? 'rotate-90' : ''}`}>▶</span>
        <div className="flex-1 text-left">
          <div className="text-[12px] font-bold uppercase tracking-[0.08em] text-navy">
            {group.label}
            <span className="ml-2 text-muted-soft font-normal normal-case tracking-normal">
              ({group.cafes.length})
            </span>
          </div>
          {group.sublabel && (
            <div className="text-[10px] text-muted-soft mt-0.5">{group.sublabel}</div>
          )}
        </div>
        {/* Status dots summary */}
        <div className="flex items-center gap-1">
          {Object.entries(summary).filter(([s]) => s !== 'new').map(([s, n]) => (
            <span
              key={s}
              className="text-[9px] font-semibold px-1.5 py-0.5 rounded-full text-cream"
              style={{ background: STATUS_COLORS[s as keyof typeof STATUS_COLORS] }}
            >{n}</span>
          ))}
        </div>
      </button>
      {open && (
        <div>
          {group.cafes.map(c => (
            <CafeRow
              key={c.id}
              cafe={c}
              selected={selectedId === c.id}
              onClick={() => onSelect(c.id)}
              showChain={!hideChainBadge}
            />
          ))}
        </div>
      )}
    </div>
  );
}
