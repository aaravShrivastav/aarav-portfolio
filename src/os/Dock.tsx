import { APPS, type AppId } from './apps'

interface DockProps {
  openIds: Set<AppId>
  onOpen: (id: AppId) => void
}

export function Dock({ openIds, onOpen }: DockProps) {
  return (
    <nav className="dock" aria-label="Applications">
      {APPS.map((app) => {
        const Icon = app.icon
        return (
          <button
            key={app.id}
            className="dock-item"
            onClick={() => onOpen(app.id)}
            aria-label={app.title}
            data-tip={app.title}
          >
            <span
              className="dock-icon"
              style={{ background: `linear-gradient(135deg, ${app.gradient[0]}, ${app.gradient[1]})` }}
            >
              <Icon size={22} />
            </span>
            {openIds.has(app.id) && <span className="dock-dot" />}
          </button>
        )
      })}
    </nav>
  )
}
