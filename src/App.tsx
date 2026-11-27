import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { FileText, FolderGit2, Monitor, Terminal as TerminalIcon } from 'lucide-react'
import { About } from './apps/About'
import { Achievements } from './apps/Achievements'
import { Contact } from './apps/Contact'
import { Experience } from './apps/Experience'
import { Projects } from './apps/Projects'
import { Resume } from './apps/Resume'
import { Skills } from './apps/Skills'
import { Terminal } from './apps/Terminal'
import { profile } from './data/profile'
import { APP_BY_ID, type AppId } from './os/apps'
import { BootScreen } from './os/BootScreen'
import { Dock } from './os/Dock'
import { MenuBar } from './os/MenuBar'
import { Spotlight } from './os/Spotlight'
import { useWindowManager } from './os/useWindowManager'
import { Wallpaper } from './os/Wallpaper'
import { Window } from './os/Window'
import { PlainView } from './plain/PlainView'

type View = 'desktop' | 'plain'

const DESKTOP_ICONS: { id: AppId; label: string; icon: typeof FileText }[] = [
  { id: 'resume', label: 'Resume.pdf', icon: FileText },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'terminal', label: 'Terminal', icon: TerminalIcon },
]

function initialView(): View {
  if (window.matchMedia('(max-width: 768px)').matches) return 'plain'
  return localStorage.getItem('view') === 'plain' ? 'plain' : 'desktop'
}

export default function App() {
  const [view, setView] = useState<View>(initialView)
  const [booted, setBooted] = useState(() => sessionStorage.getItem('booted') === '1')
  const [spotlight, setSpotlight] = useState(false)
  const [selectedIcon, setSelectedIcon] = useState<AppId | null>(null)
  const wm = useWindowManager()
  const openedOnce = useRef(false)

  const switchView = useCallback((next: View) => {
    localStorage.setItem('view', next)
    setView(next)
    window.scrollTo(0, 0)
  }, [])

  const finishBoot = useCallback(() => {
    sessionStorage.setItem('booted', '1')
    setBooted(true)
  }, [])

  useEffect(() => {
    if (view === 'desktop' && booted && !openedOnce.current) {
      openedOnce.current = true
      wm.open('about')
    }
  }, [view, booted, wm])

  useEffect(() => {
    if (view !== 'desktop') return
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSpotlight((s) => !s)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [view])

  const openIds = useMemo(() => new Set(wm.windows.map((w) => w.id)), [wm.windows])
  const minimized = wm.windows.filter((w) => w.minimized)

  if (view === 'plain') return <PlainView onDesktop={() => switchView('desktop')} />

  const renderApp = (id: AppId) => {
    switch (id) {
      case 'about':
        return <About onOpen={wm.open} />
      case 'experience':
        return <Experience />
      case 'projects':
        return <Projects />
      case 'skills':
        return <Skills />
      case 'achievements':
        return <Achievements />
      case 'terminal':
        return <Terminal onOpen={wm.open} onClose={() => wm.close('terminal')} />
      case 'resume':
        return <Resume />
      case 'contact':
        return <Contact />
    }
  }

  return (
    <div className="desktop" onPointerDown={() => setSelectedIcon(null)}>
      <Wallpaper />
      {!booted && <BootScreen onDone={finishBoot} />}

      <MenuBar
        activeTitle={wm.activeId ? APP_BY_ID[wm.activeId].title : 'Finder'}
        onOpen={wm.open}
        onSearch={() => setSpotlight(true)}
      />
      <Dock openIds={openIds} onOpen={wm.open} />

      <div className="desktop-icons">
        {DESKTOP_ICONS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            className={`desktop-icon${selectedIcon === id ? ' is-selected' : ''}`}
            onPointerDown={(e) => {
              e.stopPropagation()
              setSelectedIcon(id)
            }}
            onDoubleClick={() => wm.open(id)}
            onKeyDown={(e) => e.key === 'Enter' && wm.open(id)}
          >
            <Icon size={34} strokeWidth={1.4} />
            <span>{label}</span>
          </button>
        ))}
      </div>

      {wm.windows.map((win) => (
        <Window
          key={win.id}
          app={APP_BY_ID[win.id]}
          state={win}
          active={wm.activeId === win.id}
          onFocus={() => wm.focus(win.id)}
          onClose={() => wm.close(win.id)}
          onMinimize={() => wm.toggleMinimize(win.id)}
          onMaximize={() => wm.toggleMaximize(win.id)}
          onChange={(patch) => wm.update(win.id, patch)}
        >
          {renderApp(win.id)}
        </Window>
      ))}

      <footer className="taskbar">
        <div className="taskbar-left">
          {minimized.map((win) => (
            <button key={win.id} onClick={() => wm.toggleMinimize(win.id)}>
              {APP_BY_ID[win.id].title}
            </button>
          ))}
        </div>
        <span className="taskbar-name">{profile.name}</span>
        <div className="taskbar-right">
          <kbd>Ctrl</kbd> + <kbd>K</kbd> to search
        </div>
      </footer>

      <button className="view-toggle view-toggle-os" onClick={() => switchView('plain')}>
        <Monitor size={18} />
        <span>Plain View</span>
      </button>

      {spotlight && (
        <Spotlight onClose={() => setSpotlight(false)} onOpen={wm.open} onPlain={() => switchView('plain')} />
      )}
    </div>
  )
}
