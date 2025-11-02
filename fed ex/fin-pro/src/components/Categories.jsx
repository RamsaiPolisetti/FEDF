export default function Categories() {
  const cats = [
    "Textbooks",
    "Research Papers",
    "Study Guides",
    "Lecture Notes",
  ];
  return (
    <section id="categories" className="categories">
      <h2>Categories</h2>
      <div className="grid">
        {cats.map((cat) => (
          <div className="category-card" key={cat}>
            <h3>{cat}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
