import Link from "next/link";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-about"><strong className="footer-mark">AIDC</strong><p>Technology, Innovation, Education</p><p className="placeholder">DBI and AIDC official logos are placeholders; replace them with approved brand assets.</p></div>
          <div><strong>Quick links</strong><nav aria-label="Footer" className="footer-links"><Link href="/about">About</Link><Link href="/contact">Contact</Link><Link href="/privacy">Privacy Policy</Link><Link href="/news">News & Events</Link></nav></div>
          <div><strong>Be Updated!</strong><form action="/api/newsletter" method="post" className="newsletter-form"><label htmlFor="newsletter-email">Email address</label><input id="newsletter-email" name="email" type="email" required placeholder="name@example.com"/><button className="btn btn-white" type="submit">Subscribe <span aria-hidden="true">→</span></button></form></div>
        </div>
        <div className="footer-meta"><span>#8 P.O.W. Mafemi Crescent, Utako, Abuja, Nigeria</span><a href="mailto:info@dbi.edu.ng">info@dbi.edu.ng</a><span>8am–5pm Mon–Fri</span></div>
        <p className="footer-copyright">© {new Date().getFullYear()} Digital Bridge Institute. Campuses: Lagos | Kano | Yola.</p>
      </div>
      <style>{`
        .site-footer{background:linear-gradient(125deg,#142650 0%,#284382 62%,#20376e 100%);color:#fff;padding:3.5rem 0 1.5rem}
        .footer-grid{display:grid;grid-template-columns:1.35fr .8fr 1fr;gap:2.5rem;align-items:start}
        .footer-grid>div{min-width:0}
        .footer-mark{display:inline-block;margin-bottom:.3rem;font-size:1.45rem;letter-spacing:-.04em}
        .footer-about>p:first-of-type{margin-bottom:.75rem;color:#e5eafa}
        .footer-about .placeholder{max-width:360px;color:#e5eafa;font-size:.84rem}
        .footer-links{display:grid;gap:.45rem;margin-top:.85rem;font-size:.91rem}
        .footer-links a,.footer-meta a{color:#e5eafa;transition:color .18s ease}
        .footer-links a:hover,.footer-meta a:hover{color:#fff;text-decoration:underline;text-underline-offset:3px}
        .newsletter-form{display:grid;gap:.55rem;margin-top:.85rem}
        .newsletter-form label{font-size:.87rem}
        .newsletter-form input{width:100%;min-width:0;min-height:46px;border:1px solid rgba(255,255,255,.55);border-radius:8px;padding:0 .8rem;background:#fff;color:#14181f}
        .newsletter-form .btn{justify-self:start}
        .footer-meta{display:flex;justify-content:space-between;flex-wrap:wrap;gap:.75rem 1rem;margin-top:2.5rem;padding-top:1.15rem;border-top:1px solid rgba(255,255,255,.23);font-size:.82rem}
        .footer-copyright{margin:1rem 0 0;color:#e5eafa;font-size:.8rem}
        @media(max-width:760px){.footer-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:2rem}.footer-about{grid-column:1/-1}}
        @media(max-width:480px){.site-footer{padding-top:2.8rem}.footer-grid{grid-template-columns:1fr;gap:1.5rem}.footer-about{grid-column:auto}.footer-meta{flex-direction:column;margin-top:1.75rem}}
      `}</style>
    </footer>
  );
}
