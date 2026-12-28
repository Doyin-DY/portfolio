import { FaGithub, FaLinkedinIn, FaDownload } from 'react-icons/fa'
import { about_pic } from '../assets/images'

const skills = [
  'HTML', 'CSS', 'JavaScript', 'React', 'Accessibility', 'Figma', 'Tailwind CSS', 'Python', 'TypeScript', 'Git'
]

const experience = [
  {
    title: 'Freelance Developer',
    place: '',
    dates: 'Mar 2025 – Current',
    summary: 'Developing responsive web applications using React and TypeScript. Collaborating with clients to create user-friendly interfaces and optimize performance.',
  },
  {
    title: 'Frontend Developer Intern',
    place: 'HNG Tech (Virtual)',
    dates: 'Jan 2025 – Mar 2025',
    summary:
      'Built a colour-guessing game, a ticket generator, and an AI text translator tool using Chrome’s AI APIs, and designed a Kanban board in Figma.',
  },
]

const container = 'mx-auto max-w-6xl px-6'
const icon = 'grid h-11 w-11 place-items-center rounded-full bg-neutral-900 text-lime'

export default function About() {
  return (
    <>
      <section className={`${container} py-16`}>
        <div className="grid gap-8 md:grid-cols-2">
          <h1 className="font-display text-5xl md:text-6xl">About Me</h1>
          <div>
            <p className="text-xl">
              I’m a front-end developer based in the UK. I have a Chemical Engineering background as well.
            </p>
            <p className="mt-4 text-neutral-400">
              I studied AI for Software Development for my Master's degree at the University of Dundee,
              and I enjoy building clear, responsive interfaces.
            </p>
            <div className="mt-8 flex items-center gap-3">
              <a href="/Doyin-Yussuf-CV.docx" download className="flex items-center gap-3 rounded-full bg-lime px-6 py-3 text-sm font-semibold uppercase text-ink">
                Download resume <FaDownload />
              </a>
              <a href="https://www.linkedin.com/in/oladoyin-yussuf-b61a92220" target="_blank" rel="noreferrer" aria-label="LinkedIn" className={icon}>
                <FaLinkedinIn />
              </a>
              <a href="https://github.com/Doyin-DY" target="_blank" rel="noreferrer" aria-label="GitHub" className={icon}>
                <FaGithub />
              </a>
            </div>
          </div>
        </div>

        <img src={about_pic} alt="Doyin Yussuf" className="mt-14 aspect-square w-full rounded-lg object-cover md:object-[55%_30%] md:aspect-[4/3]" />

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          <h2 className="font-display text-4xl md:text-5xl">My Capabilities</h2>
          <div>
            <p className="text-neutral-400">
              I’m always looking to add new skills. These are the tools and areas I work with.
            </p>
            <ul className="mt-6 flex flex-wrap gap-3">
              {skills.map((skill) => (
                <li key={skill} className="rounded-full border border-neutral-700 px-6 py-2 text-xs font-semibold uppercase">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-t border-neutral-700">
        <div className={`${container} grid gap-8 py-16 md:grid-cols-2`}>
          <h2 className="font-display text-4xl md:text-5xl">My Experience</h2>
          <div className="space-y-10">
            {experience.map((job) => (
              <article key={job.title}>
                <div className="flex flex-col justify-between gap-1 md:flex-row">
                  <h3 className="font-semibold">{job.title}</h3>
                  <span className="text-sm text-neutral-400">{job.dates}</span>
                </div>
                {job.place && <p className="text-sm text-lime">{job.place}</p>}
                <p className="mt-3 text-neutral-400">{job.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}