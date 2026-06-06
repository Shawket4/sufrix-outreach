import { jsx as _jsx } from "react/jsx-runtime";
import { useEffect, useRef } from 'react';
import L from 'leaflet';
import { makeMarkerIcon } from '../lib/icons';
// Greater Cairo bounds — auto-fits on first render
const DEFAULT_CENTER = [30.03, 31.23];
const DEFAULT_ZOOM = 10;
export function MapView({ cafes, selectedId, onSelect }) {
    const containerRef = useRef(null);
    const mapRef = useRef(null);
    const markersRef = useRef(new Map());
    // Init map once
    useEffect(() => {
        if (!containerRef.current || mapRef.current)
            return;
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
        if (!map)
            return;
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
            }
            else {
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
        if (!selectedId || !mapRef.current)
            return;
        const cafe = cafes.find(c => c.id === selectedId);
        if (!cafe)
            return;
        mapRef.current.flyTo([cafe.lat, cafe.lng], Math.max(mapRef.current.getZoom(), 14), {
            duration: 0.5,
        });
    }, [selectedId, cafes]);
    return _jsx("div", { ref: containerRef, className: "w-full h-full" });
}
