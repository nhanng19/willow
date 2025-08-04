import { CATEGORY_IMAGES, CLOUDFRONT_CDN_URL } from '@/constants';
import { Product } from '@/types';
import Image from 'next/image';
import Link from 'next/link';
interface ProductItemProps {
  product: Product;
  columnClass?: string;
}

export default function ProductItem({ product, columnClass }: ProductItemProps) {
  const isCategory = product.category === 'Categories';
  const imageSource = isCategory 
    ? CATEGORY_IMAGES[product.name as keyof typeof CATEGORY_IMAGES] 
    : `${CLOUDFRONT_CDN_URL}/${product.id}.webp`;
  const linkHref = isCategory 
    ? `/category/${product.id}` 
    : `/product/${product.id}`;

  // Use custom column class if provided, otherwise use default
  const columnClasses = columnClass || 'lg:flex-[0_0_50%] lg:max-w-[50%]';

  return (
    <li className={`w-full flex-[0_0_50%] text-center list-none ${columnClasses} mt-[40px] lg:mt-[50px] mb-[40px] lg:max-h-[380px]`}>
      <Link 
        href={linkHref} 
        className="hover:opacity-80 transition-opacity flex flex-col items-center"
      >
        <div>
          <Image
            src={imageSource}
            width={178}
            height={178}
            alt={product.name}
            className="w-[144px] h-[144px] lg:w-[178px] lg:h-[178px] rounded-lg"
          />
        </div>
        <h3 className="text-gray-900 text-xl tracking-tight mt-5 leading-6">
          {product.marketing_name}
        </h3>
      </Link>
    </li>
  );
}
