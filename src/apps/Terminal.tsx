import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { education, experience, profile, projects, ratings, skills } from '../data/profile'
import { APPS, type AppId } from '../os/apps'

interface Line {
  id: number
  kind: 'in' | 'out'
  content: ReactNode
}

interface Context {
  openApp: (id: AppId) => void
  closeSelf: () => void
  history: string[]
}

type Command = { desc: string; run: (args: string[], ctx: Context) => ReactNode }

const BOOTED_AT = Date.now()
const PROMPT = `${profile.handle}@portfolio:~$`

const link = (href: string, label = href) => (
  <a href={href} target="_blank" rel="noreferrer">
    {label}
  </a>
)

const FILES: Record<string, () => ReactNode> = {
  'about.txt': () => profile.bio,
  'skills.json': () => <pre>{JSON.stringify(Object.fromEntries(skills.map((s) => [s.group, s.items])), null, 2)}</pre>,
  'contact.sh': () => <pre>{`#!/bin/sh\necho "${profile.email}"\nopen ${profile.links.linkedin}`}</pre>,
  'resume.pdf': () => "That's a binary file. Try `resume` to open it in a window.",
}

const COMMANDS: Record<string, Command> = {
  help: {
    desc: 'List available commands',
    run: () => (
      <div className="term-help">
        {Object.entries(COMMANDS).map(([name, cmd]) => (
          <div key={name}>
            <span className="term-accent">{name.padEnd(12, ' ')}</span>
            {cmd.desc}
          </div>
        ))}
      </div>
    ),
  },
  whoami: { desc: 'Who is Aarav?', run: () => `${profile.name} — ${profile.title}` },
  about: { desc: 'Short bio', run: () => profile.bio },
  neofetch: {
    desc: 'System info, portfolio edition',
    run: () => {
      const mins = Math.max(1, Math.round((Date.now() - BOOTED_AT) / 60000))
      return (
        <div className="neofetch">
          <pre className="term-accent">{`   ___   _____\n  / _ | / ___/\n / __ |_\\ \\  \n/_/ |_/___/  `}</pre>
          <div>
            <div>
              <span className="term-accent">{profile.handle}</span>@<span className="term-accent">portfolio</span>
            </div>
            <div>-----------------</div>
            <div>
              <b>OS</b>: AaravOS 2026.11 (React + TypeScript)
            </div>
            <div>
              <b>Host</b>: {education.school}, B.Tech IT
            </div>
            <div>
              <b>Uptime</b>: {mins} min
            </div>
            <div>
              <b>Shell</b>: portfolio-sh
            </div>
            <div>
              <b>Stack</b>: React, TypeScript, Node.js, FastAPI
            </div>
            <div>
              <b>LeetCode</b>: {ratings[0].rating} ({ratings[0].title})
            </div>
            <div className="neofetch-colors">
              {['#f43f5e', '#f59e0b', '#10b981', '#0ea5e9', '#8b5cf6', '#ec4899'].map((c) => (
                <span key={c} style={{ background: c }} />
              ))}
            </div>
          </div>
        </div>
      )
    },
  },
  experience: {
    desc: 'Work history',
    run: () =>
      experience.map((job) => (
        <div key={job.company}>
          <span className="term-accent">{job.company}</span> — {job.role} ({job.period})
        </div>
      )),
  },
  projects: {
    desc: 'Things I have built',
    run: () =>
      projects.map((p) => (
        <div key={p.name}>
          <span className="term-accent">{p.name}</span> — {p.tagline} · {link(p.live, 'demo')} · {link(p.github, 'code')}
        </div>
      )),
  },
  skills: {
    desc: 'Tech stack',
    run: () =>
      skills.map((s) => (
        <div key={s.group}>
          <span className="term-accent">{s.group}:</span> {s.items.join(', ')}
        </div>
      )),
  },
  ratings: {
    desc: 'Competitive programming ratings',
    run: () =>
      ratings.map((r) => (
        <div key={r.platform}>
          <span className="term-accent">{r.platform.padEnd(11, ' ')}</span>
          {r.rating} · {r.title}
        </div>
      )),
  },
  contact: {
    desc: 'How to reach me',
    run: () => (
      <>
        <div>email    {link(`mailto:${profile.email}`, profile.email)}</div>
        <div>github   {link(profile.links.github)}</div>
        <div>linkedin {link(profile.links.linkedin)}</div>
      </>
    ),
  },
  resume: {
    desc: 'Open my resume',
    run: (_, ctx) => {
      ctx.openApp('resume')
      return 'Opening Resume.pdf...'
    },
  },
  open: {
    desc: 'open <app> — e.g. open projects',
    run: ([name], ctx) => {
      const app = APPS.find((a) => a.id === name)
      if (!app) return `Usage: open <${APPS.map((a) => a.id).join('|')}>`
      ctx.openApp(app.id)
      return `Opening ${app.title}...`
    },
  },
  ls: { desc: 'List files', run: () => Object.keys(FILES).join('    ') },
  cat: {
    desc: 'cat <file> — print a file',
    run: ([file]) => (file && FILES[file] ? FILES[file]() : `cat: ${file ?? ''}: No such file`),
  },
  history: { desc: 'Command history', run: (_, ctx) => ctx.history.map((h, i) => <div key={i}>{`${i + 1}  ${h}`}</div>) },
  date: { desc: 'Current date', run: () => new Date().toString() },
  echo: { desc: 'Print text', run: (args) => args.join(' ') },
  sudo: { desc: 'Try it', run: () => 'Permission denied. But you can hire me instead → type `contact`' },
  clear: { desc: 'Clear the screen', run: () => null },
  exit: {
    desc: 'Close the terminal',
    run: (_, ctx) => {
      ctx.closeSelf()
      return null
    },
  },
}

