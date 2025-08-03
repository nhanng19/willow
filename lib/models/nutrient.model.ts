import mongoose from "mongoose";

const nutrientSchema = new mongoose.Schema({
  product_id: { type: Number, required: true, index: true },
  name: { type: String, required: true },
  value: { type: Number, required: true },
  unit: { type: String, required: true },
  hundred_g_per_product: { type: Number, required: true },
  recommended_daily_value: { type: String, default: "" },
}, {
  timestamps: true
});

nutrientSchema.index({ product_id: 1, name: 1 });

const Nutrient = mongoose.models.Nutrient || mongoose.model("Nutrient", nutrientSchema);

export default Nutrient;
