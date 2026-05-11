interface Props { onLogout: () => void }

export default function Settings({ onLogout }: Props) {
  const rows = [
    { label: 'Two-factor authentication', sub: 'Auth0 + TOTP enabled', badge: 'Enabled', color: '#EAF3DE', tc: '#27500A' },
    { label: 'OAuth2 sessions', sub: 'JWT · expires in 23h 41m', badge: 'Active', color: '#E6F1FB', tc: '#0C447C' },
    { label: 'WCAG 2.1 AA mode', sub: 'High contrast + screen reader support', badge: 'On', color: '#EAF3DE', tc: '#27500A' },
  ]
  return (
    <div>
      <h2 style={{ fontSize: 15, fontWeight: 500, marginBottom: '1rem' }}>Settings</h2>
      <div style={{ background: '#fff', border: '1px solid #e5e5e5', borderRadius: 12, padding: '1rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '1rem', marginBottom: '1rem', borderBottom: '1px solid #f0f0f0' }}>
          <div>
            <div style={{ fontSize: 14, fontWeight: 500 }}>Imran Mohammed</div>
            <div style={{ fontSize: 12, color: '#888' }}>imran@firstcitizens.com</div>
          </div>
          <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#E6F1FB', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 500, color: '#185FA5' }}>IM</div>
        </div>
        {rows.map(r => (
          <div key={r.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #f0f0f0' }}>
            <div>
              <div style={{ fontSize: 13 }}>{r.label}</div>
              <div style={{ fontSize: 12, color: '#888' }}>{r.sub}</div>
            </div>
            <span style={{ background: r.color, color: r.tc, fontSize: 11, padding: '3px 8px', borderRadius: 20 }}>{r.badge}</span>
          </div>
        ))}
        <button onClick={onLogout} style={{ marginTop: '1rem', padding: '8px 16px', border: '1px solid #e5e5e5', borderRadius: 8, background: '#fff', cursor: 'pointer', fontSize: 13, color: '#dc2626' }}>
          Sign out
        </button>
      </div>
    </div>
  )
}
