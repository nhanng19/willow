import { Product } from '@/types';
import ProductItem from './ProductItem';

interface ProductGridProps {
  products: Product[];
  header?: string;
  headerStyle?: 'main' | 'category';
  emptyMessage?: string;
  columns?: 2 | 3 | 4; 
}

export default function ProductGrid({ 
  products, 
  header, 
  headerStyle = 'main',
  emptyMessage = "No items available",
  columns = 4 // Default to 4 columns
}: ProductGridProps) {
  const getHeaderClassName = () => {
    return headerStyle === 'category' 
      ? "text-center font-bold text-gray-900 leading-[40px] mt-[50px] text-[36px]"
      : "text-[28px] lg:text-[54px] font-bold";
  };

  const getColumnClasses = () => {
    switch (columns) {
      case 3:
        return 'lg:flex-[0_0_33.333%] lg:max-w-[33.333%]';
      case 4:
        return 'lg:flex-[0_0_25%] lg:max-w-[25%]';
      default:
        return 'lg:flex-[0_0_50%] lg:max-w-[50%]';
    }
  };

  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        {header && (
          <div className="mb-6">
            <h1 className={getHeaderClassName()}>{header}</h1>
          </div>
        )}
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div>
      {header && (
        <div className="mb-6 text-center">
          {headerStyle === 'category' ? (
            <h2 className={getHeaderClassName()}>{header}</h2>
          ) : (
            <h1 className={getHeaderClassName()}>{header}</h1>
          )}
        </div>
      )}
      
      <ul className="flex flex-wrap w-full list-none m-0 p-0 mb-[75pt]">
        {products.map((product) => (
          <ProductItem 
            key={product._id} 
            product={product} 
            columnClass={getColumnClasses()}
          />
        ))}
      </ul>
    </div>
  );
}