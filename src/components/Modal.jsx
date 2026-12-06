export default function Modal({ isOpen, title, message, onConfirm, onCancel, confirmText = "Aceptar", cancelText = "Cancelar" }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2 className="modal__title">{title}</h2>
        <p className="modal__message">{message}</p>
        
        <div className="modal__actions">
          {onCancel && (
            <button className="button button--secondary" onClick={onCancel}>
              {cancelText}
            </button>
          )}
          <button className="button button--primary" onClick={onConfirm}>
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}