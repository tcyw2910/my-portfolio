import { ArrowUpRight, Mail } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";

const technologies = [
  "React",
  "Typescript",
  "Next.js",
  "Tailwind CSS",
  "Javascript",
  "Git",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0b0b10] text-white">
    
      {/* Navigation */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-7">
        <a href="#" className="text-xl font-bold tracking-tight">
          Terence Wong<span className="text-violet-400">.</span>
        </a>

        <div className="hidden items-center gap-8 text-sm">
          <a href="#work" className="hover:text-white">Work</a>
          <a href="#about" className="hover:text-white">About</a>
          <a href="#skills" className="hover:text-white">Skills</a>
          <a href="#contact" className="hover:text-white">Contact</a>
        </div>

        <a href="#contact" className="hover:text-white">
          Let&apos;s talk ↗
        </a>
      </nav>

      {/* Hero Section */}
      <section className="">
        <p>FRONT-END DEVELOPER</p>
        <h1>Building digital experiences that stand out</h1>

        <p>
          I create modern, responsive and accessible web aplications, combining thoughtful design with lean, maintainable code.
        </p>

        <div className="">
          <a>Explore my work</a>
          <ArrowUpRight size={18} />

          <a href="mailto:tcyw2910@gmail.com" className="rounded-full border border-white/20 px-7 py-4 transition hover:bg-white/10">
            Get in touch
          </a>
        </div>

        {/* Technology tags */}
        <div className="">
          {technologies.map((technology) => (
            <span
              key={technology}
              className="border border-white/10 rounded-full px-4 py-2 text-sm text-gray-300"
            >
              {technology}
            </span>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="work" className="mx-auto max-w-7xl">
          <p className="text-sm tracking-[0.3em] text-violet-400">Some of my work</p>

          <h2 className="mt-4 text-4xl font-semibold md:text-6xl">Projects that demonstrate my skills.</h2>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <article className="border rounded-2xl border-white/10 bg-white/5 p-6 transition hover:border-violet-400">
              <div className="flex aspect-video items-center justify-center rounded-xl bg-gradient-to-br from-violet-400/10 to-slate-400/20">
                <span className="text-3xl font-semibold">
                  Subject 1<span className="text-violet-400">.</span>
                </span>
              </div>

              <h3 className="mt-4 text-2xl font-semibold">
                Project Title
              </h3>
              <p className="mt-3 text-gray-400">
                Project description goes here.
              </p>

              <p>Skill 1 · Skill 2 · Skill 3</p>
            </article>

            <article className="border rounded-2xl border-white/10 bg-white/5 p-6 transition hover:border-violet-400">
              <div className="flex aspect-video items-center justify-center rounded-xl bg-gradient-to-br from-violet-400/10 to-slate-400/20">
                <span className="text-3xl font-semibold">Subject 2</span>
              </div>

              <h3 className="mt-4 text-2xl font-semibold">
                Project Title
              </h3>
              <p className="mt-3 text-gray-400">
                Project description goes here.
              </p>

              <p>Skill 1 · Skill 2 · Skill 3</p>
            </article>

            <article className="border rounded-2xl border-white/10 bg-white/5 p-6 transition hover:border-violet-400">
              <div className="flex aspect-video items-center justify-center rounded-xl bg-gradient-to-br from-violet-400/10 to-slate-400/20">
                <span className="text-3xl font-semibold">Subject 3</span>
              </div>

              <h3 className="mt-4 text-2xl font-semibold">
                Project Title
              </h3>
              <p className="mt-3 text-gray-400">
                Project description goes here.
              </p>

              <p>Skill 1 · Skill 2 · Skill 3</p>
            </article>
          </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-7xl px-6 py-32 text-center">
          <p className="text-sm tracking-[0.3em] text-violet-400">
            HAVE A PROJECT IN MIND?
          </p>

          <h2 className="mt-4 text-4xl font-semibold md:text-6xl">
            Lets build something together!
          </h2>

          <a 
            href="mailto:tcyw2910@gmail.com" 
            className="mt-8 inline-flex items-center gap-3 bg-violet-500 rounded-full px-7 py-4 font-medium hover:bg-violet-400"
          >
            <Mail size={18} />
            Contact me
          </a>

          <div className="mt-20 flex justify-center gap-6 text-gray-300">
            <a href="https://github.com/tcyw2910" target="_blank" aria-label="GitHub Profile">
              <SiGithub />
            </a>
            <a href="https://www.linkedin.com/in/terence-wong-aaab87117/" target="_blank" aria-label="LinkedIn Profile">
              <FaLinkedin />
            </a>
          </div>
      </section>
      
    </main>
  )
}