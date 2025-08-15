import Link from 'next/link';
import Image from 'next/image';
import { CATEGORY_ORDER, CATEGORY_IMAGES, SECONDARY_NAV_LEFT, SECONDARY_NAV_RIGHT, PRIMARY_NAV_ITEMS } from '@/constants';
import { SearchIcon, LocationIcon, CloseIcon } from './HeaderIcons';
import AccordionItem from '../UI/AccordionItem';
import HeaderLogo from './HeaderLogo';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const MobileMenu = ({ isOpen, onClose }: MobileMenuProps) => {
  const categoryToSlug = (category: string) => {
    return category.toLowerCase().replace(/[®™&\s]/g, '-').replace(/--+/g, '-');
  };

  if (!isOpen) return null;

  return (
    <div className="lg:hidden fixed inset-0 z-50 bg-white overflow-y-auto">
      <div className="flex items-center justify-between">
        <HeaderLogo />
        <button
          onClick={onClose}
          className="p-2 text-gray-500 hover:text-gray-700"
          aria-label="Close menu"
        >
          <CloseIcon />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        <ul>
          {SECONDARY_NAV_LEFT.map((item) => (
            <li key={item.label}>
              <button className="flex items-center text-left w-full text-gray-700 hover:text-gray-900 py-4 px-4">
                <span className="mr-3">
                  {item.label === 'Search' && <SearchIcon />}
                  {item.label === 'Find Your Restaurant' && <LocationIcon />}
                </span>
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="px-4">
          <AccordionItem title={PRIMARY_NAV_ITEMS[0].label} defaultOpen={false}>
            <div className="bg-gray-50 -mx-4">
              <Link 
                href="/" 
                className="flex items-center py-3 px-4"
                onClick={onClose}
              >
                <Image
                  src={CATEGORY_IMAGES['Featured Favorites']}
                  alt="Featured Favorites"
                  width={40}
                  height={40}
                  className="mr-3 rounded"
                />
                <span className="text-gray-900">Featured Favorites</span>
              </Link>

              {CATEGORY_ORDER.slice(1).map((category) => (
                <Link
                  key={category}
                  href={`/category/${categoryToSlug(category)}`}
                  className="flex items-center py-3 px-4"
                  onClick={onClose}
                >
                  <Image
                    src={CATEGORY_IMAGES[category as keyof typeof CATEGORY_IMAGES]}
                    alt={category}
                    width={40}
                    height={40}
                    className="mr-3 rounded"
                  />
                  <span className="text-gray-900">{category}</span>
                </Link>
              ))}
            </div>
          </AccordionItem>
        </div>

        <ul>
          {PRIMARY_NAV_ITEMS.slice(1).map((item) => (
            <li key={item.label}>
              <button className="text-left w-full text-gray-700 hover:text-gray-900 py-4 px-4">
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        <ul>
          {SECONDARY_NAV_RIGHT.map((item) => (
            <li key={item.label}>
              <button className="text-left w-full text-gray-700 hover:text-gray-900 py-4 px-4">
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default MobileMenu;