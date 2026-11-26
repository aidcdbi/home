import { PageHeading } from "@/components/PageHeading";
import { news } from "@/lib/content";
export function generateStaticParams(){return news.map(p=>({slug:p.slug}))}
export default async function NewsDetail({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const post=news.find(p=>p.slug===slug)!;return <><PageHeading eyebrow="News / Sample" title={post.title} description={post.excerpt}/><article className="section"><div className="container" style={{maxWidth:820}}><p className="placeholder">This article is sample content. Confirm its date, author, category and body before publication.</p></div></article></>}
