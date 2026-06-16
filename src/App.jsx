import { useState } from 'react'
import './App.css'
import { ProfileProvider } from './contexts/ProfileContext'
import Sidebar from './components/layout/Sidebar'
import { PAGES, DEFAULT_PAGE } from './pages/index.js'

export default function App() {
  const [activePage, setActivePage] = useState(DEFAULT_PAGE)

  const PageComponent = PAGES[activePage] || PAGES[DEFAULT_PAGE]

  return (
    <ProfileProvider>
      <div className="app-layout">
        <Sidebar
          activePage={activePage}
          onNavigate={(id) => {
            setActivePage(id)
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
        />
        <main className="page-content">
          <PageComponent />
        </main>
      </div>
    </ProfileProvider>
  )
}
