import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Download, Mail, Monitor, Search } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons'
import { profile } from '../data/profile'
import { APPS, type AppId } from './apps'

interface Item {
  key: string
  label: string
  hint: string
  icon: ReactNode
  keywords: string
  run: () => void
}

interface SpotlightProps {
  onClose: () => void
  onOpen: (id: AppId) => void
  onPlain: () => void
}

export function Spotlight({ onClose, onOpen, onPlain }: SpotlightProps) {
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const items = useMemo<Item[]>(
    () => [
      ...APPS.map((app) => {
        const Icon = app.icon
        return {
          key: app.id,
          label: app.title,
          hint: 'Application',
          icon: <Icon size={16} />,
          keywords: `${app.title} ${app.keywords}`,
          run: () => onOpen(app.id),
        }
      }),
      {
        key: 'email',
        label: 'Email Aarav',
        hint: profile.email,
        icon: <Mail size={16} />,
        keywords: 'email mail hire contact',
        run: () => window.open(`mailto:${profile.email}`),
      },
      {
        key: 'github',
        label: 'GitHub',
        hint: 'Open profile',
        icon: <GithubIcon />,
        keywords: 'github code source',
        run: () => window.open(profile.links.github, '_blank', 'noopener'),
      },
      {
        key: 'linkedin',
        label: 'LinkedIn',
        hint: 'Open profile',
        icon: <LinkedinIcon />,
        keywords: 'linkedin network',
        run: () => window.open(profile.links.linkedin, '_blank', 'noopener'),
      },
      {
        key: 'download',
        label: 'Download resume',
        hint: 'PDF',
        icon: <Download size={16} />,
        keywords: 'download resume cv pdf',
        run: () => window.open(profile.resumeUrl, '_blank', 'noopener'),
      },
      {
        key: 'plain',
        label: 'Switch to plain view',
        hint: 'Classic website',
        icon: <Monitor size={16} />,
        keywords: 'plain view classic website simple',
        run: onPlain,
      },
    ],
    [onOpen, onPlain],
  )

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return q ? items.filter((item) => item.keywords.toLowerCase().includes(q)) : items
  }, [items, query])

  useEffect(() => inputRef.current?.focus(), [])

  const run = (item: Item | undefined) => {
    if (!item) return
    item.run()
    onClose()
  }

  return (
    <div className="spotlight-backdrop" onPointerDown={onClose}>
      <div className="spotlight" role="dialog" aria-label="Search" onPointerDown={(e) => e.stopPropagation()}>
        <div className="spotlight-input">
          <Search size={18} />
          <input
            ref={inputRef}
            value={query}
            placeholder="Search apps, links and actions..."
            onChange={(e) => {
              setQuery(e.target.value)
              setIndex(0)
            }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') {
                e.preventDefault()
                setIndex((i) => Math.min(i + 1, results.length - 1))
              } else if (e.key === 'ArrowUp') {
                e.preventDefault()
                setIndex((i) => Math.max(i - 1, 0))
              } else if (e.key === 'Enter') {
                run(results[index])
              } else if (e.key === 'Escape') {
                onClose()
              }
            }}
          />
          <kbd>esc</kbd>
        </div>
        <ul className="spotlight-results">
          {results.map((item, i) => (
            <li key={item.key}>
              <button
                className={i === index ? 'is-selected' : ''}
                onMouseEnter={() => setIndex(i)}
                onClick={() => run(item)}
              >
                <span className="spotlight-icon">{item.icon}</span>
                <span>{item.label}</span>
                <small>{item.hint}</small>
              </button>
            </li>
          ))}
          {results.length === 0 && <li className="spotlight-empty">No results for “{query}”</li>}
        </ul>
      </div>
    </div>
  )
}
