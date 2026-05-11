import { NavPage } from '../types'

interface Props {
  currentPage: NavPage
  onNavigate: (page: NavPage) => void
  onLogout: () => void
}

const navItems: { page: NavPage; label: string; icon: string }[] = [
  { page: 'dashboard', label: 'Dashboard', icon: '📊' },
  { page: 'accounts', label: 'Accounts', icon: '💳' },
  { page: 'transactions', label: 'Transactions', icon: '↔️' },
  { page: 'ai', label: 'AI Assistant', icon: '✨' },
  { page: 'settings', label: 'Settings', icon: '⚙️' },
]

export default function Sidebar({ currentPage, onNavigate, onLogout }: Props) {
  return (
    <aside style={{ width: 200, background: '#fff', borderRight: '1px solid #e5e5e5', display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '1.25rem', marginBottom: '0.5rem' }}>
        <div style={{ width: 28, height: 28, borderRadius: 6, background: '#185FA5', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>📊</div>
        <span style={{ fontSize: 15, fontWeight: 500 }}>FinanceIQ</span>
      </div>

      <p style={{ fontSize: 10, color: '#aaa', padding: '0 1.25rem', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '.5px' }}>Main</p>

      {navItems.map(({ page, label, icon }) => (
        <button key={page} onClick={() => onNavigate(page)} style={{
          display: 'flex', alignItems: 'center', gap: 10, padding: '9px 1.25rem', fontSize: 13, cursor: 'pointer', background: currentPage === page ? '#E6F1FB' : 'transparent',
          color: currentPage === page ? '#185FA5' : '#666', border: 'none', borderLeft: currentPage === page ? '2px solid #185FA5' : '2px solid transparent',
          fontWeight: currentPage === page ? 500 : 400, textAlign: 'left', width: '100%',
        }}>
          <span>{icon}</span> {label}
        </button>
      ))}

      <div style={{ flex: 1 }} />
      <button onClick={onLogout} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 1.25rem', fontSize: 13, cursor: 'pointer', background: 'none', border: 'none', color: '#888', width: '100%' }}>
        🚪 Sign out
      </button>
      <div style={{ padding: '1rem 1.25rem', borderTop: '1px solid #e5e5e5', display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ width: 30, height: 30, borderRadius: '50%', background: '#E6F1FB', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 500, color: '#185FA5' }}>IM</div>
        <div>
          <div style={{ fontSize: 13, fontWeight: 500 }}>Imran M.</div>
          <div style={{ fontSize: 11, color: '#888' }}>Sr. Engineer</div>
        </div>
      </div>
    </aside>
  )
}
