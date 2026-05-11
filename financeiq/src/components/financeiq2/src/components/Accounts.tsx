import { MOCK_ACCOUNTS } from '../data'

const typeConfig = {
  checking: { label: 'Checking', icon: '💳', bg: '#E6F1FB', color: '#0C447C' },
  savings: { label: 'Savings', icon: '🐖', bg: '#EAF3DE', color: '#27500A' },
  investment: { label: 'Investment', icon: '📈', bg: '#EEEDFE', color: '#3C3489' },
}

export default function Accounts() {
  return (
    <div>
      <h2 style={{ fontSize: 15, fontWeight: 500, marginBottom: '1rem' }}>Your accounts</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
        {MOCK_ACCOUNTS.map(acc => {
          const cfg = typeConfig[acc.type]
          return (
            <div key={acc.id} style={{ background: '#fff', border: '1px solid #e5e5e5', borderRadius: 12, padding: '1rem' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 11, padding: '2px 8px', borderRadius: 20, background: cfg.bg, color: cfg.color, marginBottom: 8 }}>
                {cfg.icon} {cfg.label}
              </span>
              <div style={{ fontSize: 12, color: '#888', marginBottom: 4 }}>•••• •••• •••• {acc.last4}</div>
              <div style={{ fontSize: 20, fontWeight: 500, marginBottom: 8 }}>${acc.balance.toLocaleString()}.00</div>
              {acc.apy && <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#888' }}><span>APY {acc.apy}%</span><span style={{ color: '#16a34a', fontWeight: 500 }}>+$193/mo</span></div>}
              {acc.ytdReturn && <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#888' }}><span>YTD Return</span><span style={{ color: '#16a34a', fontWeight: 500 }}>+{acc.ytdReturn}%</span></div>}
            </div>
          )
        })}
      </div>
    </div>
  )
}
