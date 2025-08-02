import { CATEGORY_ORDER } from '@/constants';
import CategoryLink from './CategoryLink';

interface CategorySidebarProps {
  selectedCategory?: string;
  showFeaturedFavorites?: boolean;
}

export default function CategorySidebar({ 
  selectedCategory, 
  showFeaturedFavorites = true 
}: CategorySidebarProps) {
  
  const categoryToSlug = (category: string) => {
    return category.toLowerCase().replace(/[®™&\s]/g, '-').replace(/--+/g, '-');
  };

  return (
    <aside className="col-span-3">
      <nav aria-label="full menu">
        {showFeaturedFavorites && (
          <ul className="border border-[#adadad] rounded shadow-[0_1.5px_1.5px_0_rgba(41,41,41,0.08)] min-h-[4.875rem] mb-[27px] lg:block lg:mb-[30px]">
            <li>
              <CategoryLink
                category="Featured Favorites"
                href="/"
                isSelected={selectedCategory === 'Featured Favorites' || !selectedCategory}
              />
            </li>
          </ul>
        )}

        <ul className="border border-[#adadad] rounded shadow-[0_1.5px_1.5px_0_rgba(41,41,41,0.08)] min-h-[4.875rem] m-0 p-0">
          {CATEGORY_ORDER.slice(1).map((category) => (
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
  );
}