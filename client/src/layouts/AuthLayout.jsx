import { Outlet } from 'react-router-dom';
import NexoraLogo from '../components/ui/NexoraLogo.jsx';
import CookieBanner from '../components/ui/CookieBanner.jsx';

export default function AuthLayout() {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        padding: '24px',
        background:
          'radial-gradient(circle at 20% 20%, rgba(124, 58, 237, 0.22), transparent 45%), radial-gradient(circle at 80% 80%, rgba(79, 70, 229, 0.18), transparent 45%), var(--bg-primary)'
      }}
    >
      <div className="glass-panel" style={{ width: '100%', maxWidth: '440px', padding: '28px' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
          <NexoraLogo size={46} showWordmark />
        </div>
        <Outlet />
      </div>
      <CookieBanner />
    </div>
  );
}
