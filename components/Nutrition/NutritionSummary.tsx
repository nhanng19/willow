import { Nutrient } from '@/types';
import { 
  PRIMARY_NUTRIENTS,
  NUTRIENT_SEARCH_TERMS,
  NUTRITION_DISPLAY_CONFIG,
  DAILY_VALUE_CONFIG
} from '@/constants';

interface NutritionSummaryProps {
  nutrients: Nutrient[];
}

const NutritionSummary = ({ nutrients }: NutritionSummaryProps) => {
  const getPrimaryNutrient = (name: string) => {
    return nutrients.find(n => 
      n.name.toLowerCase().includes(name.toLowerCase()) ||
      (name === 'Total Carbs' && NUTRIENT_SEARCH_TERMS.CARB_ALIASES.some(alias => 
        n.name.toLowerCase().includes(alias))) ||
      (name === 'Total Fat' && n.name.toLowerCase().includes('fat') && 
        !NUTRIENT_SEARCH_TERMS.FAT_EXCLUSIONS.some(exclusion => 
          n.name.toLowerCase().includes(exclusion)))
    );
  };

  const getSecondaryNutrients = () => {
    return nutrients.filter(n => 
      !NUTRIENT_SEARCH_TERMS.PRIMARY_NAMES.some(primary => n.name.toLowerCase().includes(primary)) ||
      NUTRIENT_SEARCH_TERMS.SECONDARY_INCLUSIONS.some(inclusion => 
        n.name.toLowerCase().includes(inclusion))
    );
  };

  return (
    <div className="space-y-6">
      <ul className={`grid ${NUTRITION_DISPLAY_CONFIG.GRID_COLS_MOBILE} ${NUTRITION_DISPLAY_CONFIG.GRID_COLS_DESKTOP} gap-4 mt-[14px] mx-auto mb-[20px]`}>
        {PRIMARY_NUTRIENTS.map((primary) => {
          const nutrient = getPrimaryNutrient(primary.name);
          if (!nutrient) return null;
          
          return (
            <li key={primary.name} className="text-center">
              <div className={`${NUTRITION_DISPLAY_CONFIG.PRIMARY_FONT_SIZE} font-light`}>
                {nutrient.value} {primary.unit}
              </div>
              <div className={`${NUTRITION_DISPLAY_CONFIG.SECONDARY_FONT_SIZE} mt-1`}>
                {primary.name}
                {nutrient.recommended_daily_value && (
                  <span> ({nutrient.recommended_daily_value}% DV)</span>
                )}
              </div>
            </li>
          );
        })}
      </ul>

      <div className={`grid ${NUTRITION_DISPLAY_CONFIG.SECONDARY_GRID_COLS} gap-4`}>
        {getSecondaryNutrients().map((nutrient, index) => (
          <div key={index} className="flex justify-between items-center py-2 border-b-2 border-dotted border-gray-400">
            <span className={NUTRITION_DISPLAY_CONFIG.SECONDARY_FONT_SIZE}>{nutrient.name}:</span>
            <span className={NUTRITION_DISPLAY_CONFIG.SECONDARY_FONT_SIZE}>
              {nutrient.value} {nutrient.unit}
              {nutrient.recommended_daily_value && (
                <span className="ml-1">({nutrient.recommended_daily_value}% DV)</span>
              )}
            </span>
          </div>
        ))}
      </div>
      
      <div className="mt-6 pt-4 text-xs text-center">
        <p>
          <span className="text-blue-600">*</span>
          {DAILY_VALUE_CONFIG.DISCLAIMER_TEXT}
        </p>
      </div>
    </div>
  );
};

export default NutritionSummary;
