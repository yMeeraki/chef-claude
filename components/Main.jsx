export default function Main() {
  const ingredients = ["Chicken", "Oregano", "Tomatoes"];

  return (
    <main>
      <form>
        <input
          type="text"
          placeholder="e.g. oregano"
          aria-label="add ingredient"
        />
        <button>Add ingredient</button>
      </form>
      <section>
        <ul>
          {ingredients.map((ingredient) => (
            <li key={ingredient}>{ingredient}</li>
          ))}
        </ul>
      </section>
    </main>
  );
}
