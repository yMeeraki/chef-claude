import { useState } from "react";

export default function Main() {
  
  const [ingredients, setIngredients] = useState(["Flour", "Sugar", "Eggs", "Milk", "Butter"]);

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
        <h2>{ingredients.length > 0 ? "Ingredients on hand:" : ""}</h2>
        <ul>
          {ingredients.map((ingredient) => (
            <li key={ingredient} className="list-item">
              <p>{ingredient}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
