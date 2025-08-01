export const AWS_S3_BUCKET_URL = process.env.AWS_S3_BUCKET_URL || "https://mcdonalds-images-willow-2025.s3.amazonaws.com/mcdonalds-products";

export const CATEGORY_ORDER = [
  'Featured Favorites',
  'Breakfast',
  'Burgers', 
  'Chicken & Fish Sandwiches',
  'McNuggets®',
  'Fries & Sides',
  'Happy Meal®',
  'Sweets & Treats',
  'McCafé® Coffees',
  'Beverages'
];

export const CATEGORY_MAPPING = {
  'Chicken & Fish Sandwiches': 'Chicken &amp; Fish Sandwiches',
  'McNuggets®': 'McNuggets®',
  'Happy Meal®': 'Happy Meal®',
  'McCafé® Coffees': 'McCafé® Coffees',
  'Breakfast': 'Breakfast',
  'Burgers': 'Burgers',
  'Fries & Sides': 'Fries &amp; Sides',
  'Sweets & Treats': 'Sweets &amp; Treats',
  'Beverages': 'Beverages'
};

export const CATEGORY_IMAGES = {
  'Featured Favorites': 'https://s7d1.scene7.com/is/image/mcdonalds/FeaturedFavorites_NavImage:category-panel-left-desktop',
  'Snack Wrap®': 'https://s7d1.scene7.com/is/image/mcdonalds/NEW_DC_Category_202504_SnackWraps_160x160v2:category-panel-left-desktop',
  'Spicy McMuffin®': 'https://s7d1.scene7.com/is/image/mcdonalds/Category_202506_SpicyBreakfast_160x160:category-panel-left-desktop',
  'McValue™': 'https://s7d1.scene7.com/is/image/mcdonalds/DC_Category_202411_McValue_160x160:category-panel-left-desktop',
  'Breakfast': 'https://s7d1.scene7.com/is/image/mcdonalds/breakfast_300x300:category-panel-left-desktop',
  'Burgers': 'https://s7d1.scene7.com/is/image/mcdonalds/LeftRail_BurgersPCP_160x160:category-panel-left-desktop',
  'Chicken & Fish Sandwiches': 'https://s7d1.scene7.com/is/image/mcdonalds/LeftRail_ChickenFishPCP_160x160:category-panel-left-desktop',
  'McNuggets®': 'https://s7d1.scene7.com/is/image/mcdonalds/NavImage_McStripsAndMcNuggets_160x160_NEW:category-panel-left-desktop',
  'Fries & Sides': 'https://s7d1.scene7.com/is/image/mcdonalds/Category_202408_FriesandSides_160x160:category-panel-left-desktop',
  'Happy Meal®': 'https://s7d1.scene7.com/is/image/mcdonalds/nav_happy_meal_160x160:category-panel-left-desktop',
  'Sweets & Treats': 'https://s7d1.scene7.com/is/image/mcdonalds/desserts_shakes_300x300:category-panel-left-desktop',
  'McCafé® Coffees': 'https://s7d1.scene7.com/is/image/mcdonalds/mccafe_300x300:category-panel-left-desktop',
  'Beverages': 'https://s7d1.scene7.com/is/image/mcdonalds/NavImage_Beverages_160x160:category-panel-left-desktop'
};


export const FEATURED_FAVORITES = [
  { 
    _id: 'featured_203901',
    id: 203901, 
    name: 'Spicy McCrispy™',
    marketing_name: 'Spicy McCrispy™',
    category: 'Featured Favorites'
  },
  { 
    _id: 'featured_200463',
    id: 200463, 
    name: 'Big Mac®',
    marketing_name: 'Big Mac®',
    category: 'Featured Favorites'
  },
  { 
    _id: 'featured_200692',
    id: 200692, 
    name: 'Chicken McNuggets®',
    marketing_name: 'Chicken McNuggets®',
    category: 'Featured Favorites'
  },
  { 
    _id: 'featured_200466',
    id: 200466, 
    name: 'Quarter Pounder®* with Cheese',
    marketing_name: 'Quarter Pounder®* with Cheese',
    category: 'Featured Favorites'
  },
  { 
    _id: 'featured_203885',
    id: 203885, 
    name: 'McCafé® Iced Coffee',
    marketing_name: 'McCafé® Iced Coffee',
    category: 'Featured Favorites'
  },
  { 
    _id: 'featured_200298',
    id: 200298, 
    name: 'Egg McMuffin®',
    marketing_name: 'Egg McMuffin®',
    category: 'Featured Favorites'
  },
  { 
    _id: 'featured_200267',
    id: 200267, 
    name: 'Sausage Burrito',
    marketing_name: 'Sausage Burrito',
    category: 'Featured Favorites'
  }
];