'use client';

import { CATEGORY_ORDER } from '@/constants';
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Loader from '@/components/Loader';
import ProductGrid from '@/components/ProductGrid';
import CategorySidebar from '@/components/CategorySidebar';
import Link from 'next/link';
import { useCategoryProducts } from '@/hooks/useProducts';

export default function CategoryPage() {
  const params = useParams();
  const slug = params.id as string;

  const categoryFromSlug = (slug: string) => {
    const decodedSlug = decodeURIComponent(slug);
    
    return CATEGORY_ORDER.find(cat => 
      cat.toLowerCase().replace(/[®™&\s]/g, '-').replace(/--+/g, '-') === decodedSlug
    ) || '';
  };
  const selectedCategory = categoryFromSlug(slug);
  const { data: products = [], isLoading: loading, error } = useCategoryProducts(selectedCategory);

  useEffect(() => {
    if (selectedCategory) {
      document.title = selectedCategory;
    }
  }, [selectedCategory]);

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return (
      <div className="min-h-screen bg-white pt-[50px] lg:pt-[75pt] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Error Loading Category</h1>
          <p className="text-gray-600">Failed to load category products. Please try again later.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pt-[50px] lg:pt-[75pt]">
      <section className="max-w-7xl mx-auto">
        <div className="lg:hidden mb-5 -mt-[30px]">
          <Link
            href="/"
            className="inline-flex items-center text-[#006bae] hover:text-[#005a9e] text-[14px] tracking-[-0.13px] leading-5 font-normal underline"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            View Full Menu
          </Link>
        </div>

        <div className="grid grid-cols-12 gap-8">
          <CategorySidebar selectedCategory={selectedCategory} />

          <main className="col-span-12 lg:col-span-9">
            <ProductGrid 
              products={products} 
              header={selectedCategory}
              emptyMessage={`No items available in ${selectedCategory}`}
              columns={3}
            />
          </main>
        </div>
      </section>
    </div>
  );
}