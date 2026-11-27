import { useEffect, useState } from 'react'
import { profile } from '../data/profile'

const LINES = [
  'AaravOS v2026.11 — booting kernel...',
  '[ OK ] Mounted /home/aarav/projects',
  '[ OK ] Loaded React 19 + TypeScript runtime',
  '[ OK ] Connected to LeetCode (rating 2120, Knight)',
  '[ OK ] Started window manager',
  '[ OK ] Started terminal service',
  'Welcome, visitor.',
]

export function BootScreen({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (count >= LINES.length) {
      const timer = window.setTimeout(onDone, 450)
      return () => window.clearTimeout(timer)
    }
    const timer = window.setTimeout(() => setCount((c) => c + 1), count === 0 ? 250 : 170)
    return () => window.clearTimeout(timer)
  }, [count, onDone])

  useEffect(() => {
    const skip = () => onDone()
    window.addEventListener('keydown', skip)
    return () => window.removeEventListener('keydown', skip)
  }, [onDone])

  return (
    <div className="boot" onClick={onDone} role="status" aria-label="Loading portfolio">
      <div className="boot-logo">{profile.initials}</div>
      <div className="boot-log">
        {LINES.slice(0, count).map((line) => (
          <div key={line} className={line.startsWith('[ OK ]') ? 'boot-ok' : ''}>
            {line.startsWith('[ OK ]') ? (
              <>
                <span>[ OK ]</span>
                {line.slice(6)}
              </>
            ) : (
              line
            )}
          </div>
        ))}
      </div>
      <div className="boot-bar">
        <div style={{ width: `${(count / LINES.length) * 100}%` }} />
      </div>
      <p className="boot-hint">click or press any key to skip</p>
    </div>
  )
}