interface TerminalProps {
  onOpen: (id: AppId) => void
  onClose: () => void
}

export function Terminal({ onOpen, onClose }: TerminalProps) {
  const nextId = useRef(2)
  const [lines, setLines] = useState<Line[]>([
    { id: 0, kind: 'out', content: `Welcome to AaravOS. Type 'help' to see available commands.` },
    { id: 1, kind: 'out', content: <span className="muted">Tip: try `neofetch`, `projects` or `open resume`.</span> },
  ])
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [cursor, setCursor] = useState(-1)
  const inputRef = useRef<HTMLInputElement>(null)
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => endRef.current?.scrollIntoView({ block: 'end' }), [lines])

  const execute = (raw: string) => {
    const value = raw.trim()
    const [name, ...args] = value.split(/\s+/)
    const nextHistory = value ? [...history, value] : history
    setHistory(nextHistory)
    setCursor(-1)

    if (name === 'clear') {
      setLines([])
      return
    }

    const echo: Line = { id: nextId.current++, kind: 'in', content: value }
    if (!value) {
      setLines((prev) => [...prev, echo])
      return
    }
    const cmd = COMMANDS[name.toLowerCase()]
    const output = cmd
      ? cmd.run(args, { openApp: onOpen, closeSelf: onClose, history: nextHistory })
      : `command not found: ${name}. Type 'help' for a list of commands.`
    setLines((prev) => [
      ...prev,
      echo,
      ...(output === null ? [] : [{ id: nextId.current++, kind: 'out' as const, content: output }]),
    ])
  }

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      execute(input)
      setInput('')
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (history.length === 0) return
      const next = cursor === -1 ? history.length - 1 : Math.max(0, cursor - 1)
      setCursor(next)
      setInput(history[next])
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (cursor === -1) return
      const next = cursor + 1
      if (next >= history.length) {
        setCursor(-1)
        setInput('')
      } else {
        setCursor(next)
        setInput(history[next])
      }
    } else if (e.key === 'Tab') {
      e.preventDefault()
      const match = Object.keys(COMMANDS).find((c) => c.startsWith(input.trim()))
      if (match) setInput(match)
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault()
      setLines([])
    }
  }

  return (
    <div className="terminal" onClick={() => inputRef.current?.focus()}>
      {lines.map((line) =>
        line.kind === 'in' ? (
          <div key={line.id}>
            <span className="term-prompt">{PROMPT}</span> {line.content}
          </div>
        ) : (
          <div key={line.id} className="term-out">
            {line.content}
          </div>
        ),
      )}
      <div className="term-input">
        <span className="term-prompt">{PROMPT}</span>
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          autoFocus
          spellCheck={false}
          autoComplete="off"
          aria-label="Terminal input"
        />
      </div>
      <div ref={endRef} />
    </div>
  )
}
