import productsData from '../data/products.json';

export const getAllProducts = async () => {
  return Promise.resolve(productsData);
};

export const getFlashSaleProducts = async () => {
  const flashSaleProducts = productsData.filter((product) => product.isFlashSale);
  return Promise.resolve(flashSaleProducts);
};

export const getJustForYouProducts = async () => {
  const flashSaleProducts = productsData.filter((product) => !product.isFlashSale);
  return Promise.resolve(flashSaleProducts);
};

export const getProductById = async (id) => {
  const product = productsData.find((item) => String(item.id) === String(id));
  return Promise.resolve(product || null);
};
