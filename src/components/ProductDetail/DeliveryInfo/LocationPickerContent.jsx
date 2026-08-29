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
      <h3 className="location-picker-title">Change Location</h3>

      <div className="location-breadcrumbs" aria-label="Selected location">
        {selectedPath.map((region, index) => (
          <span className="location-breadcrumb-item" key={region.id}>
            <button type="button" onClick={() => handleBreadcrumbClick(index)}>
              {region.name}
            </button>
            <span aria-hidden="true">›</span>
          </span>
        ))}
        <span className="location-breadcrumb-current">
          {LEVEL_LABELS[selectedPath.length]}
        </span>
      </div>

      <label className="location-search-label" htmlFor="location-search">
        Search this list
      </label>
      <input
        id="location-search"
        className="location-search-input"
        type="search"
        placeholder={`Search ${LEVEL_LABELS[selectedPath.length].replace('Select ', '').toLowerCase()}`}
        value={searchQuery}
        onChange={(event) => setSearchQuery(event.target.value)}
      />

      <div className="location-list" aria-live="polite">
        {loading ? (
          <div className="location-state">
            <span className="location-spinner" aria-hidden="true" />
            <span>Loading locations...</span>
          </div>
        ) : regions.length > 0 ? (
          regions.map((region) => (
            <button
              type="button"
              className="location-list-item"
              key={region.id}
              onClick={() => handleRegionSelect(region)}
            >
              <span>{region.name}</span>
              <span aria-hidden="true">›</span>
            </button>
          ))
        ) : (
          <div className="location-state">No locations found.</div>
        )}
      </div>
    </div>
  );
}
