/**
 * Application-wide view registry and navigation configuration.
 *
 * Kept free of JSX so it can be imported by both component modules and
 * plain JS consumers (satisfies the react-refresh lint rule).
 */
export const VIEW_IDS = {
  DASHBOARD: 'dashboard',
  TASKS: 'tasks',
  TEAM: 'team',
}

/** Ordered list used to render the sidebar navigation. */
export const NAV_ITEMS = [
  {
    id: VIEW_IDS.DASHBOARD,
    label: 'Dashboard',
    description: 'Hackathon overview and progress',
    icon: 'grid',
  },
  {
    id: VIEW_IDS.TASKS,
    label: 'Tasks',
    description: 'Track, assign and complete work',
    icon: 'check',
  },
  {
    id: VIEW_IDS.TEAM,
    label: 'Team',
    description: 'Members, roles and availability',
    icon: 'users',
  },
]

export const VIEW_TITLES = {
  [VIEW_IDS.DASHBOARD]: 'Dashboard',
  [VIEW_IDS.TASKS]: 'Tasks',
  [VIEW_IDS.TEAM]: 'Team',
}
