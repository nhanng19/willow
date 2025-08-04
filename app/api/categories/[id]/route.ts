import { NextRequest, NextResponse } from 'next/server';
import { getProductsByCategory } from '@/lib/actions/product.actions';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const awaitParams = await params;
    const products = await getProductsByCategory(awaitParams.id);
    return NextResponse.json(products);
  } catch (error) {
    console.error('Error fetching products by category:', error);
    return NextResponse.json(
      { error: 'Failed to fetch products for category' },
      { status: 500 }
    );
  }
}