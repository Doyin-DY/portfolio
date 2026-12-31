import { dy_rentals, qmb_wayfinder, space, gist, ticket } from '../assets/images'

type Project = {
  title: string
  description: string
  image: string
  year: string
  role: string
  tools: string
  live: string
  code?: string
}

const projects: Project[] = [
  {
    title: 'QMB Wayfinder',
    description:
      "An indoor wayfinding system for the University of Dundee's Queen Mother Building, with room search, floor plans, step-by-step routes and an avoid-stairs option. Designed for mobile and kiosk screens.",
    image: qmb_wayfinder,
    year: '2026',
    role: 'Solo designer and developer',
    tools: 'React, Tailwind CSS, Djikstra\'s Algorithm',
    live: 'https://doyin-dy.github.io/qmb-wayfinder/',
    code: 'https://github.com/Doyin-DY/qmb-wayfinder',
  },
  {
    title: 'GistBot',
    description:
      "A translation and summarising app that detects a text's language, translates it and condenses it. Built with React and Tailwind CSS, with Google's Gemini API called through a serverless function to keep the key private.",
    image: gist,
    year: '2025',
    role: 'Solo designer and developer',
    tools: 'React, Tailwind CSS, Google Gemini API',
    live: 'https://text-bot-one.vercel.app/',
    code: 'https://github.com/Doyin-DY/hng-x-stage3-chrome-AI-API.git',
  },
  {
    title: 'Conference Ticket Generator',
    description:
      "A three-step app for booking a conference ticket: choose a ticket type, enter attendee details with a photo, then download the finished ticket. It includes form validation, saves progress in the browser and works on mobile and desktop.",
    image: ticket,
    year: '2025',
    role: 'Solo designer and developer',
    tools: 'React, Tailwind CSS, Cloudinary',
    live: 'https://ticket-gen-three.vercel.app/',
    code: 'https://github.com/Doyin-DY/hng-x-stage-2-ticket-generation.git',
  },
  {
    title: 'Space Tourism Website',
    description:
      'A multi-page site for a space travel company, covering destinations, crew and technology. Built with React, React Router, Framer Motion and Tailwind CSS from a Frontend Mentor challenge.',
    image: space,
    year: '2024',
    role: 'Front-end developer',
    tools: 'React, React Router, Framer Motion, Tailwind CSS',
    live: 'https://space-zeta-swart.vercel.app/',
    code: 'https://github.com/Doyin-DY/Space',
  },
  {
    title: 'Car Rental Website',
    description:
      'A responsive booking site where users can browse vehicles and book them for a chosen period.',
    image: dy_rentals,
    year: '2024',
    role: 'Front-end developer',
    tools: 'React, Tailwind CSS, animate-on-scroll, React-Redux',
    live: 'https://dycars.vercel.app/',
    code: 'https://github.com/Doyin-DY/car-rental.git',
  },
]

export default function Projects() {
  return (
    <section id="work" className="mx-auto max-w-6xl border-t border-neutral-800 px-6 py-16">
      <h2 className="font-display text-5xl">Featured Projects</h2>

      <div className="mt-10 space-y-16">
        {projects.map((p) => (
          <article key={p.title} className="grid gap-8 md:grid-cols-2">
            <div className="relative aspect-[4/3] self-start rounded-lg bg-neutral-900">
              <img src={p.image} alt={`${p.title} screenshot`} className="absolute inset-0 h-full w-full object-contain p-6" />
            </div>

            <div>
              <h3 className="text-2xl font-semibold">{p.title}</h3>
              <p className="mt-3 text-neutral-400">{p.description}</p>

              <dl className="mt-6 divide-y divide-neutral-800 border-y border-neutral-800 text-sm">
                <div className="flex justify-between py-3">
                  <dt className="text-neutral-400">Year</dt>
                  <dd>{p.year}</dd>
                </div>
                <div className="flex justify-between py-3">
                  <dt className="text-neutral-400">Role</dt>
                  <dd>{p.role}</dd>
                </div>
                <div className="flex justify-between py-3">
                  <dt className="text-neutral-400">Tools</dt>
                  <dd>{p.tools}</dd>
                </div>
              </dl>

              <div className="mt-6 flex gap-6 font-semibold text-lime">
                <a href={p.live} target="_blank" rel="noreferrer">Live demo ↗</a>
                {p.code && (
                  <a href={p.code} target="_blank" rel="noreferrer">See on GitHub ↗</a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}