import locationsData from '../data/locations.json';

const simulateRequest = () => new Promise((resolve) => {
  setTimeout(resolve, 250);
});

export const getRegions = async (parentId = null) => {
  await simulateRequest();
  return locationsData.filter((region) => region.parentId === parentId);
};

export const searchLocations = async (query) => {
  await simulateRequest();

  const normalizedQuery = query.trim().toLowerCase();
  if (!normalizedQuery) return locationsData;

  return locationsData.filter((region) => (
    region.name.toLowerCase().includes(normalizedQuery)
  ));
};
