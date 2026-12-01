"use client";

import { motion } from "motion/react";

type ProjectCardProps = {
    title: string;
    subject: string;
    description: string;
    skills: string[];
    githubUrl: string;
    liveUrl: string;
    index: number;
}

export default function ProjectCard({ title, subject, description, skills, githubUrl, liveUrl, index}: ProjectCardProps) {
    return (
        <motion.article
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true , amount: 0.2 }}
            transition={{ duration: 0.5, delay: index * 0.2 }} 
            className="rounded-2xl border border-white/10 bg-white/5 p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-400/50 hover:bg-white/[0.07]"
        >
            <div className="flex aspect-video items-center justify-center rounded-xl bg-gradient-to-br from-violet-400/10 to-slate-400/20">
                <span className="text-3xl font-semibold">
                {subject}
                <span className="text-violet-400">.</span>
                </span>
            </div>

            <h3 className="mt-4 text-2xl font-semibold">
                {title}
            </h3>
            <p className="mt-3 text-gray-400">
                {description}
            </p>

            <div className="flex flex-wrap gap-2 mt-4">
                {skills.map((skill) => (
                    <span
                        key={skill}
                        className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-300"
                    >
                        {skill}
                    </span>
                ))}
            </div>

            <div className="flex gap-4 mt-6">
                <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-violet-400 hover:text-violet-300"
                >
                    GitHub ↗
                </a>

                <a
                    href={liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-violet-400 hover:text-violet-300"
                >
                    Live Demo ↗
                </a>
            </div>
        </motion.article>
    )
}