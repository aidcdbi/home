import Link from "next/link";
export default function NotFound(){return <section className="navy-band" style={{minHeight:"60vh",display:"grid",placeItems:"center",textAlign:"center"}}><div className="container"><p className="eyebrow">404</p><h1>Page not found</h1><p>The requested page does not exist.</p><Link className="btn btn-white" href="/">Return home</Link></div></section>}
