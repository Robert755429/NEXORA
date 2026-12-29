import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer
      style={{
        marginTop: '48px',
        padding: '24px 28px',
        borderTop: '1px solid rgba(139, 92, 246, 0.2)',
        background: 'rgba(8, 6, 16, 0.65)',
        backdropFilter: 'blur(12px)',
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '16px',
        fontSize: '0.85rem',
        color: '#94a3b8'
      }}
    >
      <div>
        © 2026 <strong style={{ color: '#e9d5ff' }}>𝖤𝖕𝖈𝖑𝖎𝖘𝖊//ᵒʳᶦᵍᶦⁿᵃˡ</strong> · NEXORA SaaS Platform · Contatto: <strong style={{ color: '#c4b5fd' }}>639758278425</strong>
      </div>
      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
        <Link to="/terms" style={{ color: '#cbd5e1', textDecoration: 'none' }}>Termini di Servizio</Link>
        <Link to="/privacy" style={{ color: '#cbd5e1', textDecoration: 'none' }}>Privacy</Link>
        <Link to="/cookies" style={{ color: '#cbd5e1', textDecoration: 'none' }}>Cookie</Link>
        <Link to="/license" style={{ color: '#cbd5e1', textDecoration: 'none' }}>Licenza</Link>
        <Link to="/faq" style={{ color: '#cbd5e1', textDecoration: 'none' }}>FAQ</Link>
        <Link to="/contact" style={{ color: '#c4b5fd', textDecoration: 'none', fontWeight: 600 }}>Contattami</Link>
      </div>
    </footer>
  );
}
