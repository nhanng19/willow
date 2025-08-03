import { connectToDB } from '../mongoose';
import Product from '../models/product.model';
import { getNutrientsByProductId } from './nutrient.actions';
import { Product as ProductType } from '@/types';

export async function getAllProducts() {
  await connectToDB();
  return Product.find().sort({ menu_item_no: 1 });
}

export async function getProductById(id: string): Promise<ProductType | null> {
  try {
    await connectToDB();
    const product = await Product.findOne({ id: parseInt(id) }).lean() as any;
    
    if (!product) {
      return null;
    }

    const nutrients = await getNutrientsByProductId(product.id);

    return {
      _id: product._id?.toString(),
      id: product.id,
      name: product.name,
      marketing_name: product.marketing_name,
      description: product.description,
      ingredients: product.ingredients,
      additional_ingredient_statement: product.additional_ingredient_statement,
      keywords: product.keywords ? [product.keywords] : [],
      menu_item_no: product.menu_item_no,
      short_name: product.short_name,
      time_of_day: product.time_of_day,
      type: product.type,
      isAvailable: product.isAvailable,
      category: product.category,
      error: product.error,
      nutrients: nutrients
    };
  } catch (error) {
    console.error("Error fetching product with nutrients:", error);
    throw new Error("Failed to fetch product");
  }
}

export async function getProductsByCategory(category: string) {
  await connectToDB();
  return Product.find({ category: category }).sort({ menu_item_no: 1 });
}

export async function getAllCategories() {
  await connectToDB();
  const categories = await Product.distinct('category');
  return categories.map(cat => cat.replace(/&amp;/g, '&'));
}