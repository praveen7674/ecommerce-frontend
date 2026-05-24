import { MOCK_PRODUCTS, filterProducts, paginate } from '@/mocks/data/products';
import { sleep } from '@/shared/lib/utils';

function throwIfAborted(signal) {
  if (signal?.aborted) {
    throw new DOMException('Aborted', 'AbortError');
  }
}

export const productService = {
  async getProducts(params = {}, signal) {
    await sleep(80);
    throwIfAborted(signal);
    const page = Number(params.page) || 1;
    const limit = Number(params.limit) || 12;
    const filtered = filterProducts(MOCK_PRODUCTS, params);
    return paginate(filtered, page, limit);
  },

  async getProduct(slug, signal) {
    await sleep(50);
    throwIfAborted(signal);
    const product = MOCK_PRODUCTS.find((p) => p.slug === slug);
    if (!product) {
      throw new Error('Product not found');
    }
    return product;
  },

  async getRecommendations(signal) {
    await sleep(60);
    throwIfAborted(signal);
    const featured = MOCK_PRODUCTS.filter((p) => p.featured).slice(0, 8);
    const popular = [...MOCK_PRODUCTS]
      .sort((a, b) => b.reviewCount - a.reviewCount)
      .slice(0, 8);
    return { featured, popular };
  },

  async getRelatedProducts(id, signal) {
    await sleep(50);
    throwIfAborted(signal);
    const product = MOCK_PRODUCTS.find((p) => p.id === id);
    if (!product) return [];
    return MOCK_PRODUCTS.filter((p) => p.id !== id && p.category === product.category).slice(0, 4);
  },
};
