import { Trash2, AlertCircle } from 'lucide-react';

function DeleteModal({
  product,
  deleting,
  error,
  onCancel,
  onConfirm,
}) {
  if (!product) return null;

  return (
    <div
      className="modal-overlay"
      onClick={() => {
        if (!deleting) onCancel();
      }}
    >
      <div
        className="delete-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-title"
        onClick={event => event.stopPropagation()}
      >
        <div className="delete-modal-icon">
          <Trash2 size={28} />
        </div>

        <h2 id="delete-title">
          Remove this piece?
        </h2>

        <p className="modal-description">
          Are you sure you want to remove this
          product from your catalogue?
        </p>

        <div className="modal-product">
          <img
            src={product.image}
            alt={product.title}
          />

          <div>
            <h3>{product.title}</h3>

            <span>
              ${product.price.toFixed(2)}
            </span>
          </div>
        </div>

        {error && (
          <div className="modal-error" role="alert">
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        <div className="modal-actions">

          <button
            className="cancel-button"
            onClick={onCancel}
            disabled={deleting}
          >
            Cancel
          </button>

          <button
            className="confirm-delete-button"
            onClick={onConfirm}
            disabled={deleting}
          >
            {deleting ? (
              <>
                <span className="small-spinner" />
                Removing...
              </>
            ) : (
              'Remove'
            )}
          </button>

        </div>
      </div>
    </div>
  );
}

export default DeleteModal;