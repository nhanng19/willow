import { connectToDB } from '../mongoose';
import Product from '../models/product.model';

export async function getAllProducts() {
  await connectToDB();
  return Product.find({ isAvailable: true }).sort({ menu_item_no: 1 });
}
