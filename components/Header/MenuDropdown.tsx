import Link from 'next/link';
import { MENU_DROPDOWN_ITEMS, CATEGORY_ROUTE_MAP } from '@/constants';
import MenuItemImage from './MenuItemImage';
import Button from '../UI/Button';

interface MenuDropdownProps {
  isOpen: boolean;
  onMenuClick: () => void;
}

const MenuDropdown = ({ isOpen, onMenuClick }: MenuDropdownProps) => {
  const getMenuItemHref = (menu: any) => {
    if (menu.href) {
      return menu.href;
    }
    return CATEGORY_ROUTE_MAP[menu.label] || '#';
  };

  if (!isOpen) return null;

  return (
    <div className="absolute left-0 right-0 top-auto z-[1001] font-normal bg-white border border-gray-200 rounded shadow-lg pt-11 px-5 pb-12">
      <div className="max-w-[765pt] mx-auto">
        <ul className="columns-3">
          {MENU_DROPDOWN_ITEMS.map((menu) => {
            const href = getMenuItemHref(menu);
            const isClickable = href !== '#';
            
            return (
              <li key={menu.label} className="flex items-center transition">
                <MenuItemImage
                  menu={menu}
                  href={href}
                  isClickable={isClickable}
                  onMenuClick={onMenuClick}
                />
              </li>
            );
          })}
        </ul>
        <div className="mt-[54px] text-center">
          <Link href="/" onClick={onMenuClick}>
            <Button variant="outline">
              View Full Menu
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MenuDropdown;
