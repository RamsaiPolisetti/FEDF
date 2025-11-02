export default function Modal({ resource, onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h3>{resource.title}</h3>
        <p>{resource.description}</p>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}
