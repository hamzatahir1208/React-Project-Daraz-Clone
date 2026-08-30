import categoriesData from '../data/categories.json';

const findCategoryPath = (categories, categoryId, parentPath = []) => {
  for (const category of categories) {
    const currentPath = [...parentPath, category];

    if (category.id === categoryId) {
      return currentPath;
    }

    const childPath = findCategoryPath(
      category.children || [],
      categoryId,
      currentPath,
    );

    if (childPath.length > 0) {
      return childPath;
    }
  }

  return [];
};

export const getCategories = async () => {
  return categoriesData;
};

export const getAllCategories = async () => {
  return getCategories();
};

export const getCategoryPath = async (categoryId) => {
  if (!categoryId) return [];

  return findCategoryPath(categoriesData, categoryId).map(({ id, name, slug }) => ({
    id,
    name,
    slug,
  }));
};
