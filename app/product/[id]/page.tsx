'use client';

import { AWS_S3_BUCKET_URL } from '@/constants';
import { Product } from '@/types';
import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Loader from '@/components/Loader';

export default function ProductPage() {
  const params = useParams();
  const productId = params.id as string;
  
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (productId) {
      fetchProduct();
    }
  }, [productId]);

  const fetchProduct = async () => {
    try {
      const response = await fetch(`/api/products/${productId}`);
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('Product not found');
        }
        throw new Error('Failed to fetch product');
      }
      const data = await response.json();
      setProduct(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load product');
      console.error('Error fetching product:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen bg-white">
      <main className="px-4 py-8">
        <Link 
          href="/"
          className="inline-flex items-center text-red-600 hover:text-red-700 mb-8"
        >
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Menu
        </Link>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="flex justify-center lg:col-span-2">
            <Image
              src={`${AWS_S3_BUCKET_URL}/${product.id}.webp`}
              width={782}
              height={782}
              alt={product.name}
              className="w-[782px] h-[782px] object-cover rounded-lg"
            />
          </div>
          
          <div className="space-y-6 lg:col-span-1 flex flex-col justify-center">
            <div>
              <h1 className="text-5xl font-black text-gray-900 mb-2">
                {product.marketing_name}
              </h1>
            </div>
            
            <div className="space-y-4">
              <div>
                <h2 className="text-lg font-semibold text-gray-900 mb-2">Description</h2>
                <div 
                  className="text-gray-700 leading-relaxed prose prose-sm max-w-none"
                  dangerouslySetInnerHTML={{ __html: product.description }}
                />
              </div>
              
            </div>
          </div>
        </div>
        
        <div className="mt-12">
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">Ingredients</h2>
            <div className="text-gray-700 text-sm leading-relaxed">
              {(() => {
                try {
                  const ingredientsList = JSON.parse(product.ingredients);
                  if (Array.isArray(ingredientsList)) {
                    return (
                      <ul className="list-disc list-inside space-y-1">
                        {ingredientsList.map((ingredient: string, index: number) => (
                          <li key={index}>{ingredient}</li>
                        ))}
                      </ul>
                    );
                  } else {
                    return <p>{product.ingredients}</p>;
                  }
                } catch (error) {
                  return <p>{product.ingredients}</p>;
                }
              })()}
            </div>
            {product.additional_ingredient_statement && (
              <p className="text-gray-600 text-xs mt-2 italic">
                {product.additional_ingredient_statement}
              </p>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
