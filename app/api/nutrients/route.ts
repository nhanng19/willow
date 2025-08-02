import { NextRequest, NextResponse } from 'next/server';
import { getNutrientsByProductId } from '@/lib/actions/nutrient.actions';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const productId = searchParams.get('productId');

    if (!productId) {
      return NextResponse.json(
        { error: 'Product ID is required' },
        { status: 400 }
      );
    }

    const nutrients = await getNutrientsByProductId(parseInt(productId));
    
    return NextResponse.json(nutrients);
  } catch (error) {
    console.error('Error fetching nutrients:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
