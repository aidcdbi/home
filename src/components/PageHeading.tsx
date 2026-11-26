import Link from "next/link";

export function PageHeading({ eyebrow, title, description }: { eyebrow:string; title:string; description:string }) {
  return <section className="navy-band"><div className="container" style={{ padding:"52px 0" }}><nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/" style={{ color:"#e4e9f4" }}>Home</Link><span aria-hidden="true">/</span><span>{title}</span></nav><p className="eyebrow">{eyebrow}</p><h1 style={{ margin:"8px 0" }}>{title}</h1><p style={{ maxWidth:720, color:"#e4e9f4", fontSize:18 }}>{description}</p></div></section>;
}
