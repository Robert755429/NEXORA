import { useToast } from '../../hooks/useToast.js';

export default function ToastContainer() {
  const { toasts } = useToast();

  if (!toasts.length) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: '20px',
        right: '20px',
        zIndex: 11000,
        display: 'grid',
        gap: '10px',
        maxWidth: '340px'
      }}
    >
      {toasts.map((toast) => {
        const borderColor =
          toast.type === 'error'
            ? 'rgba(239, 68, 68, 0.6)'
            : toast.type === 'success'
            ? 'rgba(16, 185, 129, 0.6)'
            : 'rgba(139, 92, 246, 0.6)';

        return (
          <div
            key={toast.id}
            className="glass-panel"
            style={{
              padding: '12px 16px',
              fontSize: '0.88rem',
              borderColor
            }}
          >
            {toast.message}
          </div>
        );
      })}
    </div>
  );
}
