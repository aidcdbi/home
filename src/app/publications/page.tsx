import { PageHeading } from "@/components/PageHeading";
import { publications } from "@/lib/content";
export const metadata={title:"Publications"};
export default function PublicationsPage(){return <><PageHeading eyebrow="Publications and resources" title="Research publications" description="Sample publications pending content confirmation."/><section className="section"><div className="container">{publications.map(p=><article className="card" style={{marginBottom:16,padding:20}} key={p.slug}><span className="tag">{p.type}</span><h2 style={{fontSize:20}}>{p.title}</h2><p>{p.citation}</p><button className="btn btn-secondary" type="button">Copy citation</button></article>)}</div></section></>}
