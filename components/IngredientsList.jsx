export default function IngredientsList({ ingredients, seeRecipe }) {
  return (
    <section>
      <h2>Ingredients on hand:</h2>
      <ul>
        {ingredients.map((ingredient, index) => (
          <li key={`${ingredient}-${index}`} className="list-item">
            <p>{ingredient}</p>
          </li>
        ))}
      </ul>

      {ingredients.length > 3 && ==(
        <div className="generate_recipe_section">
          <div className="leading_content">
            <h3>Ready for a recipe?</h3>
            <p>Generate a recipe from your list of ingredients.</p>
          </div>
          <button className="get_recipe-btn" onClick={seeRecipe}>
            Get a recipe
          </button>
        </div>
      )}
    </section>
  );
}
