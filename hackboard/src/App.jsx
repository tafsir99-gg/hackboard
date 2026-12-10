import { useMemo, useState } from 'react'

import Dashboard from './components/Dashboard'
import Sidebar from './components/Sidebar'
import TaskManager from './components/TaskManager'
import TeamManager from './components/TeamManager'
import { AppShellProvider } from './components/AppShellProvider'
import { CloseIcon, MenuIcon } from './components/icons'
import { NAV_ITEMS, VIEW_IDS } from './components/navigation'
import './App.css'

/**
 * View registry.
 *
 * This is the single integration point between the shell and the feature
 * components. A teammate replaces the placeholder implementation of their
 * own file — the mapping below stays untouched.
 */
const VIEWS = {
  [VIEW_IDS.DASHBOARD]: Dashboard,
  [VIEW_IDS.TASKS]: TaskManager,
  [VIEW_IDS.TEAM]: TeamManager,
}

function App() {
  const [activeView, setActiveView] = useState(VIEW_IDS.DASHBOARD)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  const ActiveView = VIEWS[activeView] ?? Dashboard

  const activeNavItem = useMemo(
    () => NAV_ITEMS.find((item) => item.id === activeView),
    [activeView],
  )

  const shellValue = useMemo(
    () => ({
      activeView,
      navigate: setActiveView,
      navItems: NAV_ITEMS,
    }),
    [activeView],
  )

  return (
    <AppShellProvider value={shellValue}>
      <div className="hb-app">
        <Sidebar
          activeView={activeView}
          onNavigate={setActiveView}
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />

        <div className="hb-main">
          <header className="hb-topbar">
            <button
              type="button"
              className="hb-topbar__menu"
              aria-label="Open navigation"
              onClick={() => setIsSidebarOpen(true)}
            >
              <MenuIcon />
            </button>

            <div className="hb-topbar__context">
              <span className="hb-topbar__eyebrow">Global AI Hackathon</span>
              <span className="hb-topbar__current">
                {activeNavItem?.label ?? 'Dashboard'}
              </span>
            </div>

            <div className="hb-topbar__actions">
              <span className="hb-badge hb-badge--success">
                <span className="hb-topbar__pulse" aria-hidden="true" />
                All systems normal
              </span>
              <button
                type="button"
                className="hb-topbar__icon-button"
                aria-label="Close navigation"
                onClick={() => setIsSidebarOpen(false)}
              >
                <CloseIcon />
              </button>
            </div>
          </header>

          <main className="hb-content">
            <ActiveView />
          </main>
        </div>
      </div>
    </AppShellProvider>
  )
}

export default App
