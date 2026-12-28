import { useState, type ComponentProps } from 'react'
import { FaGithub, FaInstagram, FaLinkedinIn, FaXTwitter } from 'react-icons/fa6'


const FORM_URL = 'https://formspree.io/f/xeaknjoo'
const EMAIL = 'oladoyin.yussuf@gmail.com'


const socials = [
  { label: 'LinkedIn', url: 'YOUR_LINKEDIN_URL', Icon: FaLinkedinIn },
  { label: 'GitHub', url: 'https://github.com/Doyin-DY', Icon: FaGithub },
  { label: 'X', url: 'YOUR_X_URL', Icon: FaXTwitter },
  { label: 'Instagram', url: 'YOUR_INSTAGRAM_URL', Icon: FaInstagram },
]

const field = 'mt-2 w-full rounded bg-neutral-900 px-4 py-3 text-white outline-none focus:ring-2 focus:ring-lime'

export default function Contact() {
  const [status, setStatus] = useState('')

  const handleSubmit: ComponentProps<'form'>['onSubmit'] = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    setStatus('Sending...')

    try {
      const response = await fetch(FORM_URL, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      })
      if (!response.ok) throw new Error('Request failed')
      form.reset()
      setStatus('Thank you. Your message has been sent.')
    } catch {
      setStatus('Something went wrong. Please email me instead.')
    }
  }

  return (
    <footer id="contact" className="border-t border-neutral-700">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="font-display text-5xl">Let’s Connect</h2>
            <p className="mt-6 text-neutral-400">
              Say hello at <a href={`mailto:${EMAIL}`} className="text-white underline">{EMAIL}</a>
            </p>
            <p className="mt-2 text-neutral-400">
              For more info, here’s my <a href="/Doyin-Yussuf-CV.pdf" download className="text-white underline">resume</a>
            </p>
            <ul className="mt-6 flex gap-5 text-xl text-lime">
              {socials.map(({ label, url, Icon }) => (
                <li key={label}>
                  <a href={url} target="_blank" rel="noreferrer" aria-label={label}>
                    <Icon />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5 text-sm">
            <label className="block">
              Name
              <input name="name" required placeholder="John Doe" className={field} />
            </label>
            <label className="block">
              Email
              <input name="email" type="email" required className={field} />
            </label>
            <label className="block">
              Subject
              <input name="subject" required className={field} />
            </label>
            <label className="block">
              Message
              <textarea name="message" rows={5} required className={field} />
            </label>
            <button type="submit" disabled={status === 'Sending...'} className="rounded-full bg-lime px-8 py-3 font-semibold uppercase text-ink disabled:opacity-60">
              Submit
            </button>
            <p role="status" className="text-neutral-400">{status}</p>
          </form>
        </div>

        <p className="mt-12 text-sm text-neutral-500">© {new Date().getFullYear()} Doyin Yussuf</p>
      </div>
    </footer>
  )
}