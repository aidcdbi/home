import { PageHeading } from "@/components/PageHeading";
import { ProjectCard } from "@/components/Card";
import { projects } from "@/lib/content";

export const metadata={title:"Projects"};
export default function ProjectsPage(){return <><PageHeading eyebrow="Projects" title="Research projects" description="A sample portfolio of applied AI projects."/><section className="section"><div className="container"><div className="project-filters" aria-label="Project filters"><button className="btn btn-primary">All themes</button><button className="btn btn-secondary">Ongoing</button><button className="btn btn-secondary">Pilot</button><button className="btn btn-secondary">Completed</button></div><div className="grid-3">{projects.map(p=><ProjectCard key={p.slug} project={p}/>)}</div></div></section><style>{`.project-filters{display:flex;flex-wrap:wrap;gap:.65rem;margin-bottom:1.5rem}.project-filters .btn{min-width:112px}@media(max-width:480px){.project-filters{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}.project-filters .btn{min-width:0;width:100%}}`}</style></>}
