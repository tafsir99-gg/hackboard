import { ICONS, LogoMark } from './icons'
import { NAV_ITEMS } from './navigation'
import './Sidebar.css'

/**
 * Primary application navigation.
 *
 * @param {object} props
 * @param {string} props.activeView  - id of the currently active view
 * @param {(id: string) => void} props.onNavigate
 * @param {boolean} [props.isOpen]   - mobile drawer state
 * @param {() => void} [props.onClose]
 */
export default function Sidebar({ activeView, onNavigate, isOpen = false, onClose }) {
  const handleSelect = (id) => {
    onNavigate?.(id)
    onClose?.()
  }

  return (
    <>
      <aside
        className={`hb-sidebar${isOpen ? ' hb-sidebar--open' : ''}`}
        aria-label="Main navigation"
      >
        <div className="hb-sidebar__brand">
          <LogoMark className="hb-sidebar__logo" />
          <div className="hb-sidebar__brand-text">
            <span className="hb-sidebar__brand-name">HackBoard</span>
            <span className="hb-sidebar__brand-tag">Hackathon OS</span>
          </div>
        </div>

        <nav className="hb-sidebar__nav" aria-label="Sections">
          <p className="hb-sidebar__section-label">Workspace</p>
          <ul className="hb-sidebar__list">
            {NAV_ITEMS.map((item) => {
              const Icon = ICONS[item.icon]
              const isActive = item.id === activeView

              return (
                <li key={item.id}>
                  <button
                    type="button"
                    className={`hb-sidebar__link${isActive ? ' is-active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => handleSelect(item.id)}
                  >
                    <span className="hb-sidebar__icon">
                      {Icon ? <Icon /> : null}
                    </span>
                    <span className="hb-sidebar__link-text">
                      <span className="hb-sidebar__link-label">{item.label}</span>
                      <span className="hb-sidebar__link-description">
                        {item.description}
                      </span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="hb-sidebar__footer">
          <div className="hb-sidebar__hackathon">
            <span className="hb-badge hb-badge--primary">Live</span>
            <p className="hb-sidebar__hackathon-name">Global AI Hackathon</p>
            <p className="hb-sidebar__hackathon-meta">Day 2 of 3 · Build phase</p>
          </div>
          <div className="hb-sidebar__user">
            <span className="hb-sidebar__avatar" aria-hidden="true">
              HK
            </span>
            <span className="hb-sidebar__user-text">
              <span className="hb-sidebar__user-name">Hackboard Team</span>
              <span className="hb-sidebar__user-role">Organiser</span>
            </span>
          </div>
        </div>
      </aside>

      {isOpen ? (
        <div
          className="hb-sidebar__scrim"
          role="presentation"
          onClick={onClose}
        />
      ) : null}
    </>
  )
}
