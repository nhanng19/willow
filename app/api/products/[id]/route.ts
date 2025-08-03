import { NextRequest, NextResponse } from 'next/server';
import { getProductById } from '@/lib/actions/product.actions';
import { NotFoundError } from '@/types/errors';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const product = await getProductById(params.id);
    
    if (!product) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      );
    }

    // Create response with aggressive caching for individual products
    const response = NextResponse.json(product);
    
    // Cache for 10 minutes on client, 24 hours on CDN (products rarely change)
    response.headers.set('Cache-Control', 'public, s-maxage=86400, stale-while-revalidate=600');
    
    // Add ETag for conditional requests
    const etag = `"product-${params.id}-${product._id}"`;
    response.headers.set('ETag', etag);
    
    // Check if client has cached version
    const ifNoneMatch = request.headers.get('if-none-match');
    if (ifNoneMatch === etag) {
      return new NextResponse(null, { status: 304 });
    }

    return response;
  } catch (error) {
    console.error('Error fetching product:', error);
    return NextResponse.json(
      { error: 'Failed to fetch product' },
      { status: 500 }
    );
  }
}