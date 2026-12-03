import { getTheme } from '@/lib/api/theme';
import { getProductsByCollection } from '@/lib/api/products';
import { getCategories, getCollections } from '@/lib/api/catalog';
import ThemeHeader from '@/components/theme/Header';
import ThemeFooter from '@/components/theme/Footer';
import PLPView from '@/components/catalog/PLPView';

export const dynamic = 'force-dynamic';
interface Props {
  params: Promise<{ slug: string }>;
}

export default async function CollectionPage({ params }: Props) {
  const { slug } = await params;
  const [theme, products, categories, collections] = await Promise.all([
    getTheme(),
    getProductsByCollection(slug),
    getCategories(),
    getCollections(),
  ]);
  const matched = collections.find((c) => c.slug === slug);

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--mn-bg)' }}>
      <ThemeHeader />
      <main className="flex-1">
        <PLPView
          theme={theme}
          products={products}
          categories={categories}
          title={matched?.name || slug.replace(/-/g, ' ')}
          subtitle={matched?.description || undefined}
        />
      </main>
      <ThemeFooter />
    </div>
  );
}
