'use client';

import { CATEGORY_ORDER, FEATURED_FAVORITES } from '@/constants';
import { Product } from '@/types';
import { useMemo } from 'react';
import Loader from '@/components/Loader';
import ProductGrid from '@/components/ProductGrid';
import CategorySidebar from '@/components/CategorySidebar';
import { useProducts } from '@/hooks/useProducts';

export default function Home() {
  const { data: products = [], isLoading: loading, error } = useProducts();

  // Memoize grouped products to avoid recalculation
  const groupedProducts = useMemo(() => {
    return products.reduce((acc, product) => {
      const category = product.category.replace('&amp;', '&');
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(product);
      return acc;
    }, {} as Record<string, Product[]>);
  }, [products]);

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return (
      <div className="min-h-screen bg-white pt-[50px] lg:pt-[75pt]">
        <div className="max-w-7xl mx-auto text-center py-12">
          <p className="text-red-600 text-lg">Failed to load menu. Please try again.</p>
        </div>
      </div>
    );
  }

  return (
  <div className="min-h-screen bg-white pt-[50px] lg:pt-[75pt]">
    <section className="max-w-7xl mx-auto">
      <div className="grid grid-cols-12 gap-8">
        <CategorySidebar selectedCategory="Featured Favorites" />
        
        <main className="col-span-12 lg:col-span-9">
          <ProductGrid 
            products={FEATURED_FAVORITES} 
            header="Featured Favorites"
            emptyMessage="No featured favorites available"
            columns={3}
          />
        </main>
      </div>
    </section>

      <section className=" max-w-7xl mx-auto menu-categories">
        {products.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No menu items available</p>
          </div>
        ) : (
          <div className="space-y-12">
            {CATEGORY_ORDER.slice(1).map((category) => {
              const categoryProducts = groupedProducts[category];
              if (!categoryProducts || categoryProducts.length === 0) return null;
              
              return (
                <section key={category} className="space-y-6">
                  <ProductGrid 
                    products={categoryProducts} 
                    header={category}
                    headerStyle="category"
                    emptyMessage={`No ${category.toLowerCase()} items available`}
                  />
                </section>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}