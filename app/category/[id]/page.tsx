'use client';

import { CATEGORY_ORDER } from '@/constants';
import { useEffect } from 'react';
import { useParams } from 'next/navigation';
import Loader from '@/components/UI/Loader';
import ProductGrid from '@/components/Product/ProductGrid';
import CategorySidebar from '@/components/Category/CategorySidebar';
import Link from 'next/link';
import { useCategoryProducts } from '@/hooks/useProducts';
import Error from '@/components/UI/Error';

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
      <Error
        title="Error Loading Category"
        message="Failed to load category products. Please try again later."
      />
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