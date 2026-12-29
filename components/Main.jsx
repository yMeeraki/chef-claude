import { useState } from "react";

export default function Main() {
  const [ingredients, setIngredients] = useState([]);

  function addIngredient(formData) {
    const newIngredient = formData.get("ingredient");
    setIngredients((prevIngredients) => [...prevIngredients, newIngredient]);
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
      <section>
        {ingredients.length > 0 && (
          <>
            <h2>Ingredients on hand:</h2>
            <ul>
              {ingredients.map((ingredient, index) => (
                <li key={`${ingredient}-${index}`} className="list-item">
                  <p>{ingredient}</p>
                </li>
              ))}
            </ul>
          </>
        )}
        {ingredients.length > 3 && (
          <>
            <div className="generate_recipe_section">
              <div className="leading_content">
                <h3>Ready for a recipe?</h3>
                <p>Generate a recipe from your list of ingredients.</p>
              </div>
              <button className="get_recipe-btn">Get a recipe</button>
            </div>
          </>
        )}
      </section>
    </main>
  );
}
