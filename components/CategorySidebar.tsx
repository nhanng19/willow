import { CATEGORY_ORDER, CATEGORY_IMAGES } from '@/constants';
import Link from 'next/link';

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
        <h1 className="text-2xl font-bold mb-6">
          <Link href="/" className="hover:text-red-600">McDonald's Menu</Link>
        </h1>
        
        {showFeaturedFavorites && (
          <ul className="mb-6">
            <li>
              <Link
                href="/"
                className={`cursor-pointer w-full text-left p-3 rounded transition-colors block ${
                  selectedCategory === 'Featured Favorites' || !selectedCategory
                    ? 'border-l-4 border-red-500 font-bold'
                    : ''
                }`}
              >
                <div className="flex items-center">
                  <img 
                    src={CATEGORY_IMAGES['Featured Favorites']} 
                    alt="Featured Favorites" 
                    className="w-12 h-12 rounded mr-3"
                  />
                  <span className="font-inherit">Featured Favorites</span>
                </div>
              </Link>
            </li>
          </ul>
        )}

        <ul className="space-y-2">
          {CATEGORY_ORDER.slice(1).map((category) => (
            <li key={category}>
              <Link
                href={`/category/${categoryToSlug(category)}`}
                className={`cursor-pointer w-full text-left p-3 rounded transition-colors block ${
                  selectedCategory === category 
                    ? 'border-l-4 border-red-500 font-bold' 
                    : ''
                }`}
              >
                <div className="flex items-center">
                  <img 
                    src={CATEGORY_IMAGES[category]} 
                    alt={category} 
                    className="w-12 h-12 rounded mr-3"
                  />
                  <span className="font-inherit">{category}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}