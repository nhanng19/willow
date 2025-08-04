'use client';

import { CLOUDFRONT_CDN_URL} from '@/constants';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect } from 'react';
import { useParams } from 'next/navigation';
import Loader from '@/components/Loader';
import AccordionItem from '@/components/AccordionItem';
import NutritionSummary from '@/components/NutritionSummary';
import AllergenInfo from '@/components/AllergenInfo';
import { useProduct } from '@/hooks/useProducts';
import Button from '@/components/Button';

export default function ProductPage() {
  const params = useParams();
  const productId = params.id as string;
  
  const { data: product, isLoading: loading, error } = useProduct(productId);

  const renderCaloriesValue = () => {
    const caloriesNutrient = product?.nutrients?.find(n =>
      n.name.toLowerCase().includes('calories') && !n.name.toLowerCase().includes('fat')
    );

    if (caloriesNutrient) {
      return (
        <p className="text-[24px] leading-[2pc]">
          {caloriesNutrient.value} Cal.
        </p>
      );
    }
    return null;
  };

  useEffect(() => {
    if (product?.marketing_name) {
      document.title = product.marketing_name;
    }
  }, [product?.marketing_name]);

  if (loading) {
    return <Loader />;
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Product Not Found</h1>
          <p className="text-gray-600 mb-4">{error?.message || 'Product not found'}</p>
          <Link href="/" className="text-blue-600 hover:text-blue-800">
            Return to Menu
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pt-[50px] lg:pt-[75pt]">
      <main className="max-w-[1170px]">
        <div className="grid grid-cols-1 lg:grid-cols-3 mb-12">
          <div className="lg:col-span-2">
            <Image
              src={`${CLOUDFRONT_CDN_URL}/${product.id}.webp`}
              width={782}
              height={782}
              alt={product.name}
              className="w-full h-auto object-cover rounded-lg"
              
            />
          </div>

          <div className="space-y-6 lg:col-span-1 flex-[1_1_32%] ml-[14px] min-h-[446px] flex flex-col justify-center">
            <div>
              <h1 className="text-5xl font-black text-gray-900 mb-2" style={{ fontSize: '54px', lineHeight: '56px', letterSpacing: '-.15px' }}>
                {product.marketing_name}
              </h1>

              {renderCaloriesValue()}
            </div>

            <div className="space-y-4">
              <div
                className="text-gray-700 leading-relaxed prose prose-sm max-w-none"
                dangerouslySetInnerHTML={{ __html: product.description as string }}
              />
            </div>
          </div>
        </div>
      </main>

      <div className="bg-[#f9f9f9] py-[50px] lg:py-[75pt] w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw]">
        <div className="px-4">
          <h2 className="text-[28px] lg:text-[36px] leading-[40px] font-[700] text-center mb-[13px] lg:mb-6">
            Nutritional Information
          </h2>

          <div className="max-w-[970px] mx-auto">
            <AccordionItem title="Nutrition Summary">
              {product?.nutrients && product.nutrients.length > 0 ? (
                <NutritionSummary nutrients={product.nutrients} />
              ) : (
                <p className="text-gray-600">Nutrition information not available for this product.</p>
              )}
            </AccordionItem>

            <AccordionItem title="Allergen Information">
              <AllergenInfo
                additionalIngredientStatement={product?.additional_ingredient_statement}
                ingredients={product?.ingredients}
              />
            </AccordionItem>

            <div className="mt-[54px] text-center">
              <Button variant="outline">
                Nutrition Calculator
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
