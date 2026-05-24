const CATEGORIES = ['Electronics', 'Clothing', 'Home', 'Sports', 'Books'];
const BRANDS = ['TechPro', 'StyleCo', 'HomeBase', 'ActiveFit', 'ReadWell'];

function generateProducts(count = 100) {
  return Array.from({ length: count }, (_, i) => {
    const id = String(i + 1);
    const name = `Product ${id} - ${BRANDS[i % BRANDS.length]}`;
    const category = CATEGORIES[i % CATEGORIES.length];
    const price = Math.round((19.99 + (i * 7.3) % 500) * 100) / 100;
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    return {
      id,
      slug: `${slug}-${id}`,
      name,
      description: `High-quality ${category.toLowerCase()} product from ${BRANDS[i % BRANDS.length]}. Perfect for everyday use with premium features and durable design.`,
      price,
      compareAtPrice: price > 50 ? Math.round(price * 1.2 * 100) / 100 : null,
      category,
      brand: BRANDS[i % BRANDS.length],
      rating: Math.round((3 + (i % 20) / 10) * 10) / 10,
      reviewCount: 10 + (i % 500),
      stock: 5 + (i % 100),
      image: `https://picsum.photos/seed/${id}/600/600`,
      images: [
        `https://picsum.photos/seed/${id}a/600/600`,
        `https://picsum.photos/seed/${id}b/600/600`,
      ],
      tags: [category.toLowerCase(), BRANDS[i % BRANDS.length].toLowerCase()],
      featured: i % 15 === 0,
      createdAt: new Date(2024, i % 12, (i % 28) + 1).toISOString(),
    };
  });
}

export const MOCK_PRODUCTS = generateProducts(100);

export function filterProducts(products, { search, category, sort, minPrice, maxPrice }) {
  let result = [...products];

  if (search) {
    const q = search.toLowerCase();
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q)
    );
  }

  if (category && category !== 'all') {
    result = result.filter((p) => p.category === category);
  }

  if (minPrice != null) result = result.filter((p) => p.price >= minPrice);
  if (maxPrice != null) result = result.filter((p) => p.price <= maxPrice);

  switch (sort) {
    case 'price-asc':
      result.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      result.sort((a, b) => b.price - a.price);
      break;
    case 'rating':
      result.sort((a, b) => b.rating - a.rating);
      break;
    case 'newest':
      result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      break;
    default:
      result.sort((a, b) => b.reviewCount - a.reviewCount);
  }

  return result;
}

export function paginate(items, page = 1, limit = 12) {
  const start = (page - 1) * limit;
  return {
    data: items.slice(start, start + limit),
    pagination: {
      page,
      limit,
      total: items.length,
      totalPages: Math.ceil(items.length / limit),
      hasMore: start + limit < items.length,
    },
  };
}
