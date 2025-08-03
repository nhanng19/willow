import { Product } from '@/types';
import ProductItem from './ProductItem';

interface ProductGridProps {
  products: Product[];
  emptyMessage?: string;
  header?: string;
  headerStyle?: 'main' | 'category';
}

export default function ProductGrid({ products, emptyMessage = "No items available", header, headerStyle = 'main' }: ProductGridProps) {
  const getHeaderClassName = () => {
    return headerStyle === 'category' 
      ? "text-center font-bold text-gray-900 leading-[40px] mt-[50px] text-[36px]"
      : "text-[54px] font-bold";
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
          <ProductItem key={product._id} product={product} />
        ))}
      </ul>
    </div>
  );
}