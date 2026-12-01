import Reveal from "../ui/Reveal";

/* eslint-disable react/no-unescaped-entities */
export default function About() {
    return (
        <section id="about" className="mx-auto max-w-7xl px-6 py-32">
            <p className="text-sm tracking-[0.3em] text-violet-400">
                ABOUT ME
            </p>

            
            <div className="mt-6 grid gap-6 md:mt-12 md:grid-cols-2">                
                <Reveal direction="left">
                    <p className="mt-4 text-gray-300 leading-relaxed md:text-lg">
                        I'm a passionate developer with experience in creating web applications. I enjoy solving problems and learning new technologies.
                    </p>
                </Reveal>

                <Reveal direction="right">
                    <p className="mt-4 text-gray-300 leading-relaxed md:text-lg">
                    I'm continuously developing my skills and exploring new technologies and working on projects that challenge me to become a better developer.
                    </p>
                </Reveal>
                
            </div>

            {/* Additional Information */}
            <Reveal>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-8 mt-10">
                    <h3 className="text-xl font-semibold">What I Enjoy</h3>
                    <ul className="mt-6 space-y-4 text-gray-300 list-disc list-inside">
                        <li>Building responsive web applications</li>
                        <li>Creating clean and reusable components</li>
                        <li>Seeking new approaches to problems through code</li>
                    </ul>
                </div>
            </Reveal>
            
        </section>
    )
}