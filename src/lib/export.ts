import type { Cafe, CafeUserState } from '../types';
import { STATUS_LABELS } from './icons';
import { getChain } from '../data/chains';

type Combined = Cafe & { user: CafeUserState };

function download(filename: string, content: string, mime: string): void {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function timestamp(): string {
  return new Date().toISOString().slice(0, 10);
}

export function exportJson(cafes: Combined[]): void {
  const payload = cafes.map(c => ({
    ...c,
    chain: c.chainId ? getChain(c.chainId)?.name : null,
  }));
  download(`sufrix-outreach-${timestamp()}.json`,
    JSON.stringify(payload, null, 2), 'application/json');
}

function csvEscape(value: unknown): string {
  if (value === null || value === undefined) return '';
  const s = String(value);
  if (/[",\n\r]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
  return s;
}

export function exportCsv(cafes: Combined[]): void {
  const headers = [
    'Name', 'Arabic', 'Chain', 'Is HQ',
    'Governorate', 'District', 'Address',
    'Instagram', 'Phone', 'Website',
    'Type', 'Tier', 'Status', 'User Notes', 'Contacted At',
    'Editorial Notes', 'Lat', 'Lng',
  ];
  const rows = cafes.map(c => [
    c.name,
    c.nameAr || '',
    c.chainId ? getChain(c.chainId)?.name || '' : '',
    c.isHq ? 'Y' : '',
    c.governorate,
    c.district,
    c.address,
    c.instagram || '',
    c.phone || '',
    c.website || '',
    c.type,
    c.user.customTier ?? c.tier ?? '',
    STATUS_LABELS[c.user.status],
    c.user.userNotes,
    c.user.contactedAt || '',
    c.notes || '',
    c.lat,
    c.lng,
  ].map(csvEscape).join(','));
  const csv = [headers.join(','), ...rows].join('\n');
  download(`sufrix-outreach-${timestamp()}.csv`, csv, 'text/csv;charset=utf-8');
}
