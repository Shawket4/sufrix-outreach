import type { Enriched } from '../lib/filters';
import type { Status, Tier } from '../types';
import { STATUS_COLORS, STATUS_LABELS, STATUSES, TIER_LABEL } from '../lib/icons';
import { getChain } from '../data/chains';

interface Props {
  cafe: Enriched | undefined;
  onClose: () => void;
  onStatus: (id: string, s: Status) => void;
  onNotes: (id: string, n: string) => void;
  onTier: (id: string, t: Tier | undefined) => void;
  onExclude: (id: string, ex: boolean) => void;
}

export function DetailDrawer({ cafe, onClose, onStatus, onNotes, onTier, onExclude }: Props) {
  if (!cafe) return null;
  const chain = cafe.chainId ? getChain(cafe.chainId) : undefined;
  const effectiveTier = cafe.user.customTier ?? cafe.tier;

  return (
    <div className="absolute inset-y-0 right-0 w-full sm:w-[400px] bg-cream border-l border-rule shadow-2xl z-[1000] flex flex-col">
      {/* Header */}
      <div className="px-5 py-4 border-b border-rule flex items-start gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className="text-[18px] font-bold text-navy tracking-tight leading-tight">
              {cafe.name}
            </h2>
            {cafe.isHq && (
              <span className="text-[9px] uppercase tracking-[0.14em] font-bold text-terracotta px-1.5 py-0.5 bg-terra-pale rounded">
                HQ
              </span>
            )}
          </div>
          {cafe.nameAr && (
            <div className="font-arabic text-[14px] text-muted mt-0.5">{cafe.nameAr}</div>
          )}
        </div>
        <button
          onClick={onClose}
          className="text-muted hover:text-navy text-[18px] leading-none -mt-1"
          aria-label="Close"
        >×</button>
      </div>

      {/* Scroll area */}
      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">

        {/* Chain badge */}
        {chain && (
          <div className="text-[11px] text-muted">
            <span className="text-muted-soft uppercase tracking-[0.14em] font-semibold">Part of </span>
            <span className="text-terracotta font-semibold">{chain.name}</span>
            <span className="text-muted-soft"> · {chain.totalBranches} branches</span>
            {chain.description && (
              <div className="text-[11px] text-muted mt-1 italic">{chain.description}</div>
            )}
          </div>
        )}

        {/* Address */}
        <div>
          <div className="text-[9px] uppercase tracking-[0.14em] text-muted-soft font-semibold mb-1">
            Address
          </div>
          <div className="text-[12px] text-navy leading-snug">{cafe.address}</div>
          <div className="text-[10.5px] text-muted-soft mt-0.5">
            {cafe.district} · {cafe.governorate} · {cafe.lat.toFixed(4)}, {cafe.lng.toFixed(4)}
          </div>
        </div>

        {/* Contact */}
        <div>
          <div className="text-[9px] uppercase tracking-[0.14em] text-muted-soft font-semibold mb-1">
            Contact
          </div>
          <div className="space-y-1 text-[12px]">
            {cafe.instagram ? (
              <a
                href={`https://instagram.com/${cafe.instagram}`}
                target="_blank" rel="noreferrer"
                className="text-terracotta hover:underline block"
              >📷 @{cafe.instagram}</a>
            ) : (
              <span className="text-muted-soft block">📷 No Instagram known</span>
            )}
            {cafe.phone && <div className="text-navy">📞 {cafe.phone}</div>}
            {cafe.website && (
              <a
                href={`https://${cafe.website}`}
                target="_blank" rel="noreferrer"
                className="text-terracotta hover:underline block"
              >🌐 {cafe.website}</a>
            )}
          </div>
        </div>

        {/* Editorial notes */}
        {cafe.notes && (
          <div>
            <div className="text-[9px] uppercase tracking-[0.14em] text-muted-soft font-semibold mb-1">
              About
            </div>
            <div className="text-[11.5px] text-muted italic leading-relaxed">{cafe.notes}</div>
          </div>
        )}

        {/* Status */}
        <div>
          <div className="text-[9px] uppercase tracking-[0.14em] text-muted-soft font-semibold mb-1.5">
            Outreach status
          </div>
          <div className="grid grid-cols-5 gap-1">
            {STATUSES.map(s => (
              <button
                key={s}
                onClick={() => onStatus(cafe.id, s)}
                className={`text-[10px] font-semibold py-1.5 rounded-md border transition-colors ${
                  cafe.user.status === s
                    ? 'text-cream border-transparent'
                    : 'bg-white text-muted border-rule hover:border-terracotta'
                }`}
                style={cafe.user.status === s ? { background: STATUS_COLORS[s] } : {}}
              >
                {STATUS_LABELS[s]}
              </button>
            ))}
          </div>
          {cafe.user.contactedAt && (
            <div className="text-[10px] text-muted-soft mt-1.5">
              First contact: {new Date(cafe.user.contactedAt).toLocaleDateString()}
            </div>
          )}
        </div>

        {/* Tier */}
        <div>
          <div className="text-[9px] uppercase tracking-[0.14em] text-muted-soft font-semibold mb-1.5">
            Priority tier {cafe.user.customTier && cafe.user.customTier !== cafe.tier && '(custom)'}
          </div>
          <div className="flex items-center gap-2">
            {([1, 2, 3] as Tier[]).map(t => (
              <button
                key={t}
                onClick={() => onTier(cafe.id, effectiveTier === t ? undefined : t)}
                className={`text-[11px] font-semibold px-3 py-1.5 rounded-md border transition-colors ${
                  effectiveTier === t
                    ? 'bg-terracotta text-cream border-terracotta'
                    : 'bg-white text-muted border-rule hover:border-terracotta'
                }`}
              >
                {TIER_LABEL[t]}
              </button>
            ))}
            {cafe.user.customTier && (
              <button
                onClick={() => onTier(cafe.id, undefined)}
                className="text-[10.5px] text-muted-soft hover:text-terracotta ml-1"
              >Reset</button>
            )}
          </div>
        </div>

        {/* Notes */}
        <div>
          <div className="text-[9px] uppercase tracking-[0.14em] text-muted-soft font-semibold mb-1.5">
            My notes
          </div>
          <textarea
            value={cafe.user.userNotes}
            onChange={e => onNotes(cafe.id, e.target.value)}
            placeholder="Owner name, phone, demo date, objections, anything…"
            className="w-full min-h-[100px] px-3 py-2 border border-rule rounded-md bg-white text-[12px] text-navy outline-none focus:border-terracotta resize-y"
          />
        </div>

        {/* Exclude */}
        <div className="pt-2 border-t border-rule">
          <label className="flex items-center gap-2 text-[11px] text-muted cursor-pointer select-none">
            <input
              type="checkbox"
              checked={!!cafe.user.excluded}
              onChange={e => onExclude(cafe.id, e.target.checked)}
              className="accent-terracotta"
            />
            Exclude from outreach (not a fit)
          </label>
        </div>
      </div>
    </div>
  );
}
