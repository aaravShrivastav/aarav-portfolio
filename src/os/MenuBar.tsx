import { useEffect, useState } from 'react'
import { BatteryCharging, Battery, Search, Wifi } from 'lucide-react'
import { profile } from '../data/profile'
import type { AppId } from './apps'

interface BatteryManager {
  level: number
  charging: boolean
}

function useClock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000 * 15)
    return () => window.clearInterval(timer)
  }, [])
  return now
}

function useBattery() {
  const [battery, setBattery] = useState<BatteryManager | null>(null)
  useEffect(() => {
    const nav = navigator as Navigator & { getBattery?: () => Promise<BatteryManager> }
    nav.getBattery?.().then(setBattery).catch(() => setBattery(null))
  }, [])
  return battery
}

interface MenuBarProps {
  activeTitle: string
  onOpen: (id: AppId) => void
  onSearch: () => void
}

export function MenuBar({ activeTitle, onOpen, onSearch }: MenuBarProps) {
  const now = useClock()
  const battery = useBattery()
  const level = battery ? Math.round(battery.level * 100) : 100
  const date = now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }).replace(',', '')
  const time = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })

  return (
    <header className="menubar">
      <div className="menubar-left">
        <button className="menubar-logo" onClick={() => onOpen('about')} aria-label="About">
          {profile.initials}
        </button>
        <strong>{activeTitle}</strong>
        <button onClick={() => onOpen('projects')}>Projects</button>
        <button onClick={() => onOpen('experience')}>Experience</button>
        <button onClick={() => onOpen('resume')}>Resume</button>
        <button onClick={() => onOpen('contact')}>Contact</button>
      </div>
      <div className="menubar-right">
        <button onClick={onSearch} aria-label="Search (Ctrl+K)">
          <Search size={13} />
        </button>
        <Wifi size={14} />
        <span className="menubar-battery">
          {battery?.charging ? <BatteryCharging size={16} /> : <Battery size={16} />}
          {level}%
        </span>
        <span>
          {date}&nbsp;&nbsp;{time}
        </span>
      </div>
    </header>
  )
}
