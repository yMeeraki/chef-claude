import { useState } from "react";
import ClaudeRecipe from "./ClaudeRecipe";

export default function Main() {
  const [ingredients, setIngredients] = useState([
    "all the main spices",
    "pasta",
    "ground beef",
    "tomato paste",
  ]);
  const [recipeShown, setRecipeShown] = useState(false);

  function addIngredient(formData) {
    const newIngredient = formData.get("ingredient");
    setIngredients((prevIngredients) => [...prevIngredients, newIngredient]);
  }

  function showRecipe() {
    setRecipeShown((prevRecipeShown) => !prevRecipeShown);
  }

  return (
    <main>
      <form action={addIngredient}>
        <input
          type="text"
          placeholder="e.g. oregano"
          aria-label="add ingredient"
          name="ingredient"
        />
        <button>Add ingredient</button>
      </form>

      {ingredients.length > 0 && (
        <section>
          <h2>Ingredients on hand:</h2>
          <ul>
            {ingredients.map((ingredient, index) => (
              <li key={`${ingredient}-${index}`} className="list-item">
                <p>{ingredient}</p>
              </li>
            ))}
          </ul>

          {ingredients.length > 3 && (
            <div className="generate_recipe_section">
              <div className="leading_content">
                <h3>Ready for a recipe?</h3>
                <p>Generate a recipe from your list of ingredients.</p>
              </div>
              <button className="get_recipe-btn" onClick={showRecipe}>
                Get a recipe
              </button>
            </div>
          )}
        </section>
      )}

      {recipeShown === true && <ClaudeRecipe />}
    </main>
  );
}
