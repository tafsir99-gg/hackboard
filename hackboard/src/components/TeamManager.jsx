import { PageHeader, Placeholder } from './Layout'
import { UsersIcon } from './icons'

/**
 * TeamManager view — owned by the Team developer.
 *
 * This placeholder keeps the shell compiling and rendering before that
 * component is implemented. Replace the body below with the real team
 * management markup; keep the exported default signature.
 */
export default function TeamManager() {
  return (
    <div className="hb-view">
      <PageHeader
        title="Team"
        subtitle="Members, roles, skills and availability"
      />
      <Placeholder
        title="TeamManager is not implemented yet"
        description="This is the integration placeholder for the TeamManager component. Replace this module's body with the real team management implementation — no other files need to change."
        owner="Team developer"
      >
        <UsersIcon width={32} height={32} />
      </Placeholder>
    </div>
  )
}
