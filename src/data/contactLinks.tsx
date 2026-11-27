import { Mail, Phone } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons'
import { profile } from './profile'

export const contactLinks = [
  {
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
    note: 'Preferred contact',
    color: '#a78bfa',
    icon: <Mail size={16} />,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/aarav-shrivastav',
    href: profile.links.linkedin,
    note: 'Professional network',
    color: '#60a5fa',
    icon: <LinkedinIcon size={16} />,
  },
  {
    label: 'GitHub',
    value: 'github.com/aaravShrivastav',
    href: profile.links.github,
    note: 'Open source',
    color: '#f472b6',
    icon: <GithubIcon size={16} />,
  },
  {
    label: 'Phone',
    value: profile.phone,
    href: `tel:${profile.phone.replace(/\s/g, '')}`,
    note: 'Call / WhatsApp',
    color: '#34d399',
    icon: <Phone size={16} />,
  },
]
