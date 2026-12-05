import { Mail } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import Reveal from "../ui/Reveal";

export default function Contact() {
    return (
        <section id="contact" className="mx-auto max-w-7xl px-6 py-32 text-center">
			<Reveal>
				<p className="text-sm tracking-[0.3em] text-violet-400">
				HAVE A PROJECT IN MIND?
				</p>
			
				<h2 className="mt-4 text-4xl font-semibold md:text-6xl">
				Let&apos;s build something together!
			</h2>
			</Reveal>
			
			<Reveal delay={0.2}>
				<a
					href="mailto:tcyw2910@gmail.com"
					className="inline-flex items-center gap-2 rounded-full bg-violet-500 px-7 py-4 mt-8 font-medium transition hover:bg-violet-400"
				>
					<Mail size={18} />
					Contact me
				</a>
			</Reveal>
			
			<Reveal delay={0.4}>
				<div className="mt-20 flex justify-center gap-6 text-gray-300">
					<a href="https://github.com/tcyw2910" target="_blank" rel="noopener noreferrer" aria-label="GitHub Profile">
						<SiGithub />
					</a>
					<a href="https://www.linkedin.com/in/terence-wong-aaab87117/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Profile">
						<FaLinkedin />
					</a>
				</div>
			</Reveal>
			
      </section>
    )
}