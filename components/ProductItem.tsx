import { AWS_S3_BUCKET_URL } from '@/constants';
import { Product } from '@/types';
import Image from 'next/image';
import Link from 'next/link';

interface ProductItemProps {
  product: Product;
}

export default function ProductItem({ product }: ProductItemProps) {
  return (
    <li className="w-full flex-[0_0_50%] text-center list-none lg:flex-[0_0_25%] lg:max-w-[33%] mt-[50px] mb-[40px] lg:max-h-[380px]">
      <Link 
        href={`/product/${product.id}`} 
        className="block hover:opacity-80 transition-opacity flex flex-col items-center"
      >
        <div>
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
  );
}