import productsData from '../data/products.json';

export const getAllProducts = async () => {
  return productsData;
};

export const getFlashSaleProducts = async () => {
  return productsData.filter((product) => product.isFlashSale);
};

export const getJustForYouProducts = async (page = 1, limit = 12) => {
  const allJustForYou = productsData.filter((product) => !product.isFlashSale);
  const startIndex = (page - 1) * limit;
  return allJustForYou.slice(startIndex, startIndex + limit);
};

export const getProductById = async (id) => {
  return productsData.find((item) => String(item.id) === String(id));
};