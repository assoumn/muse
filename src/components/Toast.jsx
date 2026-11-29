import { useEffect } from 'react';
import { CheckCircle2, X } from 'lucide-react';

function Toast({ message, onClose }) {
  useEffect(() => {
    if (!message) return;

    const timer = setTimeout(onClose, 4000);

    return () => clearTimeout(timer);
  }, [message, onClose]);

  if (!message) return null;

  return (
    <div className="toast" role="status">

      <div className="toast-icon">
        <CheckCircle2 size={24} />
      </div>

      <div className="toast-content">
        <strong>Successfully removed</strong>
        <p>{message}</p>
      </div>

      <button
        className="toast-close"
        onClick={onClose}
        aria-label="Close notification"
      >
        <X size={18} />
      </button>

    </div>
  );
}

export default Toast;