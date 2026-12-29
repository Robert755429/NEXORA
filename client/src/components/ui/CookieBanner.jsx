import { useState, useEffect } from 'react';
import { Cookie, X } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('nexora_cookie_consent');
    if (!consent) setVisible(true);
  }, []);

  const handleChoice = (choice) => {
    localStorage.setItem('nexora_cookie_consent', choice);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '20px',
        left: '20px',
        right: '20px',
        maxWidth: '520px',
        zIndex: 9999,
        padding: '18px 20px',
        borderRadius: '16px',
        background: 'rgba(15, 10, 28, 0.92)',
        backdropFilter: 'blur(16px)',
        border: '1px solid rgba(139, 92, 246, 0.35)',
        boxShadow: '0 20px 50px rgba(0,0,0,0.6)',
        color: '#f5f3ff'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700 }}>
          <Cookie size={18} color="#a78bfa" />
          <span>Utilizzo dei Cookie</span>
        </div>
        <button
          onClick={() => handleChoice('essential')}
          style={{ background: 'transparent', border: 'none', color: '#a1a1aa', cursor: 'pointer' }}
          aria-label="Chiudi banner cookie"
        >
          <X size={18} />
        </button>
      </div>
      <p style={{ fontSize: '0.88rem', color: '#cbd5e1', lineHeight: 1.5, marginBottom: '14px' }}>
        NEXORA usa cookie tecnici necessari per autenticazione, tema e sessione. Leggi la nostra{' '}
        <Link to="/cookies" style={{ color: '#a78bfa', textDecoration: 'underline' }}>
          Cookie Policy
        </Link>{' '}
        e la{' '}
        <Link to="/privacy" style={{ color: '#a78bfa', textDecoration: 'underline' }}>
          Privacy Policy
        </Link>.
      </p>
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <button
          onClick={() => handleChoice('accepted')}
          style={{
            background: 'linear-gradient(135deg, #7c3aed, #a855f7)',
            color: '#fff',
            border: 'none',
            borderRadius: '10px',
            padding: '8px 16px',
            fontWeight: 600,
            cursor: 'pointer'
          }}
        >
          Accetta tutti
        </button>
        <button
          onClick={() => handleChoice('essential')}
          style={{
            background: 'rgba(255,255,255,0.06)',
            color: '#e2e8f0',
            border: '1px solid rgba(255,255,255,0.14)',
            borderRadius: '10px',
            padding: '8px 16px',
            fontWeight: 600,
            cursor: 'pointer'
          }}
        >
          Solo essenziali
        </button>
      </div>
    </div>
  );
}
