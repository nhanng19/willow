interface AllergenInfoProps {
  additionalIngredientStatement?: string;
  ingredients?: string;
}

const AllergenInfo = ({ additionalIngredientStatement, ingredients }: AllergenInfoProps) => {
  const parseIngredients = () => {
    if (!ingredients) return [];
    try {
      const parsed = JSON.parse(ingredients);
      return Array.isArray(parsed) ? parsed : [ingredients];
    } catch {
      return [ingredients];
    }
  };

  const ingredientsList = parseIngredients();

  return (
    <div className="space-y-6">
      {ingredientsList.length > 0 && (
        <div>
          <div className="text-sm text-gray-700 leading-relaxed">
            {ingredientsList.length === 1 ? (
              <p>{ingredientsList[0]}</p>
            ) : (
              <ul className="list-disc list-inside space-y-1">
                {ingredientsList.map((ingredient: string, index: number) => (
                  <li key={index}>{ingredient}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      {additionalIngredientStatement && (
        <div>
          <p className="text-sm text-gray-700 leading-relaxed">
            {additionalIngredientStatement}
          </p>
        </div>
      )}

    </div>
  );
};

export default AllergenInfo;
