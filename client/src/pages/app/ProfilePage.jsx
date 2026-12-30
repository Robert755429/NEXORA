import { useAuth } from '../../hooks/useAuth.js';
import { getUserBadges } from '../../utils/badges.js';
import Card from '../../components/ui/Card.jsx';
import Avatar from '../../components/ui/Avatar.jsx';
import Badge from '../../components/ui/Badge.jsx';

export default function ProfilePage() {
  const { user } = useAuth();
  const badges = getUserBadges(user);

  return (
    <div style={{ maxWidth: '700px', display: 'grid', gap: '18px' }}>
      <h1 style={{ fontSize: '1.6rem', fontWeight: 800 }}>Profilo</h1>

      <Card style={{ display: 'grid', gap: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
          <Avatar name={user?.name} size={56} />
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>{user?.name}</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              @{user?.username} · Ruolo: <strong>{user?.role}</strong>
            </p>
          </div>
        </div>

        <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
          {user?.bio || 'Nessuna bio impostata.'}
        </p>

        {badges.length > 0 && (
          <div style={{ display: 'grid', gap: '8px' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>
              BADGE ACCOUNT
            </span>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {badges.map((b) => (
                <Badge key={b.id} color={b.color}>
                  {b.label}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
