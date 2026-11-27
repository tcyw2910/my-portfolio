import { ArrowUpRight } from "lucide-react";

const technologies = [
  "React",
  "Typescript",
  "Next.js",
  "Tailwind CSS",
  "Javascript",
  "Git",
];

export default function Hero() {
    return (
        <section className="mx-auto max-w-7xl px-6 py-32">
        <p className="text-sm tracking-[0.3em] text-violet-400">FRONT-END DEVELOPER</p>

        <h1 className="mt-6 max-w-4xl text-5xl font-bold md:text-6xl">
            Building digital experiences that stand out
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-gray-400 text-gray-400/80">
          I create modern, responsive and accessible web aplications, combining thoughtful design with lean, maintainable code.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-5">
          <a
           href="#work"
           className="inline-flex items-center gap-2 rounded-full bg-violet-500 px-7 py-4 font-medium transition hover:bg-violet-400"
          >
            Explore my work
            <ArrowUpRight size={18} />
          </a>
          

          <a href="mailto:tcyw2910@gmail.com" className="rounded-full border border-white/20 px-7 py-4 transition hover:bg-white/10">
            Get in touch
          </a>
        </div>

        {/* Technology tags */}
        <div className="mt-12 flex flex-wrap items-center gap-3">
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
    )
}