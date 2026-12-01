import Reveal from "../ui/Reveal";

const skills = [
    {
        category: "Frontend",
        skills: ["HTML", "CSS", "JavaScript", "TypeScript"]
    },
    {
        category: "Frameworks & Libraries",
        skills: ["React", "Next.js", "Tailwind CSS"]
    },
    {
        category: "Tools",
        skills: ["Git", "GitHub", "VS Code"]
    }
] 

export default function Skills() {
    return (
        <section id="skills" className="mx-auto max-w-7xl px-6 py-32 text-center">
            <p className="text-sm tracking-[0.3em] text-violet-400">
                SKILLS
            </p>

            <div className="grid gap-8 md:grid-cols-3 mt-12">
                
                {skills.map((skill, index) => (
                    <Reveal key={skill.category} delay={index * 0.2}>
                        <div>
                            <h3 className="text-xl font-semibold">
                                {skill.category}
                            </h3>

                            <div className="flex flex-wrap gap-2 mt-4 justify-center">
                                {skill.skills.map((item) => (
                                    <span
                                        key={item}
                                        className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-gray-300"
                                    >
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </Reveal>
                    
                ))}
            </div>
        </section>
    )
}