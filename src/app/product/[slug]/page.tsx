import { Metadata } from 'next';
import { getProduct } from '@/lib/api/products';
import { ProductDetail } from '@/components/product/ProductDetail';
import { notFound } from 'next/navigation';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const product = await getProduct(resolvedParams.slug);
  if (!product) return { title: 'Product Not Found' };
  return {
    title: `${product.name} | SHOCHI CANDLES`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: Props) {
  const resolvedParams = await params;
  const product = await getProduct(resolvedParams.slug);
  if (!product) notFound();

  return <ProductDetail product={product} />;
}