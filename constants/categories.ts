export const CATEGORIES = {
  'Featured Favorites': {
    dbName: 'Featured Favorites',
    image: '/images/products/Featured Favorites.jpg'
  },
  'Snack Wrap®': {
    dbName: 'Snack Wrap®',
    image: '/images/products/Snack Wrap.jpg'
  },
  'Spicy McMuffin®': {
    dbName: 'Spicy McMuffin®',
    image: '/images/products/Spicy McMuffin.jpg'
  },
  'McValue™': {
    dbName: 'McValue™',
    image: '/images/products/McValue.jpg'
  },
  'Breakfast': {
    dbName: 'Breakfast',
    image: '/images/products/Breakfast.jpg'
  },
  'Burgers': {
    dbName: 'Burgers',
    image: '/images/products/Burgers.jpg'
  },
  'Chicken & Fish Sandwiches': {
    dbName: 'Chicken &amp; Fish Sandwiches',
    image: '/images/products/Chicken & Fish Sandwiches.jpg'
  },
  'McNuggets®': {
    dbName: 'McNuggets®',
    image: '/images/products/McNuggets.jpg'
  },
  'Fries & Sides': {
    dbName: 'Fries &amp; Sides',
    image: '/images/products/Fries & Sides.jpg'
  },
  'Happy Meal®': {
    dbName: 'Happy Meal®',
    image: '/images/products/Happy Meal.jpg'
  },
  'Sweets & Treats': {
    dbName: 'Sweets &amp; Treats',
    image: '/images/products/Sweets & Treats.jpg'
  },
  'McCafé® Coffees': {
    dbName: 'McCafé® Coffees',
    image: '/images/products/McCafe Coffees.jpg'
  },
  'Beverages': {
    dbName: 'Beverages',
    image: '/images/products/Beverages.jpg'
  }
} as const;

export const CATEGORY_ORDER = Object.keys(CATEGORIES);

export const CATEGORY_MAPPING = Object.fromEntries(
  Object.entries(CATEGORIES).map(([key, value]) => [key, value.dbName])
);

export const CATEGORY_IMAGES = Object.fromEntries(
  Object.entries(CATEGORIES).map(([key, value]) => [key, value.image])
);