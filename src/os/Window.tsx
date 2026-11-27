import { useRef, type PointerEvent, type ReactNode } from 'react'
import { LAYOUT, type AppMeta } from './apps'
import type { WindowState } from './useWindowManager'

interface WindowProps {
  app: AppMeta
  state: WindowState
  active: boolean
  onFocus: () => void
  onClose: () => void
  onMinimize: () => void
  onMaximize: () => void
  onChange: (patch: Partial<WindowState>) => void
  children: ReactNode
}

const MIN_W = 340
const MIN_H = 240

export function Window({ app, state, active, onFocus, onClose, onMinimize, onMaximize, onChange, children }: WindowProps) {
  const drag = useRef<{ dx: number; dy: number } | null>(null)
  const resize = useRef<{ sx: number; sy: number; w: number; h: number } | null>(null)
  const Icon = app.icon

  const startDrag = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || state.maximized || (e.target as HTMLElement).closest('button')) return
    drag.current = { dx: e.clientX - state.x, dy: e.clientY - state.y }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const onDrag = (e: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return
    const x = Math.min(Math.max(e.clientX - drag.current.dx, 120 - state.w), window.innerWidth - 120)
    const y = Math.min(Math.max(e.clientY - drag.current.dy, LAYOUT.menu), window.innerHeight - LAYOUT.bottom - 40)
    onChange({ x, y })
  }

  const startResize = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || state.maximized) return
    e.stopPropagation()
    resize.current = { sx: e.clientX, sy: e.clientY, w: state.w, h: state.h }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const onResize = (e: PointerEvent<HTMLDivElement>) => {
    if (!resize.current) return
    const { sx, sy, w, h } = resize.current
    onChange({ w: Math.max(MIN_W, w + e.clientX - sx), h: Math.max(MIN_H, h + e.clientY - sy) })
  }

  const style = state.maximized
    ? { zIndex: state.z }
    : { zIndex: state.z, left: state.x, top: state.y, width: state.w, height: state.h }

  return (
    <section
      role="dialog"
      aria-label={app.title}
      className={`window${active ? ' is-active' : ''}${state.maximized ? ' is-max' : ''}${state.minimized ? ' is-min' : ''}`}
      style={style}
      onPointerDown={onFocus}
    >
      <div
        className="window-titlebar"
        onPointerDown={startDrag}
        onPointerMove={onDrag}
        onPointerUp={() => (drag.current = null)}
        onDoubleClick={onMaximize}
      >
        <div className="traffic-lights">
          <button className="tl tl-close" aria-label={`Close ${app.title}`} onClick={onClose} />
          <button className="tl tl-min" aria-label={`Minimize ${app.title}`} onClick={onMinimize} />
          <button className="tl tl-max" aria-label={`Maximize ${app.title}`} onClick={onMaximize} />
        </div>
        <div className="window-title">
          <Icon size={13} />
          <span>{app.title}</span>
        </div>
      </div>
      <div className="window-body">{children}</div>
      {!state.maximized && (
        <div
          className="window-resize"
          onPointerDown={startResize}
          onPointerMove={onResize}
          onPointerUp={() => (resize.current = null)}
        />
      )}
    </section>
  )
}
