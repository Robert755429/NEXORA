export default function PrivacyPage() {
  return (
    <div style={{ maxWidth: '860px', margin: '0 auto', padding: '24px', color: '#e2e8f0', lineHeight: 1.7 }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '8px', color: '#fff' }}>
        Privacy Policy
      </h1>
      <p style={{ color: '#94a3b8', marginBottom: '24px' }}>
        Titolare del trattamento: <strong>𝖤𝖕𝖈𝖑𝖎𝖘𝖊//ᵒʳᶦᵍᶦⁿᵃˡ</strong> · Contatto: <strong>639758278425</strong>
      </p>

      <section style={{ marginBottom: '20px' }}>
        <h2 style={{ color: '#c4b5fd', marginBottom: '8px' }}>1. Dati Raccolti</h2>
        <p>Raccogliamo esclusivamente i dati necessari al funzionamento della piattaforma: nome, username, email, password (cifrata con hash bcrypt), preferenze tema/lingua e contenuti creati volontariamente dall'utente.</p>
      </section>

      <section style={{ marginBottom: '20px' }}>
        <h2 style={{ color: '#c4b5fd', marginBottom: '8px' }}>2. Conservazione e Sicurezza</h2>
        <p>Quando collegato a Supabase, i dati sono protetti tramite autenticazione sicura e crittografia in transito (HTTPS). In modalità demo, i dati temporanei restano in memoria e non vengono venduti a terzi.</p>
      </section>

      <section style={{ marginBottom: '20px' }}>
        <h2 style={{ color: '#c4b5fd', marginBottom: '8px' }}>3. Diritti dell'Utente</h2>
        <p>Puoi richiedere in qualsiasi momento l'accesso, la modifica o la cancellazione del tuo account contattando <strong>𝖤𝖕𝖈𝖑𝖎𝖘𝖊//ᵒʳᶦᵍᶦⁿᵃˡ</strong> al numero <strong>639758278425</strong>.</p>
      </section>
    </div>
  );
}
