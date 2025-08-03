import { connectToDB } from "../mongoose";
import Nutrient from "../models/nutrient.model";
import { Nutrient as NutrientType } from "@/types";

export async function getNutrientsByProductId(productId: number): Promise<NutrientType[]> {
  try {
    await connectToDB();
    
    const nutrients = await Nutrient.find({ product_id: productId }).lean();
    
    return nutrients.map(nutrient => ({
      _id: nutrient._id?.toString(),
      product_id: nutrient.product_id,
      name: nutrient.name,
      value: nutrient.value,
      unit: nutrient.unit,
      hundred_g_per_product: nutrient.hundred_g_per_product,
      recommended_daily_value: nutrient.recommended_daily_value,
      createdAt: nutrient.createdAt,
      updatedAt: nutrient.updatedAt
    }));
  } catch (error) {
    console.error("Error fetching nutrients:", error);
    throw new Error("Failed to fetch nutrients");
  }
}

