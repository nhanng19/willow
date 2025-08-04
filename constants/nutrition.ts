export const PRIMARY_NUTRIENTS = [
  { name: 'Calories', unit: 'Cal.' },
  { name: 'Protein', unit: 'g' },
  { name: 'Total Carbs', unit: 'g' },
  { name: 'Total Fat', unit: 'g' }
];

export const NUTRIENT_SEARCH_TERMS = {
  PRIMARY_NAMES: ['calories', 'protein', 'carb', 'fat'],
  CARB_ALIASES: ['carbohydrate'],
  FAT_EXCLUSIONS: ['saturated'],
  SECONDARY_INCLUSIONS: ['saturated', 'trans']
};

export const NUTRITION_DISPLAY_CONFIG = {
  PRIMARY_FONT_SIZE: 'text-[28px] lg:text-[36px]',
  SECONDARY_FONT_SIZE: 'text-[1pc]',
  GRID_COLS_MOBILE: 'grid-cols-2',
  GRID_COLS_DESKTOP: 'md:grid-cols-4',
  SECONDARY_GRID_COLS: 'lg:grid-cols-3'
};

export const DAILY_VALUE_CONFIG = {
  CALORIE_BASE: 2000,
  DISCLAIMER_TEXT: 'Percent Daily Values (DV) are based on a 2,000 calorie diet'
};
