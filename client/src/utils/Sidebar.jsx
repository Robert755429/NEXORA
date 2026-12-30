import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  MessageSquare,
  Sparkles,
  ShoppingBag,
  User,
  ShieldCheck,
  Settings,
  LogOut
} from 'lucide-react';
import NexoraLogo from '../ui/NexoraLogo.jsx';
import { useAuth } from '../../hooks/useAuth.js';
import { ROUTES } from '../../config/routes.js';

const NAV_ITEMS = [
  { to: ROUTES.DASHBOARD, label: 'Dashboard', icon: LayoutDashboard },
  { to: ROUTES.SOCIAL, label: 'Social', icon: Users },
  { to: ROUTES.CHAT, label: 'Chat', icon: MessageSquare },
  { to: ROUTES.AI_CENTER, label: 'AI Center', icon: Sparkles },
  { to: ROUTES.MARKETPLACE, label: 'Marketplace', icon: ShoppingBag },
  { to: ROUTES.PROFILE, label: 'Profilo', icon: User },
  { to: ROUTES.ADMIN, label: 'Admin', icon: ShieldCheck, privilegedOnly: true },
  { to: ROUTES.SETTINGS, label: 'Impostazioni', icon: Settings }
];

export default function Sidebar({ isOpen, onClose }) {
  const { user, logout } = useAuth();
  const isPrivileged = ['owner', 'admin', 'moderator'].includes(user?.role);

  return (
    <aside
      className="glass-panel"
      style={{
        width: '250px',
        minHeight: 'calc(100vh - 24px)',
        padding: '20px 14px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'sticky',
        top: '12px',
        flexShrink: 0,
        ...(isOpen ? {} : {})
      }}
    >
      <div>
        <div style={{ padding: '4px 10px 22px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <NexoraLogo size={36} showWordmark />
        </div>

        <nav style={{ display: 'grid', gap: '6px' }}>
          {NAV_ITEMS.filter((item) => !item.privilegedOnly || isPrivileged).map(
            ({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                onClick={onClose}
                style={({ isActive }) => ({
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '10px 14px',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.92rem',
                  fontWeight: isActive ? 700 : 500,
                  color: isActive ? '#ffffff' : 'var(--text-secondary)',
                  background: isActive
                    ? 'linear-gradient(135deg, rgba(124,58,237,0.45), rgba(168,85,247,0.28))'
                    : 'transparent',
                  border: isActive ? '1px solid rgba(168,85,247,0.45)' : '1px solid transparent',
                  transition: 'all 0.16s ease'
                })}
              >
                <Icon size={18} />
                <span>{label}</span>
              </NavLink>
            )
          )}
        </nav>
      </div>

      <button
        onClick={logout}
        className="btn-ghost"
        style={{ width: '100%', justifyContent: 'flex-start', marginTop: '20px' }}
      >
        <LogOut size={16} />
        <span>Esci</span>
      </button>
    </aside>
  );
}
