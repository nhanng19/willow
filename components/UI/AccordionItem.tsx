import { useState } from 'react';

interface AccordionItemProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

const AccordionItem = ({ title, children, defaultOpen = false }: AccordionItemProps) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  const toggleAccordion = () => {
    setIsOpen(!isOpen);
  };
  return (
    <div className="border-y border-gray-200">
      <h3>
        <button
          className="antialiased overflow-visible appearance-none block bg-transparent m-0 w-full text-left outline-none cursor-pointer border border-transparent border-r-0 border-l-0 py-[24.5px] px-0 text-[20px] lg:text-2xl text-black transition-colors"
          onClick={toggleAccordion}
          aria-expanded={isOpen}
        >
          <div className="flex justify-between items-center">
            <span className="font-semibold text-gray-900">{title}</span>
            <span style={{ color: '#bd0017' }}>
              {isOpen ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              )}
            </span>
          </div>
        </button>
      </h3>
      {isOpen && (
        <div className="lg:px-6 lg:pb-6">
          {children}
        </div>
      )}
    </div>
  );
};

export default AccordionItem;
