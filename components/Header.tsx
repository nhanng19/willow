import Link from 'next/link';
import Image from 'next/image';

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
  const baseStyles = "font-medium transition-colors";
  const variants = {
    default: "text-sm text-gray-600 hover:text-red-600",
    primary: "text-gray-900 hover:text-red-600",
    active: "text-gray-900 hover:text-red-600 border-b-2 border-red-600",
    cta: "bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-4 py-1 rounded text-sm"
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

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200">
      <div style={gridStyles}>
        <div className="row-span-2 flex items-center">
          <Link href="/" className="block">
            <Image
              src="https://www.mcdonalds.com/content/dam/sites/usa/nfl/icons/arches-logo_108x108.jpg"
              alt="McDonald's Home"
              width={108}
              height={108}
            />
          </Link>
        </div>

        <div className="col-span-3 flex items-center justify-between py-2 border-b border-gray-100">
          <div className="flex items-center space-x-4">
            {secondaryNavLeft.map((item) => (
              <HeaderButton key={item.label} variant="default">
                {item.label}
              </HeaderButton>
            ))}
          </div>

          <div className="flex items-center space-x-4">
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

        <nav className="col-span-3 flex items-center justify-start space-x-8">
          {primaryNavItems.map((item) => (
            <HeaderButton 
              key={item.label} 
              variant={item.active ? 'active' : 'primary'}
              className="h-full"
            >
              {item.label}
            </HeaderButton>
          ))}
        </nav>
      </div>
    </header>
  );
}
