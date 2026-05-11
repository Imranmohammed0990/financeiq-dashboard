import { MOCK_TRANSACTIONS } from '../data'

export default function Transactions() {
  return (
    <div>
      <h2 style={{ fontSize: 15, fontWeight: 500, marginBottom: '1rem' }}>All transactions</h2>
      <div style={{ background: '#fff', border: '1px solid #e5e5e5', borderRadius: 12, padding: '1rem' }}>
        {MOCK_TRANSACTIONS.map((t, i) => (
          <div key={t.id} style={{ display: 'flex', alignItems: 'center', gap: 12, paddingBottom: 12, marginBottom: 12, borderBottom: i < MOCK_TRANSACTIONS.length - 1 ? '1px solid #f0f0f0' : 'none' }}>
            <div style={{ width: 36, height: 36, borderRadius: 8, background: t.iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, flexShrink: 0 }}>{t.icon}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 500 }}>{t.name}</div>
              <div style={{ fontSize: 12, color: '#888' }}>{t.date} · Checking •{t.accountLast4}</div>
            </div>
            <div style={{ fontSize: 14, fontWeight: 500, color: t.amount > 0 ? '#16a34a' : '#dc2626' }}>
              {t.amount > 0 ? '+' : ''}${Math.abs(t.amount).toFixed(2)}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
