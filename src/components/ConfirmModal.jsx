import Modal from "./Modal";

export default function ConfirmModal({
  open,
  title,
  message,
  cancelLabel,
  confirmLabel,
  closeLabel,
  tone = "danger",
  onCancel,
  onConfirm,
}) {
  return (
    <Modal
      open={open}
      onClose={onCancel}
      title={title}
      closeLabel={closeLabel}
      closeOnOverlay={false}
      className="confirm-modal"
    >
      <p className="modal-message">{message}</p>
      <div className="modal-actions">
        <button className="button button-secondary" type="button" onClick={onCancel}>
          {cancelLabel}
        </button>
        <button
          className={`button ${tone === "danger" ? "button-danger" : "button-primary"}`}
          type="button"
          onClick={onConfirm}
        >
          {confirmLabel}
        </button>
      </div>
    </Modal>
  );
}
