'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { CATEGORY_IMAGES } from '@/constants';

const ChevronIcon = ({ isOpen }: { isOpen: boolean }) => (
  <svg
    className={`w-5 h-5 ml-1 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
  </svg>
);

const SearchIcon = () => (
  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

const LocationIcon = () => (
  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 616 0z" />
  </svg>
);

interface HeaderButtonProps {
  children: React.ReactNode;
  variant?: 'default' | 'primary' | 'active' | 'cta';
  onClick?: () => void;
  className?: string;
}

const HeaderButton = ({ children, variant = 'default', onClick, className = '' }: HeaderButtonProps) => {
  const baseStyles = "font-medium transition-colors ";
  const variants = {
    default: "text-sm text-gray-600 cursor-pointer",
    primary: "text-gray-900 cursor-pointer text-gray-900 border-b-[5px] border-white cursor-pointer text-[16px] leading-[24px] bg-transparent border-0 inline px-[6px] pt-[1px] pb-[23px] leading-6",
    active: "leading-[24px] text-gray-900 cursor-pointer border-b-[5px] border-red-600 !font-bold text-gray-900 cursor-pointer text-[16px] bg-transparent border-0 inline pb-[23px] leading-6 !px-[6px] !pt-[1px]",
    cta: "bg-[#ffbc0d] rounded px-[25px] py-[8px]  inline-flex items-center border-0 leading-6 no-underline cursor-pointer text-black font-medium "
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

const secondaryNavLeft = [
  { label: 'Language' },
  { label: 'Sign Up for Email' },
  { label: 'Careers' }
];

const secondaryNavRight = [
  { label: 'Search', icon: <SearchIcon /> },
  { label: 'Find Your Restaurant', icon: <LocationIcon /> }
];

const primaryNavItems = [
  { label: 'Our Menu', active: true },
  { label: 'Download App' },
  { label: 'MyMcDonald\'s Rewards' },
  { label: 'McValue™ & Deals' },
  { label: 'About Our Food' },
  { label: 'McDelivery®' },
  { label: 'Gift Cards' }
];

const gridStyles = {
  display: 'grid' as const,
  maxWidth: '1170px',
  gridTemplateColumns: '165px auto auto auto',
  margin: '0 auto',
};

const ourMenuDropdown = [
  {
    label: 'Snack Wrap®',
    img: CATEGORY_IMAGES['Snack Wrap®'],
  },
  {
    label: 'Spicy McMuffin®',
    img: CATEGORY_IMAGES['Spicy McMuffin®'],
  },
  {
    label: 'McValue™',
    img: CATEGORY_IMAGES['McValue™'],
  },
  {
    label: 'Breakfast',
    img: CATEGORY_IMAGES['Breakfast'],
  },
  {
    label: 'Burgers',
    img: CATEGORY_IMAGES['Burgers'],
  },
  {
    label: 'Chicken & Fish Sandwiches',
    img: CATEGORY_IMAGES['Chicken & Fish Sandwiches'],
  },
  {
    label: 'McNuggets® & McCrispy™ Strips',
    img: CATEGORY_IMAGES['McNuggets®'],
  },
  {
    label: 'Fries & Sides',
    img: CATEGORY_IMAGES['Fries & Sides'],
  },
  {
    label: 'Happy Meal®',
    img: CATEGORY_IMAGES['Happy Meal®'],
  },
  {
    label: 'Sweets & Treats',
    img: CATEGORY_IMAGES['Sweets & Treats'],
  },
  {
    label: 'McCafé® Coffees',
    img: CATEGORY_IMAGES['McCafé® Coffees'],
  },
  {
    label: 'Beverages',
    img: CATEGORY_IMAGES['Beverages'],
  },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleMenuClick = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const categoryToSlug = (category: string) => {
    return category.toLowerCase().replace(/[®™&\s]/g, '-').replace(/--+/g, '-');
  };

  const getMenuItemHref = (menu: any) => {
    if (menu.href) {
      return menu.href;
    }
    
    const categoryMap: { [key: string]: string } = {
      'Breakfast': '/category/breakfast',
      'Burgers': '/category/burgers', 
      'Chicken & Fish Sandwiches': '/category/chicken-fish-sandwiches',
      'McNuggets® & McCrispy™ Strips': '/category/mcnuggets-',
      'Fries & Sides': '/category/fries-sides',
      'Happy Meal®': '/category/happy-meal-',
      'Sweets & Treats': '/category/sweets-treats',
      'McCafé® Coffees': '/category/mccafe--coffees',
      'Beverages': '/category/beverages'
    };

    return categoryMap[menu.label] || '#';
  };

  return (
    <header className="bg-white border-b border-gray-200 shadow-[0_1px_8px_0_rgba(0,0,0,0.04),0_1px_5px_0_rgba(0,0,0,0.04)] pt-[15px]">
      <div style={gridStyles}>
        <div className="w-[108px] col-start-1 row-start-1 row-span-2 h-[108px] flex items-center mt-[3px] mb-[4px]">
          <Link href="/" className="block">
            <Image
              src="https://www.mcdonalds.com/content/dam/sites/usa/nfl/icons/arches-logo_108x108.jpg"
              alt="McDonald's Home"
              width={108}
              height={108}
            />
          </Link>
        </div>

        <div className="col-span-3 flex items-center justify-between pr-[40px]">
          <div className="flex items-center space-x-4">
            {secondaryNavLeft.map((item) => (
              <HeaderButton key={item.label} variant="default">
                {item.label}
              </HeaderButton>
            ))}
          </div>

          <div className="col-start-2 row-start-1 col-span-2 flex items-center space-x-4">
            {secondaryNavRight.map((item) => (
              <HeaderButton key={item.label} variant="default" className="flex items-center">
                {item.icon}
                {item.label}
              </HeaderButton>
            ))}
            <HeaderButton variant="cta">
              Order Now
            </HeaderButton>
          </div>
        </div>

        <nav className="col-start-2 row-start-2 col-span-2 flex items-end mt-[26px]">
          <ul className="flex">
            {primaryNavItems.map((item) => (
              <li key={item.label}>
                <HeaderButton
                  variant={item.active ? 'active' : 'primary'}
                  className={`h-full !mr-[12px] ${item.label === 'Our Menu' ? 'inline-flex items-end justify-between' : ''}`}
                  onClick={item.label === 'Our Menu' ? handleMenuClick : undefined}
                >
                  {item.label}
                  {item.label === 'Our Menu' && <ChevronIcon isOpen={isMenuOpen} />}
                </HeaderButton>
                {item.label === 'Our Menu' && isMenuOpen && (
                  <div className="absolute left-0 right-0 top-auto z-[1001] font-normal bg-white border border-gray-200 rounded shadow-lg pt-11 px-5 pb-12">
                    <div className="max-w-[765pt] mx-auto">
                      <ul className="columns-3">
                        {ourMenuDropdown.map((menu) => {
                          const href = getMenuItemHref(menu);
                          const isClickable = href !== '#';
                          
                          return (
                            <li key={menu.label} className="flex items-center transition">
                              {isClickable ? (
                                <Link 
                                  href={href} 
                                  className="flex items-center w-full mt-[2px]"
                                  onClick={handleMenuClick}
                                >
                                  <Image
                                    src={menu.img}
                                    alt={menu.label}
                                    width={78}
                                    height={78}
                                    className="mr-[14px] h-[78px] w-[78px] rounded object-cover"
                                  />
                                  <span className="menu-text text-gray-900">{menu.label}</span>
                                </Link>
                              ) : (
                                <div className="flex items-center w-full mt-[2px] cursor-default">
                                  <Image
                                    src={menu.img}
                                    alt={menu.label}
                                    width={78}
                                    height={78}
                                    className="mr-[14px] h-[78px] w-[78px] rounded object-cover opacity-50"
                                  />
                                  <span className="menu-text text-gray-400">{menu.label}</span>
                                </div>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                      <div className="mt-[54px] text-center">
                        <Link
                          onClick={handleMenuClick}
                          href="/"
                          className="inline-block text-center bg-white border border-[#adadad] rounded shadow-[0_1.5px_1.5px_0_rgba(0,0,0,0.08)] text-[#292929] text-[16px] leading-6 px-[25px] py-[13px] no-underline"
                        >
                          View Full Menu
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
