export default function Avatar({ name = 'N', size = 36 }) {
  const initials = String(name)
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #7c3aed, #a855f7)',
        color: '#fff',
        fontWeight: 700,
        fontSize: `${Math.max(12, size * 0.38)}px`,
        display: 'grid',
        placeItems: 'center',
        flexShrink: 0
      }}
    >
      {initials || 'N'}
    </div>
  );
}
