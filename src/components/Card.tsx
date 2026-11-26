import Link from "next/link";

export function ProjectCard({ project }: { project: (typeof import("@/lib/content").projects)[number] }) {
  return (
    <article className="card project-card">
      <div className="project-art"><span>PROJECT / PLACEHOLDER</span></div>
      <div className="card-body"><span className="tag">{project.theme}</span><h3>{project.title}</h3><p>{project.summary}</p><Link className="card-link" href={`/projects/${project.slug}`}>View project <span aria-hidden="true">→</span></Link></div>
      <style>{`
        .project-card .project-art{height:170px;display:grid;place-items:center;overflow:hidden;color:#eaf0ff;font-family:var(--font-roboto-mono),monospace;font-size:.72rem;letter-spacing:.14em;background:radial-gradient(circle at 75% 30%,rgba(139,167,225,.45),transparent 30%),linear-gradient(135deg,#101d3c,#284382 62%,#4767a5)}
        .project-card .project-art span{padding:.45rem .7rem;border:1px solid rgba(255,255,255,.25);border-radius:5px;background:rgba(255,255,255,.06)}
        .project-card .card-body h3{margin:1rem 0 .55rem}
        .project-card .card-body p{min-height:4.5rem;font-size:.92rem}
      `}</style>
    </article>
  );
}
