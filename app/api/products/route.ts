import { NextRequest, NextResponse } from 'next/server';
import { getAllProducts } from '@/lib/actions/product.actions';

export async function GET(request: NextRequest) {
  try {
    const products = await getAllProducts();
    
    const response = NextResponse.json(products);
    
    // Cache for 5 minutes on client, 1 hour on CDN
    response.headers.set('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=300');
    
    return response;
  } catch (error) {
    console.error('Error fetching products:', error);
    return NextResponse.json(
      { error: 'Failed to fetch products' },
      { status: 500 }
    );
  }
}
