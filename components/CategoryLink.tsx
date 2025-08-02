import Link from 'next/link';
import Image from 'next/image';
import { CATEGORY_IMAGES } from '@/constants';

interface CategoryLinkProps {
  category: string;
  href: string;
  isSelected: boolean;
  className?: string;
}

const CategoryLink = ({ category, href, isSelected, className = '' }: CategoryLinkProps) => {
  return (
    <Link
      href={href}
      className={`
        h-[85px]
        flex items-center
        text-[18px] leading-[22px]
        ${isSelected ? 'border-l-5 border-red-600 font-bold' : ''} 
        ${className}
      `}
    >
      <Image 
        src={CATEGORY_IMAGES[category as keyof typeof CATEGORY_IMAGES] || '/images/placeholder.jpg'} 
        alt={category} 
        width={80}
        height={80}
        className="max-w-[5pc] max-h-[5pc] ml-[1pc] mr-0"
      />
      <span className="px-[15px]">{category}</span>
    </Link>
  );
};

export default CategoryLink;
