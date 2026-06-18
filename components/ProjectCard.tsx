type ProjectCardProps = {
  title: string;
  status: string;
  description: string;
  href?: string;
  github?: string;
};

export default function ProjectCard({
  title,
  status,
  description,
  href,
  github,
}: ProjectCardProps) {
  return (
    <article className="rounded-xl border border-white/10 bg-white/[0.03] p-6 shadow-2xl transition hover:-translate-y-1 hover:border-red-400/50">
      <div className="mb-6 flex items-center justify-between gap-4">
        <h3 className="text-xl font-bold text-white">{title}</h3>

        <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-white/70">
          {status}
        </span>
      </div>

      <p className="mb-8 leading-7 text-white/60">{description}</p>

      <div className="flex gap-6 text-sm font-semibold text-white">
        {href ? (
          <a href={href} target="_blank" rel="noopener noreferrer"className="hover:text-red-400">
            Live Site →
          </a>
        ) : (
          <span className="text-white/50">Coming Soon</span>
        )}

        {github && (
          <a href={github} target="_blank" className="hover:text-red-400">
            GitHub →
          </a>
        )}
      </div>
    </article>
  );
}