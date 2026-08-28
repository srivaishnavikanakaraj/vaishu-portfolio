import { useState } from 'react'
import { Github, Linkedin, Mail, Send } from 'lucide-react'
import { profile } from '../data/profile'
import Card from './ui/Card'
import Button from './ui/Button'
import SectionHeading from './ui/SectionHeading'

// Formspree endpoint — form submissions are emailed to the address
// configured on the Formspree form (ksvaishnaviraj@gmail.com).
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xdeooadw'

const initialForm = { name: '', email: '', subject: '', message: '' }

function validate(form) {
  const errors = {}
  if (!form.name.trim()) errors.name = 'Please enter your name.'
  if (!form.email.trim()) {
    errors.email = 'Please enter your email.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!form.subject.trim()) errors.subject = 'Please enter a subject.'
  if (!form.message.trim()) errors.message = 'Please enter a message.'
  return errors
}

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validate(form)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return

    setStatus('sending')
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(e.target),
      })

      if (response.ok) {
        setStatus('sent')
        setForm(initialForm)
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="py-24 px-6 lg:px-10">
      <div className="mx-auto max-w-[1280px]">
        <SectionHeading eyebrow="Contact" title="Let's Connect" />

        <div className="grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2 reveal">
            <p className="text-light-100/65 leading-relaxed">
              I am currently looking for entry-level software development opportunities where I
              can learn, contribute, and grow as a developer.
            </p>

            <ul className="mt-8 space-y-4">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-3 text-sm text-light-100/80 hover:text-accent-cyan transition-colors"
                >
                  <span className="rounded-lg border border-base-600 p-2">
                    <Mail size={16} />
                  </span>
                  {profile.email}
                </a>
              </li>
              <li>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 text-sm text-light-100/80 hover:text-accent-cyan transition-colors"
                >
                  <span className="rounded-lg border border-base-600 p-2">
                    <Linkedin size={16} />
                  </span>
                  {profile.linkedinDisplay}
                </a>
              </li>
              <li>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 text-sm text-light-100/80 hover:text-accent-cyan transition-colors"
                >
                  <span className="rounded-lg border border-base-600 p-2">
                    <Github size={16} />
                  </span>
                  {profile.githubDisplay}
                </a>
              </li>
            </ul>
          </div>

          <Card className="lg:col-span-3 p-6 sm:p-8 reveal">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-xs font-mono text-light-100/60 mb-2">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    className="w-full rounded-lg border border-base-600 bg-base-900/60 px-4 py-2.5 text-sm text-light-100 placeholder:text-light-100/30 outline-none focus:border-accent-cyan"
                    placeholder="Your name"
                  />
                  {errors.name && (
                    <p id="name-error" className="mt-1 text-xs text-red-400">
                      {errors.name}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs font-mono text-light-100/60 mb-2">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    className="w-full rounded-lg border border-base-600 bg-base-900/60 px-4 py-2.5 text-sm text-light-100 placeholder:text-light-100/30 outline-none focus:border-accent-cyan"
                    placeholder="you@example.com"
                  />
                  {errors.email && (
                    <p id="email-error" className="mt-1 text-xs text-red-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-xs font-mono text-light-100/60 mb-2">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  aria-invalid={!!errors.subject}
                  aria-describedby={errors.subject ? 'subject-error' : undefined}
                  className="w-full rounded-lg border border-base-600 bg-base-900/60 px-4 py-2.5 text-sm text-light-100 placeholder:text-light-100/30 outline-none focus:border-accent-cyan"
                  placeholder="What's this about?"
                />
                {errors.subject && (
                  <p id="subject-error" className="mt-1 text-xs text-red-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-mono text-light-100/60 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  className="w-full rounded-lg border border-base-600 bg-base-900/60 px-4 py-2.5 text-sm text-light-100 placeholder:text-light-100/30 outline-none focus:border-accent-cyan resize-none"
                  placeholder="Tell me a bit about the opportunity or what you'd like to discuss."
                />
                {errors.message && (
                  <p id="message-error" className="mt-1 text-xs text-red-400">
                    {errors.message}
                  </p>
                )}
              </div>

              <Button
                as="button"
                type="submit"
                icon={Send}
                disabled={status === 'sending'}
                className="w-full sm:w-auto disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === 'sending' ? 'Sending…' : 'Send Message'}
              </Button>

              {status === 'sent' && (
                <p className="text-sm text-accent-cyan" role="status">
                  Thanks! Your message has been sent — I'll get back to you soon.
                </p>
              )}
              {status === 'error' && (
                <p className="text-sm text-red-400" role="status">
                  Something went wrong sending your message. Please try emailing me directly at{' '}
                  <a href={`mailto:${profile.email}`} className="underline">
                    {profile.email}
                  </a>
                  .
                </p>
              )}
            </form>
          </Card>
        </div>
      </div>
    </section>
  )
}
