import { PageHeading } from "@/components/PageHeading";

export function generateStaticParams() { return Array.from({length:6},(_,i)=>({slug:String(i+1)})); }
export default async function ThemePage({ params }: { params:Promise<{slug:string}> }) {
  const {slug}=await params;
  return <><PageHeading eyebrow="Research theme" title={`Research theme ${slug}`} description="Placeholder page for a confirmed AIDC research theme."/><section className="section"><div className="container"><p className="placeholder">Theme summary, linked projects, publications and people must be supplied and approved before publication.</p></div></section></>;
}
