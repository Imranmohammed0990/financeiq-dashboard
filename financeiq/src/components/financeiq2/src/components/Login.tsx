import { useState } from 'react'

interface Props { onLogin: () => void }

export default function Login({ onLogin }: Props) {
  const [email, setEmail] = useState('imran@firstcitizens.com')
  const [password, setPassword] = useState('password123')

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f5f5f5' }}>
      <div style={{ background: '#fff', border: '1px solid #e5e5e5', borderRadius: 12, padding: '2rem', width: '100%', maxWidth: 380 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: '1.5rem' }}>
          <div style={{ width: 36, height: 36, borderRadius: 8, background: '#185FA5', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 18 }}>📊</div>
          <span style={{ fontSize: 18, fontWeight: 500 }}>FinanceIQ</span>
        </div>
        <h1 style={{ fontSize: 16, fontWeight: 500, marginBottom: 4 }}>Welcome back</h1>
        <p style={{ fontSize: 13, color: '#888', marginBottom: '1.5rem' }}>Sign in to your dashboard</p>

        <div style={{ display: 'flex', gap: 8, marginBottom: '1rem' }}>
          {['Google', 'GitHub'].map(p => (
            <button key={p} onClick={onLogin} style={{ flex: 1, padding: '8px', border: '1px solid #e5e5e5', borderRadius: 8, background: '#fff', cursor: 'pointer', fontSize: 13 }}>
              {p === 'Google' ? '🔵' : '⚫'} {p}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '1rem 0' }}>
          <hr style={{ flex: 1, border: 'none', borderTop: '1px solid #e5e5e5' }} />
          <span style={{ fontSize: 12, color: '#aaa' }}>or continue with email</span>
          <hr style={{ flex: 1, border: 'none', borderTop: '1px solid #e5e5e5' }} />
        </div>

        <label style={{ display: 'block', fontSize: 12, color: '#888', marginBottom: 4 }}>Email</label>
        <input value={email} onChange={e => setEmail(e.target.value)} style={{ width: '100%', padding: '8px 10px', border: '1px solid #e5e5e5', borderRadius: 8, fontSize: 14, marginBottom: '1rem', boxSizing: 'border-box' }} />

        <label style={{ display: 'block', fontSize: 12, color: '#888', marginBottom: 4 }}>Password</label>
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} style={{ width: '100%', padding: '8px 10px', border: '1px solid #e5e5e5', borderRadius: 8, fontSize: 14, marginBottom: '1rem', boxSizing: 'border-box' }} />

        <button onClick={onLogin} style={{ width: '100%', padding: 10, background: '#185FA5', color: '#fff', border: 'none', borderRadius: 8, fontSize: 14, fontWeight: 500, cursor: 'pointer' }}>
          Sign in
        </button>
        <p style={{ fontSize: 12, color: '#aaa', textAlign: 'center', marginTop: '1rem' }}>Any credentials work — this is a demo</p>
      </div>
    </div>
  )
}
