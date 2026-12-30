import Card from '../ui/Card.jsx';

export default function ActivityFeed({ items = [] }) {
  return (
    <Card>
      <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '14px' }}>
        Attività recenti
      </h3>
      <div style={{ display: 'grid', gap: '12px' }}>
        {items.map((item) => (
          <div
            key={item.id}
            style={{
              padding: '10px 12px',
              borderRadius: 'var(--radius-sm)',
              background: 'rgba(139, 92, 246, 0.08)',
              border: '1px solid var(--border-subtle)',
              display: 'flex',
              justifyContent: 'space-between',
              gap: '10px'
            }}
          >
            <span style={{ fontSize: '0.88rem' }}>{item.title}</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
              {item.time}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
}
