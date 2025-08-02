import { useState } from 'react';
import AccordionItem from './AccordionItem';
interface FooterLink {
  readonly title: string;
  readonly url?: string;
}

interface FooterSection {
  readonly id: string;
  readonly title: string;
  readonly links: readonly FooterLink[];
}

interface FooterNavigationProps {
  sections: readonly FooterSection[];
}

const FooterNavigation = ({ sections }: FooterNavigationProps) => {

  return (
    <>
      <nav className="hidden lg:block" aria-label="McDonald's footer links">
        <ul className="grid grid-cols-4 gap-8">
          {sections.map((section) => (
            <li key={section.id} className="space-y-4">
              <h2 className="text-lg font-semibold text-gray-900">
                {section.title}
              </h2>
              <ul className="space-y-2">
                {section.links.map((link, index) => (
                  <li key={index}>
                    <span className="text-sm text-gray-600 hover:text-gray-900 transition-colors cursor-pointer">
                      {link.title}
                    </span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </nav>

      <nav className="lg:hidden" aria-label="McDonald's footer links">
        <div className="space-y-2">
          {sections.map((section) => (
            <AccordionItem
              key={section.id}
              title={section.title}
            >
              <ul className="space-y-2">
                {section.links.map((link, index) => (
                  <li key={index}>
                    <span className="text-sm text-gray-600 hover:text-gray-900 transition-colors block py-1 cursor-pointer">
                      {link.title}
                    </span>
                  </li>
                ))}
              </ul>
            </AccordionItem>
          ))}
        </div>
      </nav>
    </>
  );
};

export default FooterNavigation;
