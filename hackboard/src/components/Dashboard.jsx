import { PageHeader, Placeholder } from './Layout'
import { GridIcon } from './icons'

/**
 * Dashboard view — owned by the Dashboard developer.
 *
 * This placeholder keeps the shell compiling and rendering before that
 * component is implemented. Replace the body below with the real dashboard
 * markup; keep the exported default signature.
 */
export default function Dashboard() {
  return (
    <div className="hb-view">
      <PageHeader
        title="Dashboard"
        subtitle="Hackathon overview, progress and key metrics"
      />
      <Placeholder
        title="Dashboard is not implemented yet"
        description="This is the integration placeholder for the Dashboard component. Replace this module's body with the real dashboard implementation — no other files need to change."
        owner="Dashboard developer"
      >
        <GridIcon width={32} height={32} />
      </Placeholder>
    </div>
  )
}
