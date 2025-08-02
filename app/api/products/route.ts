import { NextRequest, NextResponse } from 'next/server';
import { getAllProducts } from '@/lib/actions/product.actions';

export async function GET(request: NextRequest) {
  try {
    const products = await getAllProducts();
    
    // Create response with caching headers
    const response = NextResponse.json(products);
    
    // Cache for 5 minutes on client, 1 hour on CDN
    response.headers.set('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=300');
    
    // Add ETag for conditional requests
    const etag = `"products-${Date.now()}"`;
    response.headers.set('ETag', etag);
    
    // Check if client has cached version
    const ifNoneMatch = request.headers.get('if-none-match');
    if (ifNoneMatch === etag) {
      return new NextResponse(null, { status: 304 });
    }
    
    return response;
  } catch (error) {
    console.error('Error fetching products:', error);
    return NextResponse.json(
      { error: 'Failed to fetch products' },
      { status: 500 }
    );
  }
}
