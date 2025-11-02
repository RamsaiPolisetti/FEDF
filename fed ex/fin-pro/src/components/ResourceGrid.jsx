export default function ResourceGrid({ resources, onSelect }) {
  return (
    <section id="resources" className="resources">
      <h2>Featured Resources</h2>
      <div className="grid">
        {resources.map((r) => (
          <div className="resource-card" key={r.id}>
            <div className="resource-image" style={{ backgroundImage: `url(${r.image})` }}></div>
            <div className="resource-content">
              <h3>{r.title}</h3>
              <p>{r.description}</p>
              <button onClick={() => onSelect(r)}>View Details</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
