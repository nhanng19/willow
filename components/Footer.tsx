'use client';

import SocialMediaLinks from './SocialMediaLinks';
import AppStoreButtons from './AppStoreButtons';
import FooterLegalLinks from './FooterLegalLinks';
import FooterNavigation from './FooterNavigation';
import FooterCopyright from './FooterCopyright';
import {
  FOOTER_SECTIONS,
  SOCIAL_LINKS,
  APP_STORE_LINKS,
  LEGAL_LINKS,
  FOOTER_METADATA
} from '@/constants/footer';

const Footer = () => {
  return (
    <footer className="bg-white pt-[75pt] pb-[75pt]">
      <div className="max-w-[1170px] mx-auto px-5 py-9 bg-white">
        <FooterNavigation sections={FOOTER_SECTIONS} />

        <div className="mt-8 pt-8 border-t border-gray-200">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center space-y-6 lg:space-y-0">
            <SocialMediaLinks socialLinks={SOCIAL_LINKS} />
            <AppStoreButtons appStoreLinks={APP_STORE_LINKS} />
          </div>
        </div>

        <hr className="my-8 border-gray-200" />

        <div className="space-y-6">
          <FooterLegalLinks legalLinks={LEGAL_LINKS} />
          <FooterCopyright metadata={FOOTER_METADATA} />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
