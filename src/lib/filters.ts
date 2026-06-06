import type { Cafe, CafeUserState, Filters, GroupBy } from '../types';
import { getChain } from '../data/chains';

export type Enriched = Cafe & { user: CafeUserState };

export function makeDefaultFilters(): Filters {
  return {
    search: '',
    districts: new Set(),
    statuses: new Set(),
    tiers: new Set(),
    hideMassChains: true,
    hideExcluded: true,
    groupBy: 'district',
  };
}

export function applyFilters(cafes: Enriched[], filters: Filters): Enriched[] {
  return cafes.filter(c => {
    if (filters.hideExcluded && c.user.excluded) return false;

    if (filters.hideMassChains && c.chainId) {
      const chain = getChain(c.chainId);
      if (chain && !chain.isTargetable) return false;
    }

    if (filters.districts.size > 0 && !filters.districts.has(c.district)) return false;
    if (filters.statuses.size > 0 && !filters.statuses.has(c.user.status)) return false;

    if (filters.tiers.size > 0) {
      const effectiveTier = c.user.customTier ?? c.tier;
      if (!effectiveTier || !filters.tiers.has(effectiveTier)) return false;
    }

    if (filters.search) {
      const q = filters.search.toLowerCase();
      const hay = [
        c.name, c.nameAr, c.district, c.address, c.notes, c.user.userNotes,
        c.instagram, c.chainId ? getChain(c.chainId)?.name : '',
      ].filter(Boolean).join(' ').toLowerCase();
      if (!hay.includes(q)) return false;
    }

    return true;
  });
}

// ----------------------------------------------------------------------------
// Grouping
// ----------------------------------------------------------------------------

export interface Group {
  key: string;        // chain id, district name, or "all"
  label: string;
  sublabel?: string;
  cafes: Enriched[];
}

export function groupCafes(cafes: Enriched[], groupBy: GroupBy): Group[] {
  if (groupBy === 'none') {
    return [{ key: 'all', label: 'All cafés', cafes: sortCafes(cafes) }];
  }

  if (groupBy === 'chain') {
    const groups = new Map<string, Group>();
    const independents: Enriched[] = [];

    for (const c of cafes) {
      if (c.chainId) {
        const chain = getChain(c.chainId);
        const key = c.chainId;
        if (!groups.has(key)) {
          groups.set(key, {
            key,
            label: chain?.name || c.chainId,
            sublabel: chain ? `${chain.totalBranches} branches total` : undefined,
            cafes: [],
          });
        }
        groups.get(key)!.cafes.push(c);
      } else {
        independents.push(c);
      }
    }

    const result: Group[] = [];
    if (independents.length > 0) {
      result.push({
        key: '__independents',
        label: 'Independents',
        sublabel: `${independents.length} single-location`,
        cafes: sortCafes(independents),
      });
    }

    // Sort chain groups by branch count desc
    const chainGroups = Array.from(groups.values()).sort(
      (a, b) => b.cafes.length - a.cafes.length
    );
    chainGroups.forEach(g => { g.cafes = sortChainCafes(g.cafes); });

    return [...result, ...chainGroups];
  }

  // groupBy === 'district'
  const groups = new Map<string, Group>();
  for (const c of cafes) {
    if (!groups.has(c.district)) {
      groups.set(c.district, {
        key: c.district,
        label: c.district,
        sublabel: c.governorate,
        cafes: [],
      });
    }
    groups.get(c.district)!.cafes.push(c);
  }

  return Array.from(groups.values())
    .sort((a, b) => b.cafes.length - a.cafes.length)
    .map(g => ({ ...g, cafes: sortCafes(g.cafes) }));
}

function statusOrder(s: string): number {
  return ({ customer: 0, demo: 1, contacted: 2, new: 3, lost: 4 } as Record<string, number>)[s] ?? 99;
}

function sortCafes(cafes: Enriched[]): Enriched[] {
  return [...cafes].sort((a, b) => {
    const sA = statusOrder(a.user.status), sB = statusOrder(b.user.status);
    if (sA !== sB) return sA - sB;
    const tA = a.user.customTier ?? a.tier ?? 9;
    const tB = b.user.customTier ?? b.tier ?? 9;
    if (tA !== tB) return tA - tB;
    return a.name.localeCompare(b.name);
  });
}

function sortChainCafes(cafes: Enriched[]): Enriched[] {
  return [...cafes].sort((a, b) => {
    if (a.isHq && !b.isHq) return -1;
    if (!a.isHq && b.isHq) return 1;
    return a.name.localeCompare(b.name);
  });
}
