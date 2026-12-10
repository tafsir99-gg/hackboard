import { PageHeader, Placeholder } from './Layout'
import { CheckIcon } from './icons'

/**
 * TaskManager view — owned by the Tasks developer.
 *
 * This placeholder keeps the shell compiling and rendering before that
 * component is implemented. Replace the body below with the real task
 * management markup; keep the exported default signature.
 */
export default function TaskManager() {
  return (
    <div className="hb-view">
      <PageHeader
        title="Tasks"
        subtitle="Track, assign and complete hackathon work"
      />
      <Placeholder
        title="TaskManager is not implemented yet"
        description="This is the integration placeholder for the TaskManager component. Replace this module's body with the real task board implementation — no other files need to change."
        owner="Tasks developer"
      >
        <CheckIcon width={32} height={32} />
      </Placeholder>
    </div>
  )
}
