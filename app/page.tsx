'use client';

import { CATEGORY_ORDER, FEATURED_FAVORITES } from '@/constants';
import { Product } from '@/types';
import { useState, useEffect } from 'react';
import Loader from '@/components/Loader';
import ProductGrid from '@/components/ProductGrid';
import CategorySidebar from '@/components/CategorySidebar';

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch('/api/products');
      if (!response.ok) {
        throw new Error('Failed to fetch products');
      }
      const data = await response.json();
      setProducts(data);
    } catch (err) {
      setError('Failed to load menu');
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  };

  const groupedProducts = products.reduce((acc, product) => {
    const category = product.category.replace('&amp;', '&');
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(product);
    return acc;
  }, {} as Record<string, Product[]>);

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen bg-white">
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-12 gap-8">
          <CategorySidebar selectedCategory="Featured Favorites" />

          <main className="col-span-9">
            <div className="mb-6 text-center">
              <h2 className="text-3xl font-bold text-gray-900">Featured Favorites</h2>
            </div>
            
            <ProductGrid 
              products={FEATURED_FAVORITES} 
              emptyMessage="No featured favorites available"
            />
          </main>
        </div>
      </section>

      <section className="px-4 py-8 max-w-7xl mx-auto menu-categories">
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
                  <h2 className="text-center font-bold text-gray-900 leading-[40px] mt-[50px] text-[36px]">
                    {category}
                  </h2>
                  <ProductGrid 
                    products={categoryProducts} 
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