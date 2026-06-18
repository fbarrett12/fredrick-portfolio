import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="absolute left-0 top-0 z-20 w-full px-8 py-6">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <Link href="/" className="text-2xl font-bold text-white">
          FB
        </Link>

        <div className="hidden items-center gap-8 text-sm font-semibold text-white md:flex">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="/resume.pdf" target="_blank">Resume</a>
          <a href="https://github.com/fbarrett12" target="_blank">
            GitHub
          </a>
          <a 
            href="https://www.linkedin.com/in/fredrick-barrett/" target="_blank"
          >   
            LinkedIn
          </a>
          <a
            href="mailto:f.barrett12@gmail.com"
            className="rounded-lg border border-red-400 px-5 py-3 text-red-100 hover:bg-red-500/20"
          >
            Let&apos;s Connect
          </a>
        </div>
      </div>
    </nav>
  );
}