import passport_photo_1 from '../assets/images/passport_photo_1.jpeg'
import { FaGithub, FaInbox, FaLinkedinIn, } from 'react-icons/fa'

const icon = 'grid h-11 w-11 place-items-center rounded-full bg-neutral-900 text-lime'
export default function Hero() {
    return (
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-2">
            <div>
                <h1 className="font-display text-6xl leading-none md:text-7xl">
                    Hi, I am<br />Doyin Yussuf.
                </h1>
                <p className="mt-5 max-w-md text-neutral-400">
                    A software developer in the UK with a Master's degree in AI for Software Development, building responsive and accessible web applications.
                </p>
                <div className="mt-8 flex items-center gap-2">
                    <a href="mailto:oladoyin.yussuf@gmail.com" className="rounded-full bg-lime px-6 py-3 font-semibold text-ink">
                        Contact me <FaInbox className="ml-2 inline-block" />
                    </a>
                    <a href="https://www.linkedin.com/in/oladoyin-yussuf-b61a92220" target="_blank" rel="noreferrer" aria-label="LinkedIn" className={icon}>
                        <FaLinkedinIn />
                    </a>
                    <a href="https://github.com/Doyin-DY" target="_blank" rel="noreferrer" aria-label="GitHub" className={icon}>
                        <FaGithub />
                    </a>
                </div>
            </div>
            <img src={passport_photo_1} alt="Doyin Yussuf" className="aspect-square w-full max-w-md justify-self-end rounded-lg object-cover" />
        </section>
    )
}