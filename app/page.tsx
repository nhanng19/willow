'use client';

import { AWS_S3_BUCKET_URL } from '@/constants';
import { Product } from '@/types';
import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import Loader from '@/components/Loader';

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

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 text-lg">{error}</p>
          <button 
            onClick={fetchProducts}
            className="mt-4 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <main className="px-4 py-8">
        {products.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No menu items available</p>
          </div>
        ) : (
          <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 ">
            {products.map((product) => (
              <li key={product._id} className=" mt-[40px]">
                <Link href={`/product/${product.id}`} className="block hover:opacity-80 transition-opacity text-center flex flex-col items-center">
                  <div className="">
                    <Image
                      src={`${AWS_S3_BUCKET_URL}/${product.id}.webp`}
                      width={178}
                      height={178}
                      alt={product.name}
                      className="w-[178px] h-[178px] rounded-lg"
                    />
                  </div>
                  <h3 className="text-gray-900 text-xl tracking-tight mt-5 leading-6">
                    {product.marketing_name}
                  </h3>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}
