export * from "./errors";

export interface Nutrient {
  _id?: string;
  product_id: number;
  name: string;
  value: number;
  unit: string;
  hundred_g_per_product: number;
  recommended_daily_value: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface Product {
  _id?: string;
  id: number;
  name: string;
  marketing_name: string;
  description?: string;
  ingredients?: string;
  additional_ingredient_statement?: string;
  keywords?: string[];
  menu_item_no?: number;
  short_name?: string;
  time_of_day?: string;
  type?: string;
  isAvailable?: boolean;
  category: string;
  error?: string;
  nutrients?: Nutrient[];
}