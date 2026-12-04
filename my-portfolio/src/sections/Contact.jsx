import { useState } from 'react'
import { profile } from '../data/portfolioData.js'
import SocialLinks from '../components/SocialLinks.jsx'

// No backend: the form validates, then opens the visitor's own email app via mailto.
export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [toast, setToast] = useState('')
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  function submit(e) {
    e.preventDefault()
    const err = {}
    if (!form.name.trim()) err.name = 'Enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = 'Enter a valid email address.'
    if (!form.subject.trim()) err.subject = 'Add a subject.'
    if (form.message.trim().length < 10) err.message = 'Write at least 10 characters.'
    setErrors(err)
    if (Object.keys(err).length) return setToast('Fix the highlighted fields and try again.')
    const body = `${form.message}\n\nFrom: ${form.name} (${form.email})`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`
    setToast('Opening your email app. Press send there to deliver the message.')
  }

  const field = (k, label, props = {}) => (
    <label>{label}
      {k === 'message'
        ? <textarea rows="5" value={form[k]} onChange={set(k)} aria-invalid={!!errors[k]} />
        : <input value={form[k]} onChange={set(k)} aria-invalid={!!errors[k]} {...props} />}
      {errors[k] && <span className="err" role="alert">{errors[k]}</span>}
    </label>
  )

  return (
    <section id="contact" className="section" aria-labelledby="contact-t">
      <div className="wrap contact-grid">
        <div>
          <h2 id="contact-t">Contact</h2>
          <p>Hiring for an AI/ML, data science or software role? Email me directly or find me on these profiles.</p>
          <p><a href={`mailto:${profile.email}`}>{profile.email}</a></p>
          <SocialLinks />
        </div>
        <form onSubmit={submit} noValidate>
          {field('name', 'Name')}{field('email', 'Email', { type: 'email' })}{field('subject', 'Subject')}{field('message', 'Message')}
          <button className="btn" type="submit">Open in email app</button>
          <p className="toast" role="status">{toast}</p>
        </form>
      </div>
    </section>
  )
}
