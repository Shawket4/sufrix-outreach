import type { Enriched } from '../lib/filters';
import { STATUS_COLORS, STATUS_LABELS } from '../lib/icons';
import { getChain } from '../data/chains';

interface Props {
  cafe: Enriched;
  selected?: boolean;
  onClick: () => void;
  showChain?: boolean;       // false when already inside a chain group
}

export function CafeRow({ cafe, selected, onClick, showChain = true }: Props) {
  const chain = cafe.chainId ? getChain(cafe.chainId) : undefined;
  const tier = cafe.user.customTier ?? cafe.tier;

  return (
    <button
      onClick={onClick}
      className={`w-full text-left px-5 py-2 border-b border-rule transition-colors block ${
        selected ? 'bg-terra-pale' : 'hover:bg-cream-warm'
      }`}
    >
      <div className="flex items-center gap-2">
        <span
          className="w-2 h-2 rounded-full flex-none"
          style={{ background: STATUS_COLORS[cafe.user.status] }}
        />
        <span className="text-[13.5px] font-semibold text-navy tracking-tight truncate">
          {cafe.name}
        </span>
        {cafe.isHq && (
          <span className="text-[8.5px] uppercase tracking-[0.14em] font-bold text-terracotta px-1 py-0.5 bg-terra-pale rounded">
            HQ
          </span>
        )}
        {tier && (
          <span className="ml-auto text-[9px] font-semibold text-muted-soft tabular-nums">T{tier}</span>
        )}
      </div>
      {cafe.nameAr && (
        <div className="font-arabic text-[11px] text-muted-soft mt-0.5">{cafe.nameAr}</div>
      )}
      <div className="text-[10.5px] text-muted mt-0.5 leading-snug flex items-center gap-1 flex-wrap">
        <span>{cafe.district}</span>
        <span className="text-rule-strong">·</span>
        <span>{STATUS_LABELS[cafe.user.status]}</span>
        {showChain && chain && (
          <>
            <span className="text-rule-strong">·</span>
            <span className="text-terracotta font-medium">{chain.name}</span>
          </>
        )}
        {cafe.user.userNotes && (
          <>
            <span className="text-rule-strong">·</span>
            <span>📝</span>
          </>
        )}
      </div>
    </button>
  );
}
