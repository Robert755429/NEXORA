import { useState, useEffect } from 'react';
import { adminApi } from '../../api/adminApi.js';
import { useToast } from '../../hooks/useToast.js';
import Card from '../../components/ui/Card.jsx';
import Button from '../../components/ui/Button.jsx';
import Badge from '../../components/ui/Badge.jsx';

export default function AdminPage() {
  const [overview, setOverview] = useState(null);
  const { addToast } = useToast();

  const loadOverview = async () => {
    try {
      const res = await adminApi.getOverview();
      setOverview(res);
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  useEffect(() => {
    loadOverview();
  }, []);

  const handleToggleBan = async (userId) => {
    try {
      await adminApi.toggleBanUser(userId);
      addToast('Stato utente aggiornato', 'success');
      loadOverview();
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const handleDeletePost = async (postId) => {
    try {
      await adminApi.deletePost(postId);
      addToast('Post rimosso', 'success');
      loadOverview();
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  return (
    <div style={{ display: 'grid', gap: '20px' }}>
      <h1 style={{ fontSize: '1.6rem', fontWeight: 800 }}>Pannello Amministrazione</h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px' }}>
        <Card>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Utenti</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>{overview?.metrics?.totalUsers ?? 0}</div>
        </Card>
        <Card>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Post Social</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>{overview?.metrics?.totalPosts ?? 0}</div>
        </Card>
        <Card>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Prodotti</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>{overview?.metrics?.totalProducts ?? 0}</div>
        </Card>
        <Card>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Messaggi</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>{overview?.metrics?.totalMessages ?? 0}</div>
        </Card>
      </div>

      <Card style={{ display: 'grid', gap: '12px' }}>
        <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Gestione utenti</h3>
        {(overview?.users || []).map((u) => (
          <div
            key={u.id}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '10px 12px',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border-subtle)',
              gap: '10px',
              flexWrap: 'wrap'
            }}
          >
            <div>
              <strong>{u.name}</strong> · <span style={{ color: 'var(--text-muted)', fontSize: '0.84rem' }}>{u.email}</span>
              <div style={{ marginTop: '4px', display: 'flex', gap: '6px' }}>
                <Badge>{u.role}</Badge>
                {u.isBanned && <Badge color="#ef4444">Sospeso</Badge>}
              </div>
            </div>

            {!['owner', 'admin'].includes(u.role) && (
              <Button variant="ghost" onClick={() => handleToggleBan(u.id)}>
                {u.isBanned ? 'Riattiva' : 'Sospendi'}
              </Button>
            )}
          </div>
        ))}
      </Card>

      <Card style={{ display: 'grid', gap: '12px' }}>
        <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Moderazione post</h3>
        {(overview?.posts || []).map((p) => (
          <div
            key={p.id}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '10px 12px',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border-subtle)',
              gap: '10px'
            }}
          >
            <span style={{ fontSize: '0.88rem' }}>
              <strong>{p.authorName}:</strong> {p.content}
            </span>
            <Button variant="ghost" onClick={() => handleDeletePost(p.id)}>
              Elimina
            </Button>
          </div>
        ))}
      </Card>
    </div>
  );
}
