import Card from '../ui/Card.jsx';

export default function RevenueChart({ data = [] }) {
  const maxVal = Math.max(...data.map((d) => d.value), 1);

  return (
    <Card>
      <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '18px' }}>
        Crescita mensile NEXORA
      </h3>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${Math.max(data.length, 1)}, 1fr)`,
          gap: '12px',
          alignItems: 'end',
          height: '180px'
        }}
      >
        {data.map((point) => (
          <div key={point.month} style={{ display: 'grid', gap: '8px', justifyItems: 'center', height: '100%', alignContent: 'end' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{point.value}</span>
            <div
              style={{
                width: '100%',
                maxWidth: '42px',
                height: `${Math.max(12, (point.value / maxVal) * 125)}px`,
                borderRadius: '8px 8px 4px 4px',
                background: 'linear-gradient(180deg, #a855f7, #4f46e5)',
                transition: 'height 0.35s ease'
              }}
            />
            <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{point.month}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}
