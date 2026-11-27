import { useCallback, useMemo, useRef, useState } from 'react'
import { APP_BY_ID, LAYOUT, type AppId } from './apps'

export interface WindowState {
  id: AppId
  x: number
  y: number
  w: number
  h: number
  z: number
  minimized: boolean
  maximized: boolean
}

export function useWindowManager() {
  const [windows, setWindows] = useState<WindowState[]>([])
  const zRef = useRef(10)

  const open = useCallback((id: AppId) => {
    const z = ++zRef.current
    setWindows((prev) => {
      if (prev.some((win) => win.id === id)) {
        return prev.map((win) => (win.id === id ? { ...win, minimized: false, z } : win))
      }
      const { size } = APP_BY_ID[id]
      const vw = window.innerWidth
      const vh = window.innerHeight
      const w = Math.min(size.w, vw - LAYOUT.dock - 32)
      const h = Math.min(size.h, vh - LAYOUT.menu - LAYOUT.bottom - 32)
      const offset = (prev.length % 5) * 28
      const x = Math.max(LAYOUT.dock + 12, Math.min(LAYOUT.dock + 40 + offset, vw - w - 16))
      const y = Math.max(LAYOUT.menu + 12, Math.min(LAYOUT.menu + 24 + offset, vh - h - LAYOUT.bottom - 12))
      return [...prev, { id, x, y, w, h, z, minimized: false, maximized: false }]
    })
  }, [])

  const close = useCallback((id: AppId) => {
    setWindows((prev) => prev.filter((win) => win.id !== id))
  }, [])

  const focus = useCallback((id: AppId) => {
    setWindows((prev) => {
      const top = Math.max(0, ...prev.map((win) => win.z))
      const target = prev.find((win) => win.id === id)
      if (!target || target.z === top) return prev
      const z = ++zRef.current
      return prev.map((win) => (win.id === id ? { ...win, z } : win))
    })
  }, [])

  const update = useCallback((id: AppId, patch: Partial<WindowState>) => {
    setWindows((prev) => prev.map((win) => (win.id === id ? { ...win, ...patch } : win)))
  }, [])

  const toggleMinimize = useCallback((id: AppId) => {
    const z = ++zRef.current
    setWindows((prev) =>
      prev.map((win) => (win.id === id ? { ...win, minimized: !win.minimized, z: win.minimized ? z : win.z } : win)),
    )
  }, [])

  const toggleMaximize = useCallback((id: AppId) => {
    setWindows((prev) => prev.map((win) => (win.id === id ? { ...win, maximized: !win.maximized } : win)))
  }, [])

  const activeId = useMemo(() => {
    const visible = windows.filter((win) => !win.minimized)
    if (visible.length === 0) return null
    return visible.reduce((a, b) => (a.z > b.z ? a : b)).id
  }, [windows])

  return { windows, activeId, open, close, focus, update, toggleMinimize, toggleMaximize }
}

export type WindowManager = ReturnType<typeof useWindowManager>
