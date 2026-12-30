import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth.js';
import { useToast } from '../../hooks/useToast.js';
import { ROUTES } from '../../config/routes.js';
import Input from '../../components/ui/Input.jsx';
import Button from '../../components/ui/Button.jsx';

export default function LoginPage() {
  const [email, setEmail] = useState('admin@nexora.app');
  const [password, setPassword] = useState('Nexora123!');
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await login({ email, password });
      addToast('Accesso eseguito su NEXORA', 'success');
      navigate(ROUTES.DASHBOARD);
    } catch (err) {
      addToast(err.message || 'Errore di accesso', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <h1 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '6px' }}>Accedi a NEXORA</h1>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginBottom: '20px' }}>
        Demo Owner: <strong>admin@nexora.app</strong> / <strong>Nexora123!</strong>
      </p>

      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '14px' }}>
        <Input
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Input
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <Button type="submit" disabled={submitting} style={{ width: '100%', marginTop: '4px' }}>
          {submitting ? 'Accesso in corso...' : 'Accedi'}
        </Button>
      </form>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '16px', fontSize: '0.84rem' }}>
        <Link to={ROUTES.FORGOT_PASSWORD} style={{ color: 'var(--text-secondary)' }}>
          Password dimenticata?
        </Link>
        <Link to={ROUTES.REGISTER} style={{ color: '#c084fc', fontWeight: 600 }}>
          Crea account
        </Link>
      </div>
    </div>
  );
}
