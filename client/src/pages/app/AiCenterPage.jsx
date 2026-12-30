import { useState, useEffect } from 'react';
import { Sparkles, Trash2 } from 'lucide-react';
import { aiApi } from '../../api/aiApi.js';
import { useToast } from '../../hooks/useToast.js';
import Card from '../../components/ui/Card.jsx';
import Button from '../../components/ui/Button.jsx';

export default function AiCenterPage() {
  const [history, setHistory] = useState([]);
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const { addToast } = useToast();

  const loadHistory = async () => {
    try {
      const res = await aiApi.getHistory();
      setHistory(res.history || []);
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  const handleAsk = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    setLoading(true);
    try {
      await aiApi.ask(prompt);
      setPrompt('');
      loadHistory();
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await aiApi.deleteHistory(id);
      setHistory((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  return (
    <div style={{ display: 'grid', gap: '20px', maxWidth: '840px' }}>
      <div>
        <h1 style={{ fontSize: '1.6rem', fontWeight: 800 }}>AI Center</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Genera idee, analisi e risposte salvando automaticamente la cronologia.
        </p>
      </div>

      <Card>
        <form onSubmit={handleAsk} style={{ display: 'grid', gap: '12px' }}>
          <textarea
            rows={3}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Chiedi qualcosa a NEXORA AI..."
            style={{
              width: '100%',
              padding: '12px',
              borderRadius: 'var(--radius-sm)',
              background: 'rgba(15, 10, 28, 0.72)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-primary)'
            }}
          />
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <Button type="submit" disabled={loading}>
              <Sparkles size={16} />
              <span>{loading ? 'Elaborazione...' : 'Genera risposta'}</span>
            </Button>
          </div>
        </form>
      </Card>

      <div style={{ display: 'grid', gap: '12px' }}>
        {history.map((item) => (
          <Card key={item.id}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <strong>{item.title}</strong>
              <button
                onClick={() => handleDelete(item.id)}
                className="btn-ghost"
                style={{ padding: '6px 10px' }}
                aria-label="Elimina conversazione"
              >
                <Trash2 size={14} />
              </button>
            </div>
            <p style={{ fontSize: '0.86rem', color: '#c084fc', marginBottom: '8px' }}>
              Prompt: {item.prompt}
            </p>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>{item.response}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
