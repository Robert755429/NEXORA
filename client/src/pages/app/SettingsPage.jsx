import { useState, useEffect } from 'react';
import { settingsApi } from '../../api/settingsApi.js';
import { useAuth } from '../../hooks/useAuth.js';
import { useTheme } from '../../hooks/useTheme.js';
import { useToast } from '../../hooks/useToast.js';
import Card from '../../components/ui/Card.jsx';
import Input from '../../components/ui/Input.jsx';
import Button from '../../components/ui/Button.jsx';

export default function SettingsPage() {
  const { user, setUser } = useAuth();
  const { theme, setTheme } = useTheme();
  const { addToast } = useToast();

  const [name, setName] = useState(user?.name || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [language, setLanguage] = useState(user?.language || 'it');
  const [notificationsEnabled, setNotificationsEnabled] = useState(Boolean(user?.notificationsEnabled));

  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setBio(user.bio || '');
      setLanguage(user.language || 'it');
      setNotificationsEnabled(Boolean(user.notificationsEnabled));
    }
  }, [user]);

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const res = await settingsApi.update({
        name,
        bio,
        theme,
        language,
        notificationsEnabled
      });
      if (res.user) setUser(res.user);
      addToast('Impostazioni salvate', 'success');
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  return (
    <div style={{ maxWidth: '640px', display: 'grid', gap: '18px' }}>
      <h1 style={{ fontSize: '1.6rem', fontWeight: 800 }}>Impostazioni</h1>

      <Card>
        <form onSubmit={handleSave} style={{ display: 'grid', gap: '14px' }}>
          <Input label="Nome" value={name} onChange={(e) => setName(e.target.value)} />
          <Input label="Bio" value={bio} onChange={(e) => setBio(e.target.value)} />

          <label style={{ display: 'grid', gap: '6px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            <span>Tema interfaccia</span>
            <select
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              style={{
                padding: '10px 12px',
                borderRadius: 'var(--radius-sm)',
                background: 'rgba(15, 10, 28, 0.85)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-primary)'
              }}
            >
              <option value="dark">Dark (Nero & Viola)</option>
              <option value="light">Light</option>
            </select>
          </label>

          <label style={{ display: 'grid', gap: '6px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            <span>Lingua</span>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              style={{
                padding: '10px 12px',
                borderRadius: 'var(--radius-sm)',
                background: 'rgba(15, 10, 28, 0.85)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-primary)'
              }}
            >
              <option value="it">Italiano</option>
              <option value="en">English</option>
            </select>
          </label>

          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem' }}>
            <input
              type="checkbox"
              checked={notificationsEnabled}
              onChange={(e) => setNotificationsEnabled(e.target.checked)}
            />
            <span>Abilita notifiche in-app</span>
          </label>

          <Button type="submit">Salva impostazioni</Button>
        </form>
      </Card>
    </div>
  );
}
