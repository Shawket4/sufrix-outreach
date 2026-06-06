import { useEffect, useRef } from 'react';
import L from 'leaflet';
import type { Enriched } from '../lib/filters';
import { makeMarkerIcon } from '../lib/icons';

function injectLeafletStyles() {
  const styleId = 'leaflet-custom-styles-v1';
  if (typeof document === 'undefined' || document.getElementById(styleId)) return;
  const style = document.createElement('style');
  style.id = styleId;
  style.textContent = `
    /* 1. Custom Marker Interactions */
    .sufrix-marker { background: transparent; border: none; }
    .sufrix-marker:hover {
      transform: scale(1.08);
      transition: transform 0.18s ease;
      z-index: 1000 !important;
    }

    /* 2. Tooltips & Popups */
    .sufrix-tooltip,
    .leaflet-popup-content-wrapper {
      background: #0A2540;
      color: #FAF7F2;
      border-radius: 8px;
      padding: 4px 10px;
      font-family: inherit;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: -0.01em;
      box-shadow: 0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04);
      border: 1px solid rgba(0,0,0,0.05);
    }
    .sufrix-tooltip::before {
      border-top-color: #0A2540 !important;
    }
    .leaflet-popup-tip { box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
    .leaflet-popup-close-button {
      color: #6b7280; font-size: 18px; padding: 4px 8px;
      border-radius: 4px; transition: all 0.2s ease;
    }
    .leaflet-popup-close-button:hover { background: rgba(239,68,68,0.1); color: #dc2626; }

    /* 3. Zoom Controls */
    .leaflet-control-zoom {
      border: none; border-radius: 8px; overflow: hidden;
      background: rgba(255,255,255,0.9); backdrop-filter: blur(10px);
      box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);
    }
    .leaflet-control-zoom a {
      background: transparent; border: none;
      border-bottom: 1px solid rgba(0,0,0,0.1);
      color: #374151; font-weight: 600;
      transition: all 0.2s ease;
      width: 40px !important; height: 40px !important; line-height: 40px !important; font-size: 18px;
    }
    .leaflet-control-zoom a:last-child { border-bottom: none; }
    .leaflet-control-zoom a:hover { background: rgba(59, 130, 246, 0.1); color: #2563EB; }

    /* 4. Attribution */
    .leaflet-control-attribution {
      background: rgba(255,255,255,0.8) !important; backdrop-filter: blur(10px);
      border-radius: 6px; font-size: 10px !important; padding: 2px 6px;
    }

    /* 5. Base Container */
    .leaflet-container { 
      background: #e7e2d6; 
      font-family: inherit; 
      border-radius: 12px; 
    }

    @media (max-width: 640px) {
      .leaflet-popup-content-wrapper, .sufrix-tooltip { font-size: 12px; border-radius: 12px; }
      .leaflet-popup-content { margin: 8px 12px; }
      .leaflet-control-zoom a { width: 36px !important; height: 36px !important; line-height: 36px !important; font-size: 16px; }
    }
  `;
  document.head.appendChild(style);
}

interface Props {
  cafes: Enriched[];
  selectedId?: string;
  onSelect: (id: string) => void;
}

// Greater Cairo bounds — auto-fits on first render
const DEFAULT_CENTER: [number, number] = [30.03, 31.23];
const DEFAULT_ZOOM = 10;

export function MapView({ cafes, selectedId, onSelect }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Map<string, L.Marker>>(new Map());

  // Init map once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    
    injectLeafletStyles();

    const map = L.map(containerRef.current, {
      center: DEFAULT_CENTER,
      zoom: DEFAULT_ZOOM,
      zoomControl: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap',
      maxZoom: 19,
    }).addTo(map);

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      markersRef.current.clear();
    };
  }, []);

  // Sync markers
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const want = new Set(cafes.map(c => c.id));

    // Remove markers no longer in the set
    for (const [id, marker] of markersRef.current.entries()) {
      if (!want.has(id)) {
        marker.remove();
        markersRef.current.delete(id);
      }
    }

    // Add or update markers for the current set
    for (const cafe of cafes) {
      const existing = markersRef.current.get(cafe.id);
      const icon = makeMarkerIcon({
        status: cafe.user.status,
        isChain: !!cafe.chainId,
        isHq: cafe.isHq,
      });

      if (existing) {
        existing.setIcon(icon);
        existing.setLatLng([cafe.lat, cafe.lng]);
      } else {
        const m = L.marker([cafe.lat, cafe.lng], { icon })
          .addTo(map)
          .on('click', () => onSelect(cafe.id));
        m.bindTooltip(cafe.name, { direction: 'top', offset: [0, -32], className: 'sufrix-tooltip' });
        markersRef.current.set(cafe.id, m);
      }
    }
  }, [cafes, onSelect]);

  // Fly to selected
  useEffect(() => {
    if (!selectedId || !mapRef.current) return;
    const cafe = cafes.find(c => c.id === selectedId);
    if (!cafe) return;
    mapRef.current.flyTo([cafe.lat, cafe.lng], Math.max(mapRef.current.getZoom(), 14), {
      duration: 0.5,
    });
  }, [selectedId, cafes]);

  return <div ref={containerRef} className="w-full h-full" />;
}
