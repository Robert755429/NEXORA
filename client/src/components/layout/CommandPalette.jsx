import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import Modal from '../ui/Modal.jsx';
import { ROUTES } from '../../config/routes.js';

const COMMANDS = [
  { label: 'Dashboard', path: ROUTES.DASHBOARD },
  { label: 'Social Feed', path: ROUTES.SOCIAL },
  { label: 'Chat', path: ROUTES.CHAT },
  { label: 'AI Center', path: ROUTES.AI_CENTER },
  { label: 'Marketplace', path: ROUTES.MARKETPLACE },
  { label: 'Profilo', path: ROUTES.PROFILE },
  { label: 'Admin Panel', path: ROUTES.ADMIN },
  { label: 'Impostazioni', path: ROUTES.SETTINGS },
  { label: 'Termini di Servizio', path: ROUTES.TERMS },
  { label: 'Privacy Policy', path: ROUTES.PRIVACY },
  { label: 'Cookie Policy', path: ROUTES.COOKIES },
  { label: 'Licenza MIT', path: ROUTES.LICENSE },
  { label: 'FAQ', path: ROUTES.FAQ },
  { label: 'Contattami', path: ROUTES.CONTACT }
];

export default function CommandPalette({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const filtered = COMMANDS.filter((c) => c.label.toLowerCase().includes(query.toLowerCase()));

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Navigazione rapida">
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
        <Search size={16} color="var(--text-muted)" />
        <input
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cerca una pagina..."
          style={{
            width: '100%',
            padding: '10px 12px',
            borderRadius: 'var(--radius-sm)',
            background: 'rgba(15, 10, 28, 0.8)',
            border: '1px solid var(--border-subtle)',
            color: 'var(--text-primary)'
          }}
        />
      </div>

      <div style={{ display: 'grid', gap: '6px', maxHeight: '280px', overflowY: 'auto' }}>
        {filtered.map((cmd) => (
          <button
            key={cmd.path}
            className="btn-ghost"
            style={{ justifyContent: 'flex-start' }}
            onClick={() => {
              navigate(cmd.path);
              setQuery('');
              onClose();
            }}
          >
            {cmd.label}
          </button>
        ))}
        {filtered.length === 0 && (
          <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', padding: '10px' }}>
            Nessun risultato trovato.
          </p>
        )}
      </div>
    </Modal>
  );
}
