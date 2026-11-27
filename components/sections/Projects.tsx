const projects = [
    {
        title: "Project Title 1",
        subject: "Subject 1",
        description: "Project description goes here.",
        skills: ["Skill 1", "Skill 2", "Skill 3"],
    },
    {
        title: "Project Title 2",
        subject: "Subject 2",
        description: "Project description goes here.",
        skills: ["Skill 1", "Skill 2", "Skill 3"],
    },
    {
        title: "Project Title 3",
        subject: "Subject 3",
        description: "Project description goes here.",
        skills: ["Skill 1", "Skill 2", "Skill 3"],
    }
]

export default function Projects() {
    return (
        <section id="work" className="mx-auto max-w-7xl">
          <p className="text-sm tracking-[0.3em] text-violet-400">Some of my work</p>

          <h2 className="mt-4 text-4xl font-semibold md:text-6xl">Projects that demonstrate my skills.</h2>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
                <article 
                    key={project.title}
                    className="border rounded-2xl border-white/10 bg-white/5 p-6 transition hover:border-violet-400"
                >
                    <div className="flex aspect-video items-center justify-center rounded-xl bg-gradient-to-br from-violet-400/10 to-slate-400/20">
                        <span className="text-3xl font-semibold">
                        {project.subject}
                        <span className="text-violet-400">.</span>
                        </span>
                    </div>

                    <h3 className="mt-4 text-2xl font-semibold">
                        {project.title}
                    </h3>
                    <p className="mt-3 text-gray-400">
                        {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mt-4">
                        {project.skills.map((skill) => (
                            <span
                                key={skill}
                                className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-300"
                            >
                                {skill}
                            </span>
                        ))}
                    </div>
                </article>
            ))}

          </div>
      </section>
    );
}