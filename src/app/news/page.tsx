import { PageHeading } from "@/components/PageHeading";
import Link from "next/link";
import { news } from "@/lib/content";
export const metadata={title:"News and events"};
export default function NewsPage(){return <><PageHeading eyebrow="News and events" title="Centre updates" description="News and event notices marked as sample content."/><section className="section"><div className="container grid-3">{news.map(post=><article className="card" key={post.slug}><div style={{height:180,background:"#dcdcdc",display:"grid",placeItems:"center"}}>Image placeholder</div><div className="card-body"><span className="tag">{post.category}</span><h2 style={{fontSize:20}}>{post.title}</h2><p>{post.excerpt}</p><small>{post.date}</small><br/><Link href={`/news/${post.slug}`} className="btn btn-secondary" style={{marginTop:12}}>Read update →</Link></div></article>)}</div></section></>}
