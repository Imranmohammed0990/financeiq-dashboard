import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { MONTHLY_DATA, MOCK_TRANSACTIONS } from '../data'
import AIAssistant from './AIAssistant'

const statCards = [
  { label: 'Total balance', value: '$84,291', change: '+2.4% this month', positive: true, icon: '💰' },
  { label: 'Income', value: '$12,400', change: '+8.1% vs last month', positive: true, icon: '📥' },
  { label: 'Expenses', value: '$4,830', change: '+3.2% vs last month', positive: false, icon: '📤' },
  { label: 'Savings rate', value: '61%', change: 'Above target', positive: true, icon: '🐖' },
]

export default function Dashboard() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
        {statCards.map(card => (
          <div key={card.label} style={{ background: '#fff', border: '1px solid #e5e5e5', borderRadius: 12, padding: '1rem' }}>
            <div style={{ fontSize: 12, color: '#888', marginBottom: 6 }}>{card.icon} {card.label}</div>
            <div style={{ fontSize: 20, fontWeight: 500 }}>{card.value}</div>
            <div style={{ fontSize: 11, marginTop: 4, color: card.positive ? '#16a34a' : '#dc2626' }}>{card.change}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 10 }}>
        <div style={{ background: '#fff', border: '1px solid #e5e5e5', borderRadius: 12, padding: '1rem' }}>
          <div style={{ fontSize: 13, fontWeight: 500, marginBottom: '1rem', display: 'flex', justifyContent: 'space-between' }}>
            <span>Income vs expenses</span>
            <span style={{ fontSize: 12, color: '#888' }}>Last 6 months</span>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={MONTHLY_DATA}>
              <XAxis dataKey="month" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
              <Tooltip formatter={(v: number) => `$${v.toLocaleString()}`} />
              <Legend />
              <Bar dataKey="income" name="Income" fill="#185FA5" radius={[3, 3, 0, 0]} />
              <Bar dataKey="expenses" name="Expenses" fill="#B5D4F4" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div style={{ background: '#fff', border: '1px solid #e5e5e5', borderRadius: 12, padding: '1rem' }}>
          <div style={{ fontSize: 13, fontWeight: 500, marginBottom: '1rem' }}>Recent transactions</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {MOCK_TRANSACTIONS.slice(0, 5).map(t => (
              <div key={t.id} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: t.iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, flexShrink: 0 }}>{t.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{t.name}</div>
                  <div style={{ fontSize: 11, color: '#888' }}>{t.date}</div>
                </div>
                <div style={{ fontSize: 13, fontWeight: 500, color: t.amount > 0 ? '#16a34a' : '#dc2626' }}>
                  {t.amount > 0 ? '+' : ''}${Math.abs(t.amount).toFixed(2)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <AIAssistant />
    </div>
  )
}
