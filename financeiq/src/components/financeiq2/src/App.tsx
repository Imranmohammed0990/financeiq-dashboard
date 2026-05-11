import { useState } from 'react'
import { NavPage } from './types'
import Login from './components/Login'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import Accounts from './components/Accounts'
import Transactions from './components/Transactions'
import AIAssistant from './components/AIAssistant'
import Settings from './components/Settings'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [currentPage, setCurrentPage] = useState<NavPage>('dashboard')

  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />
  }

  const pages: Record<NavPage, JSX.Element> = {
    dashboard: <Dashboard />,
    accounts: <Accounts />,
    transactions: <Transactions />,
    ai: <AIAssistant />,
    settings: <Settings onLogout={() => setIsLoggedIn(false)} />,
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} onLogout={() => setIsLoggedIn(false)} />
      <main style={{ flex: 1, background: '#f9f9f9', display: 'flex', flexDirection: 'column' }}>
        <header style={{ background: '#fff', borderBottom: '1px solid #e5e5e5', padding: '.875rem 1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 style={{ fontSize: 16, fontWeight: 500 }}>{currentPage.charAt(0).toUpperCase() + currentPage.slice(1)}</h1>
          <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#E6F1FB', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 500, color: '#185FA5' }}>IM</div>
        </header>
        <div style={{ padding: '1.25rem', flex: 1 }}>{pages[currentPage]}</div>
      </main>
    </div>
  )
}

export default App
