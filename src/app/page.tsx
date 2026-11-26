import Link from "next/link";
import { ArrowRight, BriefcaseBusiness, GraduationCap, Landmark, Network } from "lucide-react";
import { ProjectCard } from "@/components/Card";
import { ScrollReveal } from "@/components/ScrollReveal";
import { news, projects } from "@/lib/content";

const focus = [
  { title:"Applied AI", detail:"Telecoms and public-sector applications", href:"/research", Icon:Network },
  { title:"Nigerian Languages", detail:"NLP and speech technology", href:"/research", Icon:GraduationCap },
  { title:"AI Policy", detail:"Governance and responsible adoption", href:"/research", Icon:Landmark },
  { title:"AI Education", detail:"Skills, training and research", href:"/training", Icon:BriefcaseBusiness },
];

export default function Home() {
  return (
    <>
      <section className="navy-band hero">
        <div className="container hero-inner">
          <p className="eyebrow">Digital Bridge Institute <span aria-hidden="true">·</span> Abuja</p>
          <h1 className="hero-title">Research and capacity for responsible AI in Nigeria</h1>
          <p className="hero-copy">AIDC advances applied research, public understanding and institutional capability across telecoms, education and digital governance.</p>
          <p className="placeholder" style={{ color:"#edf2ff", maxWidth:560 }}>Programme and institutional details are placeholders until approved by DBI.</p>
          <div className="hero-actions">
            <Link className="btn btn-white" href="/projects">Explore projects <ArrowRight size={17}/></Link>
            <Link className="btn btn-outline" href="/partnerships">Partner with us</Link>
          </div>
          <div className="hero-footnote"><span className="hero-pulse" aria-hidden="true"/> Applied research <span>·</span> Capacity building <span>·</span> Responsible innovation</div>
        </div>
      </section>

      <section className="section" aria-labelledby="focus-heading">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Areas of focus</p>
            <h2 id="focus-heading">Applied research with institutional purpose</h2>
            <p>Research themes designed to connect emerging technology with Nigeria’s real-world priorities.</p>
          </div>
          <ScrollReveal className="grid-4">
            {focus.map(({title,detail,href,Icon},i)=>(
              <Link key={title} href={href} className="card focus-card" style={{"--stagger":`${i*65}ms`} as React.CSSProperties}>
                <span className="focus-icon"><Icon size={22} strokeWidth={1.8}/></span>
                <h3>{title}</h3>
                <p>{detail}</p>
                <span className="card-link">Explore area <ArrowRight size={15}/></span>
              </Link>
            ))}
          </ScrollReveal>
        </div>
      </section>

      <section className="section section-grey" aria-labelledby="projects-heading">
        <div className="container">
          <div className="section-heading-row">
            <div className="section-heading">
              <p className="eyebrow">Featured work</p>
              <h2 id="projects-heading">Research in progress</h2>
              <p>Illustrative projects shown as placeholders pending confirmation.</p>
            </div>
            <Link className="text-link" href="/projects">View all projects <ArrowRight size={16}/></Link>
          </div>
          <ScrollReveal className="grid-3">{projects.map(project=><ProjectCard key={project.slug} project={project}/>)}</ScrollReveal>
        </div>
      </section>

      <section className="navy-band stats-band" aria-label="Centre metrics">
        <ScrollReveal className="container stats-grid">
          {[["00","Active projects"],["00","Publications"],["00","Research partners"],["00","Team members"]].map(([number,label])=>(
            <div className="stat-item" key={label}><strong className="stats-number">{number}</strong><div className="stats-label">{label}</div></div>
          ))}
        </ScrollReveal>
      </section>

      <section className="section" aria-labelledby="news-heading">
        <div className="container">
          <div className="section-heading-row">
            <div className="section-heading">
              <p className="eyebrow">From the centre</p>
              <h2 id="news-heading">News and events</h2>
              <p>Updates and events will appear here as they are confirmed.</p>
            </div>
            <Link className="text-link" href="/news">All updates <ArrowRight size={16}/></Link>
          </div>
          <ScrollReveal className="grid-3">
            {news.map((post,i)=>(
              <article className="card news-card" key={post.slug}>
                <div className="photo-placeholder" style={{"--stagger":`${i*65}ms`} as React.CSSProperties}><span>Image placeholder</span></div>
                <div className="card-body">
                  <div className="news-meta"><span className="tag">{post.category}</span><time>{post.date}</time></div>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <Link className="card-link" href={`/news/${post.slug}`}>Read update <ArrowRight size={15}/></Link>
                </div>
              </article>
            ))}
          </ScrollReveal>
        </div>
      </section>

      <section className="section section-grey partner-section">
        <div className="container partner-inner">
          <div>
            <p className="eyebrow">Standards and collaboration</p>
            <h2>Built on trust and strong partnerships</h2>
            <p className="placeholder">Partner names and approved logo assets are placeholders.</p>
          </div>
          <ScrollReveal className="partner-logos" aria-label="Standards placeholders">
            <span>ISO <strong>9001:2015</strong></span><span>ISO <strong>27001:2022</strong></span><span>ISO <strong>17024:2012</strong></span>
          </ScrollReveal>
        </div>
      </section>

      <section className="navy-band cta-band">
        <div className="container cta-inner">
          <div><p className="eyebrow">Collaboration</p><h2>Partner with the AI Development Centre</h2><p>Bring your research questions, expertise and ideas to the table.</p></div>
          <Link className="btn btn-white" href="/partnerships">Start a conversation <ArrowRight size={17}/></Link>
        </div>
      </section>
      <style>{`
        .hero-footnote{display:flex;align-items:center;gap:.55rem;margin-top:3rem;color:#dce5fa;font-size:.82rem}
        .hero{isolation:isolate}
        .hero::after{content:"";position:absolute;z-index:-1;top:8%;right:-8%;width:min(48vw,620px);aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,rgba(161,187,241,.18),rgba(161,187,241,.04) 42%,transparent 70%);filter:blur(12px);pointer-events:none;animation:hero-drift 16s ease-in-out infinite alternate}
        @keyframes hero-drift{from{transform:translate3d(0,-2%,0) scale(.96);opacity:.7}to{transform:translate3d(-4%,3%,0) scale(1.06);opacity:1}}
        .hero-pulse{width:7px;height:7px;border-radius:50%;background:#a9c2ff;box-shadow:0 0 0 5px rgba(169,194,255,.13)}
        .focus-icon{display:grid;place-items:center;width:44px;height:44px;border-radius:12px;background:linear-gradient(145deg,#eef2fa,#e3e9f4);color:#284382}
        .focus-card:hover .focus-icon{transform:translateY(-2px) rotate(-4deg);background:linear-gradient(145deg,#e1e9f8,#d4def0)}
        .focus-icon{transition:transform .22s ease,background .22s ease}
        .focus-card p{margin-bottom:1.1rem;color:#596477;font-size:.94rem;line-height:1.55}
        .card-link,.text-link{display:inline-flex;align-items:center;gap:.45rem;color:#284382;font-size:.9rem;font-weight:700}
        .card-link svg,.text-link svg{transition:transform .18s ease}
        a:hover .card-link svg,.text-link:hover svg{transform:translateX(4px)}
        .section-heading-row{display:flex;align-items:flex-end;justify-content:space-between;gap:2rem;margin-bottom:1.65rem}
        .section-heading-row .section-heading{margin:0}
        .text-link{white-space:nowrap;margin-bottom:.3rem}
        .stats-band{position:relative}
        .stat-item{position:relative}
        .stat-item+.stat-item::before{content:"";position:absolute;left:-.5rem;top:10%;height:80%;width:1px;background:rgba(255,255,255,.2)}
        .news-card .photo-placeholder{height:190px}
        .news-meta{display:flex;align-items:center;justify-content:space-between;gap:.7rem;margin-bottom:.9rem}
        .news-meta time{color:#697386;font-size:.78rem}
        .news-card h3{margin-bottom:.55rem}
        .news-card p{font-size:.92rem}
        .partner-inner{display:grid;grid-template-columns:1fr 1.15fr;align-items:center;gap:3rem}
        .partner-inner h2{max-width:440px}
        .partner-logos{display:grid;grid-template-columns:repeat(3,1fr);align-items:center;gap:1rem}
        .partner-logos span{display:grid;gap:.15rem;justify-items:center;padding:1.15rem .5rem;border:1px solid #e0e4eb;border-radius:10px;background:rgba(255,255,255,.72);color:#647084;font-size:.75rem;letter-spacing:.08em}
        .partner-logos strong{color:#284382;font-size:.87rem;letter-spacing:0}
        .cta-band{padding:3rem 0}
        .cta-inner{display:flex;align-items:center;justify-content:space-between;gap:2rem}
        .cta-inner h2{margin-bottom:.45rem}
        .cta-inner p:last-child{margin:0;color:#e3eafa}
        @media(max-width:700px){.hero-footnote{flex-wrap:wrap;margin-top:2rem}.section-heading-row{align-items:flex-start;flex-direction:column;gap:.5rem}.section-heading-row .section-heading{margin-bottom:.5rem}.partner-inner{grid-template-columns:1fr;gap:1.5rem}.partner-logos{gap:.5rem}.partner-logos span{padding:.8rem .35rem;font-size:.67rem}.partner-logos strong{font-size:.76rem}.cta-inner{align-items:flex-start;flex-direction:column}.stat-item+.stat-item::before{display:none}}
        @media(prefers-reduced-motion:reduce){.hero::after{animation:none}.focus-card:hover .focus-icon{transform:none}}
      `}</style>
    </>
  );
}
