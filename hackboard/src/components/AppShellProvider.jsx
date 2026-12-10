import { AppShellContext } from './appShellContext'

/**
 * Provides shell-wide state (active view, navigate handler) to feature
 * components without prop drilling.
 */
export function AppShellProvider({ children, value }) {
  return (
    <AppShellContext.Provider value={value}>{children}</AppShellContext.Provider>
  )
}
