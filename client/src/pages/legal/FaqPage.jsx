import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  {
    q: 'NEXORA funziona anche senza configurare Supabase o API AI?',
    a: 'Sì. Se le variabili ambiente esterne non sono presenti, si attiva automaticamente la modalità Demo funzionante su tutte le pagine.'
  },
  {
    q: 'Come posso effettuare il deploy su Render Free?',
    a: 'Collega la repository GitHub a Render usando il file render.yaml incluso. Render eseguirà npm run build e poi npm start automaticamente.'
  },
  {
    q: 'Come posso contattare il creatore di NEXORA?',
    a: 'Puoi contattare 𝖤𝖕𝖈𝖑𝖎𝖘𝖊//ᵒʳᶦᵍᶦⁿᵃˡ direttamente tramite la pagina Contattami oppure al recapito 639758278425.'
  },
  {
    q: 'Quale licenza protegge il progetto?',
    a: 'Il progetto è rilasciato sotto licenza MIT intestata a 𝖤𝖕𝖈𝖑𝖎𝖘𝖊//ᵒʳᶦᵍᶦⁿᵃˡ.'
  }
];

export default function FaqPage() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div style={{ maxWidth: '860px', margin: '0 auto', padding: '24px', color: '#e2e8f0' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '20px', color: '#fff' }}>
        Domande Frequenti (FAQ)
      </h1>
      <div style={{ display: 'grid', gap: '12px' }}>
        {FAQS.map((item, idx) => (
          <div
            key={item.q}
            style={{
              borderRadius: '14px',
              background: 'rgba(20, 14, 36, 0.75)',
              border: '1px solid rgba(139, 92, 246, 0.25)',
              overflow: 'hidden'
            }}
          >
            <button
              onClick={() => setOpenIndex(openIndex === idx ? -1 : idx)}
              style={{
                width: '100%',
                padding: '16px 20px',
                background: 'transparent',
                border: 'none',
                color: '#fff',
                fontWeight: 600,
                fontSize: '1rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                cursor: 'pointer',
                textAlign: 'left'
              }}
            >
              <span>{item.q}</span>
              <ChevronDown
                size={18}
                style={{
                  transform: openIndex === idx ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.2s ease'
                }}
              />
            </button>
            {openIndex === idx && (
              <div style={{ padding: '0 20px 16px', color: '#cbd5e1', lineHeight: 1.6 }}>
                {item.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
