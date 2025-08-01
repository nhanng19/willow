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
