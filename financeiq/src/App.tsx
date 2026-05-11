import { useState } from 'react'
import { NavPage } from './types'
import Login from './components/Login'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import Accounts from './components/Accounts'
import Transactions from './components/Transactions'
import AIAssistant from './components/AIAssistant'
import Settings from './components/Settings'
import './App.css'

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
    <div className="app-layout">
      <Sidebar
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        onLogout={() => setIsLoggedIn(false)}
      />
      <main className="main-content">
        <header className="topbar">
          <h1 className="page-title">
            {currentPage.charAt(0).toUpperCase() + currentPage.slice(1)}
          </h1>
        </header>
        <div className="page-content">{pages[currentPage]}</div>
      </main>
    </div>
  )
}

export default App
