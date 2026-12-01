import ProjectCard from "../ui/ProjectCard";
import Reveal from "../ui/Reveal";

const projects = [
    {
        title: "Project Title 1",
        subject: "Subject 1",
        description: "Project description goes here.",
        skills: ["Skill 1", "Skill 2", "Skill 3"],
        githubUrl: "https://github.com/yourusername/project",
        liveUrl: "https://your-project.vercel.app",
    },
    {
        title: "Project Title 2",
        subject: "Subject 2",
        description: "Project description goes here.",
        skills: ["Skill 1", "Skill 2", "Skill 3"],
        githubUrl: "https://github.com/yourusername/project",
        liveUrl: "https://your-project.vercel.app",
    },
    {
        title: "Project Title 3",
        subject: "Subject 3",
        description: "Project description goes here.",
        skills: ["Skill 1", "Skill 2", "Skill 3"],
        githubUrl: "https://github.com/yourusername/project",
        liveUrl: "https://your-project.vercel.app",
    }
]

export default function Projects() {
    return (
        <section id="work" className="mx-auto max-w-7xl px-6 py-32">
            <Reveal>
                <p className="text-sm tracking-[0.3em] text-violet-400">Some of my work</p>

                <h2 className="mt-4 text-4xl font-semibold md:text-6xl">Projects that demonstrate my skills.</h2>
            </Reveal>
          

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {projects.map((project, index) => (
                    <ProjectCard 
                        key={project.title}
                        {...project}
                        index={index}
                    />
                ))}

            </div>
      </section>
    );
}