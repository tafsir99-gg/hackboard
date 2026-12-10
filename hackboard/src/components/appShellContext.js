import { createContext, useContext } from 'react'

/**
 * Shell context — lets deeply nested feature components reach the current
 * view and the navigate handler without prop drilling.
 *
 * The provider component lives in `AppShellProvider.jsx` so that this file
 * only exports plain values (react-refresh lint rule).
 */
export const AppShellContext = createContext(null)

export function useAppShell() {
  const context = useContext(AppShellContext)
  if (!context) {
    throw new Error('useAppShell must be used inside <AppShellProvider>')
  }
  return context
}
