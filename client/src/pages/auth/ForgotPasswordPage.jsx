import { useState } from 'react';
import { Link } from 'react-router-dom';
import { authApi } from '../../api/authApi.js';
import { useToast } from '../../hooks/useToast.js';
import { ROUTES } from '../../config/routes.js';
import Input from '../../components/ui/Input.jsx';
import Button from '../../components/ui/Button.jsx';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const { addToast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await authApi.forgotPassword(email);
      setSent(true);
      addToast(res?.email ? 'Richiesta inviata' : 'Controlla la posta', 'success');
    } catch (err) {
      addToast(err.message || 'Errore richiesta', 'error');
    }
  };

  return (
    <div>
      <h1 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '6px' }}>Recupera password</h1>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginBottom: '20px' }}>
        Inserisci la tua email per ricevere istruzioni di recupero.
      </p>

      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '14px' }}>
        <Input
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Button type="submit" style={{ width: '100%' }}>
          Invia link di recupero
        </Button>
      </form>

      {sent && (
        <p style={{ marginTop: '12px', fontSize: '0.84rem', color: 'var(--success)' }}>
          Richiesta elaborata in modalità demo.
        </p>
      )}

      <div style={{ marginTop: '16px', textAlign: 'center', fontSize: '0.84rem' }}>
        <Link to={ROUTES.LOGIN} style={{ color: '#c084fc', fontWeight: 600 }}>
          Torna al login
        </Link>
      </div>
    </div>
  );
}
