import Image from "next/image";
import Navbar from "@/components/Navbar";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#080b0f] text-white">
      <section className="relative min-h-screen overflow-hidden">
        <Navbar />

        <Image
          src="/images/fredrick-hero.jpg"
          alt="Fredrick Barrett"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/35 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080b0f] via-transparent to-transparent" />

        <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-8 pt-24">
          <div className="max-w-xl">
            <h1 className="mb-4 text-6xl font-bold tracking-tight md:text-7xl">
              Fredrick <br /> Barrett
            </h1>

            <p className="mb-8 text-sm font-bold uppercase tracking-widest text-red-400">
              Software Engineer · Builder · Problem Solver
            </p>

            <p className="mb-8 max-w-md text-lg leading-8 text-white/80">
              I build products that solve real problems. I love clean design,
              thoughtful architecture, and turning ideas into impact.
            </p>

            <a
              href="#about"
              className="inline-flex rounded-lg border border-red-400 px-6 py-3 font-semibold text-red-100 hover:bg-red-500/20"
            >
              Learn more about me →
            </a>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-8 py-20">
        <div className="grid gap-10 md:grid-cols-[250px_1fr]">
          <div>
            <h2 className="text-3xl font-bold">About Me</h2>
            <div className="mt-4 h-0.5 w-16 bg-red-500" />
          </div>

          <div className="max-w-3xl space-y-6 text-lg leading-8 text-white/70">
            <p>
              I&apos;m a software engineer who enjoys building useful products,
              solving meaningful problems, and working across the full stack.
              My background includes Rails, React, TypeScript, APIs, cloud
              infrastructure, DevOps, and production support.
            </p>

            <p>
              I care about clean code, strong architecture, thoughtful user
              experiences, and measurable impact. Right now, I&apos;m building
              portfolio projects in public while continuing to level up as an
              engineer.
            </p>
          </div>
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-7xl px-8 pb-20">
        <div className="mb-10">
          <h2 className="text-4xl font-bold">Featured Projects</h2>
          <div className="mt-4 h-0.5 w-16 bg-red-500" />
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </section>

      <footer
        id="contact"
        className="mx-auto max-w-7xl border-t border-white/10 px-8 py-10 text-sm text-white/50"
      >
        © 2026 Fredrick Barrett. All rights reserved. Built with Next.js, TypeScript, and Tailwind.
      </footer>
    </main>
  );
}