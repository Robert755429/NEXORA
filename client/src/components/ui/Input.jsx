export default function Input({ label, error, style = {}, ...props }) {
  return (
    <label style={{ display: 'grid', gap: '6px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
      {label && <span>{label}</span>}
      <input
        {...props}
        style={{
          width: '100%',
          padding: '11px 14px',
          borderRadius: 'var(--radius-sm)',
          background: 'rgba(15, 10, 28, 0.72)',
          border: `1px solid ${error ? 'var(--danger)' : 'var(--border-subtle)'}`,
          color: 'var(--text-primary)',
          outline: 'none',
          ...style
        }}
      />
      {error && <span style={{ color: 'var(--danger)', fontSize: '0.8rem' }}>{error}</span>}
    </label>
  );
}
