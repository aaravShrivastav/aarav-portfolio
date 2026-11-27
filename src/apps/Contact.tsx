import { useState, type FormEvent } from 'react'
import { Check, Copy, Send } from 'lucide-react'
import { contactLinks } from '../data/contactLinks'
import { profile } from '../data/profile'

export function ContactForm() {
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio enquiry from ${name || 'a visitor'}`)
    const body = encodeURIComponent(message)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <label>
        Your name
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane from Acme Corp" required />
      </label>
      <label>
        Message
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Hi Aarav, we'd love to talk about a role..."
          rows={4}
          required
        />
      </label>
      <button type="submit" className="btn-primary">
        <Send size={14} /> Send message
      </button>
    </form>
  )
}

export function Contact() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    await navigator.clipboard.writeText(profile.email)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className="app">
      <h2 className="app-heading">Get in touch</h2>
      <p className="muted">Open to full-time roles and interesting projects. Let's connect!</p>
      <div className="contact-list">
        {contactLinks.map((link) => (
          <a
            key={link.label}
            className="card contact-card"
            href={link.href}
            target="_blank"
            rel="noreferrer"
            style={{ ['--accent' as string]: link.color }}
          >
            <span className="contact-icon">{link.icon}</span>
            <span className="contact-text">
              <small>{link.label}</small>
              {link.value}
            </span>
            <span className="badge">{link.note}</span>
          </a>
        ))}
      </div>
      <button className="btn-ghost" onClick={copy}>
        {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? 'Copied!' : 'Copy email'}
      </button>
      <ContactForm />
    </div>
  )
}
