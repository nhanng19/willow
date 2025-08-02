'use client';

import { useState } from 'react';
import { HEADER_GRID_STYLES } from '@/constants';
import { HEADER_STYLES } from '@/constants';
import HeaderLogo from './HeaderLogo';
import SecondaryNavigation from './SecondaryNavigation';
import PrimaryNavigation from './PrimaryNavigation';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleMenuClick = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  return (
    <header className={HEADER_STYLES.CONTAINER}>
      <div style={HEADER_GRID_STYLES}>
        <HeaderLogo />
        <SecondaryNavigation />
        <PrimaryNavigation isMenuOpen={isMenuOpen} onMenuClick={handleMenuClick} />
      </div>
    </header>
  );
}
