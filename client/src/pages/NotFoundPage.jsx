import { Link } from 'react-router-dom';
import { ROUTES } from '../config/routes.js';
import Card from '../components/ui/Card.jsx';

export default function NotFoundPage() {
  return (
    <div style={{ minHeight: '70vh', display: 'grid', placeItems: 'center', padding: '20px' }}>
      <Card style={{ maxWidth: '420px', textAlign: 'center', display: 'grid', gap: '14px' }}>
        <h1 style={{ fontSize: '2.2rem', fontWeight: 800 }} className="gradient-text">404</h1>
        <p style={{ color: 'var(--text-secondary)' }}>La pagina richiesta non esiste su NEXORA.</p>
        <Link to={ROUTES.DASHBOARD} className="btn-primary">
          Torna alla Dashboard
        </Link>
      </Card>
    </div>
  );
}
