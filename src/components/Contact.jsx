import { useState } from 'react'
import { Mail, Github, Linkedin, Send } from 'lucide-react'
import { profile } from '../data/portfolio.js'

const FORM_ID = import.meta.env.VITE_FORMSPREE_ID

export default function Contact() {
  const [state, setState] = useState('idle')

  async function onSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    if (!FORM_ID) {
      // Fallback until a form service is configured: open the visitor's email app
      const body = `${data.get('message')}\n\nFrom: ${data.get('name')} (${data.get('email')})`
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent('Portfolio enquiry')}&body=${encodeURIComponent(body)}`
      return
    }
    setState('sending')
    try {
      const res = await fetch(`https://formspree.io/f/${FORM_ID}`, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      if (!res.ok) throw new Error()
      form.reset()
      setState('sent')
    } catch {
      setState('error')
    }
  }

  return (
    <section id="contact" className="section">
      <div className="wrap two">
        <div>
          <h2>Contact</h2>
          <p>I am open to paid internships. Send a message or reach me here.</p>
          <ul className="contact-list">
            <li><Mail size={18} /> <a href={`mailto:${profile.email}`}>{profile.email}</a></li>
            <li><Linkedin size={18} /> <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
            <li><Github size={18} /> <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a></li>
          </ul>
        </div>
        <form className="card form" onSubmit={onSubmit}>
          <label>Name<input name="name" required autoComplete="name" /></label>
          <label>Email<input name="email" type="email" required autoComplete="email" /></label>
          <label>Message<textarea name="message" rows="5" required /></label>
          <button className="btn primary" disabled={state === 'sending'}><Send size={16} /> {state === 'sending' ? 'Sending…' : 'Send message'}</button>
          <p role="status" className="muted">
            {state === 'sent' && 'Thanks, your message was sent.'}
            {state === 'error' && 'Something went wrong. Please email me directly.'}
          </p>
        </form>
      </div>
    </section>
  )
}
