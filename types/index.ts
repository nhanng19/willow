export * from "./errors";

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
}