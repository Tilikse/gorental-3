export default function Notification({ title, message, type = 'info', onClose }) {
  return (
    <div className={`alert ${type === 'error' ? 'error' : ''}`} role="status">
      <strong>{title}</strong>
      {message && <p>{message}</p>}
      {onClose && <button type="button" className="text-button" onClick={onClose}>Dismiss</button>}
    </div>
  );
}
