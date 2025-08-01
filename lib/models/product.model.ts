import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  id: { type: Number, required: true },
  marketing_name: { type: String, required: true },
  description: { type: String, required: true },
  ingredients: { type: String, required: true },
  additional_ingredient_statement: { type: String, default: "" },
  category: { type: String, required: true },
  error: { type: String, default: "" },
  keywords: { type: String, default: "" }, // Changed from array to string to match your document
  menu_item_no: { type: Number, required: true },
  short_name: { type: String, required: true, unique: true },
  time_of_day: { type: String, default: "" },
  type: { type: String, required: true },
  isAvailable: { type: Boolean, default: true },
});

const Product = mongoose.models.Product || mongoose.model("Product", productSchema);

export default Product;
