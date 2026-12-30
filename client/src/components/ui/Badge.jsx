export default function Badge({ children, color = '#a855f7' }) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: '3px 10px',
        borderRadius: '999px',
        fontSize: '0.75rem',
        fontWeight: 600,
        background: `${color}22`,
        border: `1px solid ${color}55`,
        color: '#f5f3ff'
      }}
    >
      {children}
    </span>
  );
}
