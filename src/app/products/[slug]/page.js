import { notFound } from 'next/navigation';
import { MOCK_PRODUCTS } from '@/mocks/data/products';
import { ProductDetailClient } from '@/modules/ecommerce/components/product-detail-client';

export async function generateStaticParams() {
  return MOCK_PRODUCTS.slice(0, 20).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = MOCK_PRODUCTS.find((p) => p.slug === slug);
  if (!product) return { title: 'Product Not Found' };
  return {
    title: `${product.name} | Shop`,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: [product.image],
    },
  };
}

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const product = MOCK_PRODUCTS.find((p) => p.slug === slug);

  if (!product) notFound();

  return <ProductDetailClient product={product} />;
}
