import { useMemo, useState } from 'react';
import { useOutreach } from './hooks/useOutreach';
import { applyFilters, groupCafes, makeDefaultFilters } from './lib/filters';
import type { Filters, District } from './types';
import { Sidebar } from './components/Sidebar';
import { MapView } from './components/MapView';
import { DetailDrawer } from './components/DetailDrawer';

const ALL_DISTRICTS: District[] = [
  'Zamalek', 'Downtown', 'Maadi', 'Heliopolis', 'Nasr City',
  'New Cairo', 'Madinaty', 'Mohandessin', 'Dokki',
  'Sheikh Zayed', '6 October', 'Giza Other',
];

export function App() {
  const { enriched, setStatus, setNotes, setTier, setExcluded, reset } = useOutreach();
  const [filters, setFilters] = useState<Filters>(makeDefaultFilters);
  const [selectedId, setSelectedId] = useState<string | undefined>();

  const filtered = useMemo(() => applyFilters(enriched, filters), [enriched, filters]);
  const groups = useMemo(() => groupCafes(filtered, filters.groupBy), [filtered, filters.groupBy]);

  const selectedCafe = useMemo(
    () => enriched.find(c => c.id === selectedId),
    [enriched, selectedId]
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-[400px_1fr] h-screen relative">
      <Sidebar
        allCafes={enriched}
        groups={groups}
        filters={filters}
        onFiltersChange={setFilters}
        selectedId={selectedId}
        onSelect={setSelectedId}
        onReset={reset}
        availableDistricts={ALL_DISTRICTS}
      />

      <main className="relative bg-cream-warm">
        <MapView
          cafes={filtered}
          selectedId={selectedId}
          onSelect={setSelectedId}
        />
        {selectedCafe && (
          <DetailDrawer
            cafe={selectedCafe}
            onClose={() => setSelectedId(undefined)}
            onStatus={setStatus}
            onNotes={setNotes}
            onTier={setTier}
            onExclude={setExcluded}
          />
        )}
      </main>
    </div>
  );
}
