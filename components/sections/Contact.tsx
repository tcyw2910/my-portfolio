import {  Mail } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";

export default function Contact() {
    return (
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
            <a href="https://github.com/tcyw2910" target="_blank" rel="noopener noreferrer" aria-label="GitHub Profile">
              <SiGithub />
            </a>
            <a href="https://www.linkedin.com/in/terence-wong-aaab87117/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Profile">
              <FaLinkedin />
            </a>
          </div>
      </section>
    )
}