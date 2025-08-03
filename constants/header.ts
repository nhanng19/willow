export const SECONDARY_NAV_LEFT = [
  { label: 'Language' },
  { label: 'Sign Up for Email' },
  { label: 'Careers' }
];

export const SECONDARY_NAV_RIGHT = [
  { label: 'Search' },
  { label: 'Find Your Restaurant' }
];

export const PRIMARY_NAV_ITEMS = [
  { label: 'Our Menu', active: true },
  { label: 'Download App' },
  { label: 'MyMcDonald\'s Rewards' },
  { label: 'McValue™ & Deals' },
  { label: 'About Our Food' },
  { label: 'McDelivery®' },
  { label: 'Gift Cards' }
];

export const HEADER_GRID_STYLES = {
  display: 'grid' as const,
  maxWidth: '1170px',
  gridTemplateColumns: '165px auto auto auto',
  margin: '0 auto',
};

export const MENU_DROPDOWN_ITEMS = [
  {
    label: 'Snack Wrap®',
    category: 'Snack Wrap®',
  },
  {
    label: 'Spicy McMuffin®',
    category: 'Spicy McMuffin®',
  },
  {
    label: 'McValue™',
    category: 'McValue™',
  },
  {
    label: 'Breakfast',
    category: 'Breakfast',
  },
  {
    label: 'Burgers',
    category: 'Burgers',
  },
  {
    label: 'Chicken & Fish Sandwiches',
    category: 'Chicken & Fish Sandwiches',
  },
  {
    label: 'McNuggets® & McCrispy™ Strips',
    category: 'McNuggets®',
  },
  {
    label: 'Fries & Sides',
    category: 'Fries & Sides',
  },
  {
    label: 'Happy Meal®',
    category: 'Happy Meal®',
  },
  {
    label: 'Sweets & Treats',
    category: 'Sweets & Treats',
  },
  {
    label: 'McCafé® Coffees',
    category: 'McCafé® Coffees',
  },
  {
    label: 'Beverages',
    category: 'Beverages',
  },
];

export const CATEGORY_ROUTE_MAP: { [key: string]: string } = {
  'Breakfast': '/category/breakfast',
  'Burgers': '/category/burgers', 
  'Chicken & Fish Sandwiches': '/category/chicken-fish-sandwiches',
  'McNuggets® & McCrispy™ Strips': '/category/mcnuggets-',
  'Fries & Sides': '/category/fries-sides',
  'Happy Meal®': '/category/happy-meal-',
  'Sweets & Treats': '/category/sweets-treats',
  'McCafé® Coffees': '/category/mccafe--coffees',
  'Beverages': '/category/beverages'
};


export const HEADER_STYLES = {
  CONTAINER: "bg-white border-b border-gray-200 shadow-[0_1px_8px_0_rgba(0,0,0,0.04),0_1px_5px_0_rgba(0,0,0,0.04)] pt-[15px]",
} as const;
