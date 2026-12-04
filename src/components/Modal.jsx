export default function Modal({ open, title, children, onClose }) {
  if (!open) return null;
  return (
    <div className="call-overlay" role="dialog" aria-modal="true">
      <div className="rental-card">
        <div className="dashboard-heading"><h2>{title}</h2><button type="button" className="text-button" onClick={onClose}>Close</button></div>
        {children}
      </div>
    </div>
  );
}
