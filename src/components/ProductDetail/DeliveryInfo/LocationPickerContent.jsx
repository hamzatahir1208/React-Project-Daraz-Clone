import { useEffect, useState } from 'react';
import { getRegions, searchLocations } from '../../../services/locationService';

const LEVEL_LABELS = ['Select Province', 'Select City', 'Select Address'];

export default function LocationPickerContent({ onSelectAddress }) {
  const [selectedPath, setSelectedPath] = useState([]);
  const [regions, setRegions] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  const parentId = selectedPath[selectedPath.length - 1]?.id ?? null;

  useEffect(() => {
    let ignoreResult = false;

    const loadRegions = async () => {
      setLoading(true);

      const results = searchQuery.trim()
        ? await searchLocations(searchQuery)
        : await getRegions(parentId);

      if (!ignoreResult) {
        const currentLevelResults = results.filter((region) => region.parentId === parentId);
        setRegions(currentLevelResults);
        setLoading(false);
      }
    };

    loadRegions();

    return () => {
      ignoreResult = true;
    };
  }, [parentId, searchQuery]);

  const handleRegionSelect = (region) => {
    if (region.type === 'area') {
      const address = [...selectedPath, region]
        .map((pathItem) => pathItem.name)
        .join(', ');

      onSelectAddress(address);
      return;
    }

    setSelectedPath((currentPath) => [...currentPath, region]);
    setSearchQuery('');
  };

  const handleBreadcrumbClick = (index) => {
    setSelectedPath((currentPath) => currentPath.slice(0, index));
    setSearchQuery('');
  };

  return (
    <div className="location-picker">
      <h3 className="location-picker-title mb-3 px-3">Change Location</h3>
      <div className="px-3">
      <input
        id="location-search"
        className="location-search-input px-3"
        type="search"
        placeholder={`Search ${LEVEL_LABELS[selectedPath.length].replace('Select ', '').toLowerCase()}`}
        value={searchQuery}
        onChange={(event) => setSearchQuery(event.target.value)}
      />
      </div>
      <div className="location-list" aria-live="polite">
        {loading ? (
          <div className="location-state px-3">
            <span className="location-spinner" aria-hidden="true" />
            <span>Loading locations...</span>
          </div>
        ) : regions.length > 0 ? (
          regions.map((region) => (
            <button
              type="button"
              className="location-list-item px-3"
              key={region.id}
              onClick={() => handleRegionSelect(region)}
            >
              <span>{region.name}</span>
            </button>
          ))
        ) : (
          <div className="location-state px-3">No locations found.</div>
        )}
      </div>
    </div>
  );
}
