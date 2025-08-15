'use client';

import { useState } from 'react';
import { HEADER_GRID_STYLES } from '@/constants';
import { HEADER_STYLES } from '@/constants';
import HeaderLogo from './HeaderLogo';
import SecondaryNavigation from './SecondaryNavigation';
import PrimaryNavigation from './PrimaryNavigation';
import MobileMenu from './MobileMenu';
import { HamburgerIcon } from './HeaderIcons';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleMenuClick = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleMobileMenuClick = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      {/* Desktop Header */}
      <header className={`${HEADER_STYLES.CONTAINER} hidden lg:block`}>
        <div style={HEADER_GRID_STYLES}>
          <HeaderLogo />
          <SecondaryNavigation />
          <PrimaryNavigation isMenuOpen={isMenuOpen} onMenuClick={handleMenuClick} />
        </div>
      </header>

      {/* Mobile Header */}
      <header className="lg:hidden bg-white border-b border-gray-200 shadow-sm">
        <div className="flex items-center justify-between max-w-7xl px-1 mx-auto">
          <div className="flex items-center">
            <HeaderLogo />
            <button
              onClick={handleMobileMenuClick}
              className="ml-3 p-1 text-gray-700 hover:text-gray-900"
              aria-label="Toggle menu"
            >
              <HamburgerIcon isOpen={isMobileMenuOpen} />
            </button>
          </div>
          
          <button className="bg-[#ffbc0d] rounded px-3 py-1.5 text-black font-medium text-sm">
            Order Now
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
    </>
  );
}