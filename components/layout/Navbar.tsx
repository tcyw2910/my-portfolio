export default function Navbar() {
    return (
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-7">
        <a href="#" className="text-xl font-bold tracking-tight">
          Terence Wong<span className="text-violet-400">.</span>
        </a>

        <div className="hidden items-center gap-8 text-sm md:flex">
          <a href="#work" className="hover:text-violet-400">Work</a>
          <a href="#about" className="hover:text-violet-400">About</a>
          <a href="#skills" className="hover:text-violet-400">Skills</a>
          <a href="#contact" className="hover:text-violet-400">Contact</a>
        </div>

        <a href="#contact" className="hover:text-violet-400">
          Let&apos;s talk ↗
        </a>
      </nav>
    );
}