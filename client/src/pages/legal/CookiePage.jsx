export default function CookiePolicyPage() {
  return (
    <div style={{ maxWidth: '860px', margin: '0 auto', padding: '24px', color: '#e2e8f0', lineHeight: 1.7 }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '8px', color: '#fff' }}>
        Cookie Policy
      </h1>
      <p style={{ color: '#94a3b8', marginBottom: '24px' }}>
        Come NEXORA utilizza cookie e archiviazione locale (localStorage).
      </p>
      <ul style={{ paddingLeft: '20px', display: 'grid', gap: '12px' }}>
        <li><strong>Cookie Tecnici / Essenziali:</strong> necessari per mantenere la sessione di accesso e la sicurezza delle richieste.</li>
        <li><strong>Preferenze:</strong> salvano il tema (Scuro/Chiaro), la lingua e lo stato del banner cookie.</li>
        <li><strong>Nessun tracciamento invasivo:</strong> non utilizziamo cookie pubblicitari di terze parti.</li>
      </ul>
    </div>
  );
}
