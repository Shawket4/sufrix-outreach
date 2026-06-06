import L from 'leaflet';
import type { Status, Tier } from '../types';

export const STATUS_COLORS: Record<Status, string> = {
  new:       '#8A8F98',
  contacted: '#D4A24B',
  demo:      '#3B82F6',
  customer:  '#2E8B57',
  lost:      '#B14848',
};

export const STATUS_LABELS: Record<Status, string> = {
  new:       'New',
  contacted: 'Contacted',
  demo:      'Demo',
  customer:  'Won',
  lost:      'Lost',
};

export const STATUSES: Status[] = ['new', 'contacted', 'demo', 'customer', 'lost'];

export const TIER_LABEL: Record<Tier, string> = { 1: 'Tier 1', 2: 'Tier 2', 3: 'Tier 3' };

/**
 * Build a Leaflet DivIcon for the given status.
 * Optionally show a small chain badge for chain branches.
 */
export function makeMarkerIcon(opts: {
  status: Status;
  isChain?: boolean;
  isHq?: boolean;
}): L.DivIcon {
  const color = STATUS_COLORS[opts.status];
  const ring  = opts.isHq ? '#0A2540' : 'rgba(10,37,64,0.55)';
  const inner = opts.isChain ? '#0A2540' : '#FAF7F2';

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="30" height="38" viewBox="0 0 30 38" style="filter: drop-shadow(0 2px 3px rgba(10,37,64,0.25));">
      <path d="M15 0 C6.7 0 0 6.7 0 15 c0 9.5 15 23 15 23 s15-13.5 15-23 c0-8.3-6.7-15-15-15z"
            fill="${color}" stroke="${ring}" stroke-width="${opts.isHq ? 2 : 1.5}"/>
      <circle cx="15" cy="15" r="5.5" fill="${inner}"/>
      ${opts.isHq ? '<circle cx="15" cy="15" r="2.5" fill="#C25B3F"/>' : ''}
    </svg>`;

  return L.divIcon({
    html: svg,
    className: 'sufrix-marker',
    iconSize: [30, 38],
    iconAnchor: [15, 38],
    popupAnchor: [0, -34],
  });
}
