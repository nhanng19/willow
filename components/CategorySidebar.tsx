import { CATEGORY_ORDER, CATEGORY_IMAGES } from '@/constants';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import CategoryLink from './CategoryLink';

interface CategorySidebarProps {
  selectedCategory?: string;
}

export default function CategorySidebar({ selectedCategory }: CategorySidebarProps) {
  const pathname = usePathname();
  const isHomePage = pathname === '/';
  const isCategoryPage = pathname.startsWith('/category/');

  const categoryToSlug = (category: string) => {
    return category.toLowerCase().replace(/[®™&\s]/g, '-').replace(/--+/g, '-');
  };

  return (
    <>
      {/* Desktop Sidebar - Always show with original styling */}
      <aside className="hidden lg:block col-span-3">
        <nav aria-label="full menu">
          
          {/* Featured Favorites */}
          <ul className="mb-[13px] lg:mb-6 border border-[#adadad] rounded shadow-[0_1.5px_1.5px_0_rgba(41,41,41,0.08)] min-h-[4.875rem] mb-[27px] lg:block lg:mb-[30px]">
            <li>
              <CategoryLink
                category="Featured Favorites"
                href="/"
                isSelected={selectedCategory === 'Featured Favorites' || (!selectedCategory && isHomePage)}
              />
            </li>
          </ul>

          {/* Other Categories */}
          <ul className="border border-[#adadad] rounded shadow-[0_1.5px_1.5px_0_rgba(41,41,41,0.08)] min-h-[4.875rem] mb-[27px] lg:block lg:mb-[30px]">
            {CATEGORY_ORDER.slice(4).map((category) => (
              <li key={category}>
                <CategoryLink
                  category={category}
                  href={`/category/${categoryToSlug(category)}`}
                  isSelected={selectedCategory === category}
                />
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* Mobile - Home Page: Show categories in grid */}
      {isHomePage && (
        <div className="lg:hidden col-span-12 mb-8">
          <h1 className="text-center leading-[40px] text-[28px] lg:text-[36px] font-bold">McDonald's Menu</h1>
          <ul className="flex flex-wrap w-full list-none m-0 p-0 mb-[75pt]">
            {CATEGORY_ORDER.slice(1).map((category) => (
              <li key={category} className="w-full flex-[0_0_50%] text-center list-none lg:flex-[0_0_25%] lg:max-w-[33%] mt-[40px] lg:mt-[50px] mb-[40px] lg:max-h-[380px]">
                <Link
                  href={`/category/${categoryToSlug(category)}`}
                  className="hover:opacity-80 transition-opacity flex flex-col items-center"
                >
                  <div>
                    <img 
                      src={CATEGORY_IMAGES[category as keyof typeof CATEGORY_IMAGES]} 
                      alt={category} 
                      className="w-[144px] h-[144px] lg:w-[178px] lg:h-[178px] rounded-lg"
                    />
                  </div>
                  <h3 className="text-gray-900 text-xl tracking-tight mt-5 leading-6">{category}</h3>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}