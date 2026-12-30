import { useState } from 'react';
import { Phone, User, Send, CheckCircle2 } from 'lucide-react';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setSent(true);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div style={{ maxWidth: '860px', margin: '0 auto', padding: '24px', color: '#e2e8f0' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '12px', color: '#fff' }}>
        Contattami
      </h1>
      <p style={{ color: '#94a3b8', marginBottom: '24px' }}>
        Hai domande, segnalazioni o proposte di collaborazione? Scrivimi direttamente qui.
      </p>

      <div
        style={{
          display: 'grid',
          gap: '12px',
          marginBottom: '24px',
          padding: '18px 20px',
          borderRadius: '14px',
          background: 'rgba(124, 58, 237, 0.12)',
          border: '1px solid rgba(139, 92, 246, 0.35)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <User size={18} color="#c4b5fd" />
          <span><strong>Creatore:</strong> 𝖤𝖕𝖈𝖑𝖎𝖘𝖊//ᵒʳᶦᵍᶦⁿᵃˡ</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Phone size={18} color="#c4b5fd" />
          <span><strong>Recapito / Contatto:</strong> 639758278425</span>
        </div>
      </div>

      {sent ? (
        <div
          style={{
            padding: '20px',
            borderRadius: '14px',
            background: 'rgba(16, 185, 129, 0.15)',
            border: '1px solid rgba(16, 185, 129, 0.4)',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            color: '#6ee7b7'
          }}
        >
          <CheckCircle2 size={20} />
          <span>Messaggio inviato correttamente! 𝖤𝖕𝖈𝖑𝖎𝖘𝖊//ᵒʳᶦᵍᶦⁿᵃˡ ti risponderà al più presto.</span>
        </div>
      ) : (
        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '14px' }}>
          <input
            type="text"
            placeholder="Il tuo nome"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
            style={{
              padding: '12px 16px',
              borderRadius: '10px',
              background: 'rgba(15, 10, 28, 0.8)',
              border: '1px solid rgba(139, 92, 246, 0.3)',
              color: '#fff'
            }}
          />
          <input
            type="email"
            placeholder="La tua email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
            style={{
              padding: '12px 16px',
              borderRadius: '10px',
              background: 'rgba(15, 10, 28, 0.8)',
              border: '1px solid rgba(139, 92, 246, 0.3)',
              color: '#fff'
            }}
          />
          <textarea
            rows={5}
            placeholder="Scrivi il tuo messaggio..."
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            required
            style={{
              padding: '12px 16px',
              borderRadius: '10px',
              background: 'rgba(15, 10, 28, 0.8)',
              border: '1px solid rgba(139, 92, 246, 0.3)',
              color: '#fff',
              resize: 'vertical'
            }}
          />
          <button
            type="submit"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              padding: '12px 20px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #7c3aed, #a855f7)',
              border: 'none',
              color: '#fff',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            <Send size={16} />
            <span>Invia messaggio</span>
          </button>
        </form>
      )}
    </div>
  );
}
