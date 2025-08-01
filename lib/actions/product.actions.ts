import { connectToDB } from '../mongoose';
import Product from '../models/product.model';

export async function getAllProducts() {
  await connectToDB();
  return Product.find().sort({ menu_item_no: 1 });
}

export async function getProductById(id: string) {
  await connectToDB();
  return Product.findOne({ id: parseInt(id) });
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