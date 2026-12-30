import { useContext } from 'react';
import { Bell, Moon, Sun, Search, Menu } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme.js';
import { useAuth } from '../../hooks/useAuth.js';
import { NotificationContext } from '../../contexts/NotificationContext.jsx';
import { getUserBadges } from '../../utils/badges.js';
import Avatar from '../ui/Avatar.jsx';
import Badge from '../ui/Badge.jsx';

export default function Navbar({ onOpenSearch, onToggleSidebar }) {
  const { theme, toggleTheme } = useTheme();
  const { user } = useAuth();
  const { unreadCount, markAllRead } = useContext(NotificationContext);
  const badges = getUserBadges(user);

  return (
    <header
      className="glass-panel"
      style={{
        padding: '12px 18px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '12px',
        marginBottom: '20px'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <button
          onClick={onToggleSidebar}
          className="btn-ghost"
          style={{ padding: '8px' }}
          aria-label="Apri menu"
        >
          <Menu size={18} />
        </button>

        <button
          onClick={onOpenSearch}
          className="btn-ghost"
          style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}
        >
          <Search size={15} />
          <span>Cerca pagina... (Ctrl+K)</span>
        </button>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <button
          onClick={toggleTheme}
          className="btn-ghost"
          style={{ padding: '8px' }}
          aria-label="Cambia tema"
        >
          {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
        </button>

        <button
          onClick={markAllRead}
          className="btn-ghost"
          style={{ padding: '8px', position: 'relative' }}
          aria-label="Notifiche"
        >
          <Bell size={17} />
          {unreadCount > 0 && (
            <span
              style={{
                position: 'absolute',
                top: '-4px',
                right: '-4px',
                background: 'var(--accent-secondary)',
                color: '#fff',
                fontSize: '0.68rem',
                fontWeight: 700,
                borderRadius: '999px',
                padding: '1px 5px'
              }}
            >
              {unreadCount}
            </span>
          )}
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Avatar name={user?.name || 'NEXORA'} size={34} />
          <div style={{ lineHeight: 1.2 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{user?.name}</span>
              {badges.slice(0, 2).map((b) => (
                <Badge key={b.id} color={b.color}>
                  {b.label}
                </Badge>
              ))}
            </div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{user?.role}</div>
          </div>
        </div>
      </div>
    </header>
  );
}
