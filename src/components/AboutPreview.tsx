import { Link } from 'react-router'

export default function AboutPreview() {
  return (
    <section className="mx-auto grid max-w-6xl gap-8 border-t border-neutral-800 px-6 py-16 md:grid-cols-2">
      <h2 className="font-display text-5xl">About Me</h2>
      <div>
        <p className="text-xl">I’m a front-end developer based in Dundee, with a background in Chemical Engineering.</p>
        <p className="mt-4 text-neutral-400">I studied AI for Software Development for my Master's degree at the University of Dundee,
              and I enjoy building clear, responsive interfaces.</p>
        <Link to="/about" className="mt-6 inline-block rounded-full bg-lime px-6 py-3 font-semibold text-ink">
          More about me →
        </Link>
      </div>
    </section>
  )
}