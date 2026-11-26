import { PageHeading } from "@/components/PageHeading";
import Link from "next/link";

const themes = ["Applied AI for Telecoms","NLP for Nigerian Languages","Computer Vision","AI Policy and Governance","AI Education and Skills","Data Infrastructure"];

export const metadata = { title:"Research" };
export default function ResearchPage() {
  return <><PageHeading eyebrow="Research" title="Research themes" description="Explore sample themes for AIDC research, collaboration and capacity building."/><section className="section"><div className="container grid-3">{themes.map((theme,i)=><article className="card card-body" key={theme}><span className="tag">THEME / PLACEHOLDER</span><h2 style={{ fontSize:20 }}>{theme}</h2><p>Short research theme summary pending confirmation.</p><Link className="btn btn-secondary" href={`/research/${i+1}`}>View theme →</Link></article>)}</div></section></>;
}
