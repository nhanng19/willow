import Link from 'next/link';
import Image from 'next/image';
import { CATEGORY_IMAGES } from '@/constants';

interface MenuItemImageProps {
  menu: {
    category: string;
    label: string;
  };
  href: string;
  isClickable: boolean;
  onMenuClick: () => void;
}

const MenuItemImage = ({ menu, href, isClickable, onMenuClick }: MenuItemImageProps) => {
  const imageProps = {
    src: CATEGORY_IMAGES[menu.category as keyof typeof CATEGORY_IMAGES] || '/images/placeholder.jpg',
    alt: menu.label,
    width: 78,
    height: 78,
    className: `mr-[14px] h-[78px] w-[78px] rounded object-cover ${isClickable ? '' : 'opacity-50'}`
  };

  const content = (
    <>
      <Image {...imageProps} />
      <span className={`menu-text ${isClickable ? 'text-gray-900' : 'text-gray-400'}`}>
        {menu.label}
      </span>
    </>
  );

  const containerClass = "flex items-center w-full mt-[2px]";

  if (isClickable) {
    return (
      <Link 
        href={href} 
        className={containerClass}
        onClick={onMenuClick}
      >
        {content}
      </Link>
    );
  }

  return (
    <div className={`${containerClass} cursor-default`}>
      {content}
    </div>
  );
};

export default MenuItemImage;
