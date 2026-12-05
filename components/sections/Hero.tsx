import { ArrowUpRight } from "lucide-react";


const technologies = [
  "React",
  "TypeScript",
  "Next.js",
  "Tailwind CSS",
  "JavaScript",
  "Git",
];

export default function Hero() {
    return (
        <section className="relative isolate flex min-h-[calc(100svh-80px)] flex-col items-center justify-center overflow-hidden px-6 py-24 text-center">
           
            {/* Hero Content */}
            <div className="relative z-10 mx-auto max-w-7xl">
              <p className="text-sm tracking-[0.3em] text-violet-400">
                FRONT-END DEVELOPER
              </p>

              <h1 className="mt-6 text-5xl font-bold tracking-tight md:text-6xl lg:text-8xl">
                Building digital experiences 
                <span className="block text-violet-400">
                  that stand out.
                </span>
              </h1>

              <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-gray-400/80">
                I create modern, responsive and accessible web applications, combining thoughtful design with lean, maintainable code.
              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-5">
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
            </div>


        {/* Technology tags */}
        <div className="mt-12 flex flex-wrap justify-center gap-3">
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