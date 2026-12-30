export default function Skeleton({ lines = 3 }) {
  return (
    <div style={{ display: 'grid', gap: '10px' }}>
      {Array.from({ length: lines }).map((_, idx) => (
        <div
          key={idx}
          className="skeleton-line"
          style={{ width: idx === lines - 1 ? '65%' : '100%' }}
        />
      ))}
    </div>
  );
}
