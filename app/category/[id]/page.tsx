'use client';

import { CATEGORY_ORDER, CATEGORY_MAPPING } from '@/constants';
import { Product } from '@/types';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Loader from '@/components/Loader';
import ProductGrid from '@/components/ProductGrid';
import CategorySidebar from '@/components/CategorySidebar';

export default function CategoryPage() {
  const params = useParams();
  const slug = params.id as string;
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const categoryFromSlug = (slug: string) => {
    return CATEGORY_ORDER.find(cat => 
      cat.toLowerCase().replace(/[®™&\s]/g, '-').replace(/--+/g, '-') === slug
    ) || '';
  };

  const selectedCategory = categoryFromSlug(slug);

  useEffect(() => {
    if (selectedCategory) {
      fetchCategoryProducts();
      document.title = selectedCategory;
    }
  }, [selectedCategory]);

  const fetchCategoryProducts = async () => {
    try {
      const dbCategory = CATEGORY_MAPPING[selectedCategory as keyof typeof CATEGORY_MAPPING] || selectedCategory;
      
      const response = await fetch(`/api/categories/${encodeURIComponent(dbCategory)}`);
      if (!response.ok) {
        throw new Error('Failed to fetch category products');
      }
      const data = await response.json();
      setProducts(data);
    } catch (err) {
      setError('Failed to load category products');
      console.error('Error fetching category products:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen bg-white">
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-12 gap-8">
          <CategorySidebar selectedCategory={selectedCategory} />

          <main className="col-span-9">
            <div className="mb-6 text-center">
              <h2 className="text-3xl font-bold text-gray-900">{selectedCategory}</h2>
            </div>
            
            <ProductGrid 
              products={products} 
              emptyMessage={`No items available in ${selectedCategory}`}
            />
          </main>
        </div>
      </section>
    </div>
  );
}