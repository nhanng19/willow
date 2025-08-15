import { PRIMARY_NAV_ITEMS } from '@/constants';
import Button from '../UI/Button';
import MenuDropdown from './MenuDropdown';
import { ChevronIcon } from './HeaderIcons';

interface PrimaryNavigationProps {
  isMenuOpen: boolean;
  onMenuClick: () => void;
}

const PrimaryNavigation = ({ isMenuOpen, onMenuClick }: PrimaryNavigationProps) => {
  return (
    <nav className="col-start-2 row-start-2 col-span-2 flex items-end mt-[26px]">
      <ul className="flex">
        {PRIMARY_NAV_ITEMS.map((item) => (
          <li key={item.label}>
            <Button
              variant={item.active ? 'active' : 'primary'}
              className={`h-full !mr-[14px] ${item.label === 'Our Menu' ? 'inline-flex items-end justify-between' : ''}`}
              onClick={item.label === 'Our Menu' ? onMenuClick : undefined}
            >
              {item.label}
              {item.label === 'Our Menu' && <ChevronIcon isOpen={isMenuOpen} />}
            </Button>
            {item.label === 'Our Menu' && (
              <MenuDropdown isOpen={isMenuOpen} onMenuClick={onMenuClick} />
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default PrimaryNavigation;
