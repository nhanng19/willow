import { SECONDARY_NAV_LEFT, SECONDARY_NAV_RIGHT } from '@/constants';
import { SearchIcon, LocationIcon } from './HeaderIcons';
import Button from '../UI/Button';

const SecondaryNavigation = () => {
  return (
    <div className="col-span-3 flex items-center justify-between pr-[40px]">
      <div className="flex items-center space-x-12">
        {SECONDARY_NAV_LEFT.map((item) => (
          <Button key={item.label} variant="default">
            {item.label}
          </Button>
        ))}
      </div>

      <div className="col-start-2 row-start-1 col-span-2 flex items-center space-x-8">
        {SECONDARY_NAV_RIGHT.map((item) => (
          <Button 
            key={item.label} 
            variant="default" 
            className={`flex items-center ${item.label === 'Find Your Restaurant' ? '!text-blue-800 hover:text-blue-800 underline cursor-pointer' : ''}`}
          >
            {item.label === 'Search' && <SearchIcon />}
            {item.label === 'Find Your Restaurant' && <LocationIcon />}
            {item.label}
          </Button>
        ))}
        <Button variant="cta">
          Order Now
        </Button>
      </div>
    </div>
  );
};

export default SecondaryNavigation;
