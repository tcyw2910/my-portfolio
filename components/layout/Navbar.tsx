import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="z-10 top-14 left-1/2 -translate-x-1/2 fixed flex items-center gap-5 px-6 py-4 rounded-full bg-black/60 backdrop-blur-md border text-white border-zinc-800">
          <a href="#" className="text-xl font-bold tracking-tight">
            Terence Wong<span className="text-violet-400">.</span>
          </a>

          <div className="hidden items-center gap-8 text-sm md:flex">
            <Link href="#work" className="hover:text-violet-400 transition-colors">
              <span>Work</span>
            </Link>
            <Link href="#about" className="hover:text-violet-400 transition-colors">
              <span>About</span>
            </Link>
            <Link href="#skills" className="hover:text-violet-400 transition-colors">
              <span>Skills</span>
            </Link>
            <Link href="#contact" className="hover:text-violet-400 transition-colors">
              <span>Contact</span>
            </Link>
          </div>

          <a href="#contact" className="hover:text-violet-400 transition-colors">
            Let&apos;s talk ↗
          </a>
        </nav>
    );
}