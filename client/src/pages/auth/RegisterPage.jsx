import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth.js';
import { useToast } from '../../hooks/useToast.js';
import { ROUTES } from '../../config/routes.js';
import Input from '../../components/ui/Input.jsx';
import Button from '../../components/ui/Button.jsx';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { register } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await register({ name, email, password });
      addToast('Account creato con successo', 'success');
      navigate(ROUTES.DASHBOARD);
    } catch (err) {
      addToast(err.message || 'Errore durante la registrazione', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <h1 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '6px' }}>Registrati</h1>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginBottom: '20px' }}>
        Crea il tuo profilo su NEXORA
      </p>

      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '14px' }}>
        <Input
          label="Nome visualizzato"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <Input
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Input
          label="Password (min. 6 caratteri)"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <Button type="submit" disabled={submitting} style={{ width: '100%', marginTop: '4px' }}>
          {submitting ? 'Registrazione...' : 'Registrati'}
        </Button>
      </form>

      <p style={{ marginTop: '16px', fontSize: '0.84rem', color: 'var(--text-secondary)', textAlign: 'center' }}>
        Hai già un account?{' '}
        <Link to={ROUTES.LOGIN} style={{ color: '#c084fc', fontWeight: 600 }}>
          Accedi
        </Link>
      </p>
    </div>
  );
}
