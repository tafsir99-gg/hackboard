/**
 * Reusable layout primitives shared by every feature view.
 * Feature components compose these instead of inventing their own wrappers.
 */

export function PageHeader({ title, subtitle, actions }) {
  return (
    <header className="hb-page-header">
      <div className="hb-page-header__text">
        <h1 className="hb-page-header__title">{title}</h1>
        {subtitle ? (
          <p className="hb-page-header__subtitle">{subtitle}</p>
        ) : null}
      </div>
      {actions ? (
        <div className="hb-page-header__actions">{actions}</div>
      ) : null}
    </header>
  )
}

export function Card({ title, description, actions, footer, className = '', children }) {
  return (
    <section className={`hb-card hb-panel ${className}`.trim()}>
      {title || actions ? (
        <div className="hb-panel__head">
          <div>
            {title ? <h2 className="hb-panel__title">{title}</h2> : null}
            {description ? (
              <p className="hb-panel__description">{description}</p>
            ) : null}
          </div>
          {actions ? <div className="hb-panel__actions">{actions}</div> : null}
        </div>
      ) : null}
      <div className="hb-panel__body">{children}</div>
      {footer ? <div className="hb-panel__footer">{footer}</div> : null}
    </section>
  )
}

export function EmptyState({ icon = null, title, description, action = null }) {
  return (
    <div className="hb-empty-state">
      {icon ? <div className="hb-empty-state__icon">{icon}</div> : null}
      <h3 className="hb-empty-state__title">{title}</h3>
      {description ? (
        <p className="hb-empty-state__description">{description}</p>
      ) : null}
      {action ? <div className="hb-empty-state__action">{action}</div> : null}
    </div>
  )
}

/**
 * Placeholder used by the placeholder view modules.
 * Teammates replace the module body but can keep this helper for "not yet
 * implemented" sections.
 */
export function Placeholder({ title, description, owner, children }) {
  return (
    <div className="hb-placeholder">
      <span className="hb-badge hb-badge--warning">Awaiting implementation</span>
      <h2 className="hb-placeholder__title">{title}</h2>
      <p className="hb-placeholder__description">{description}</p>
      {owner ? <p className="hb-placeholder__owner">Owner: {owner}</p> : null}
      {children}
    </div>
  )
}
