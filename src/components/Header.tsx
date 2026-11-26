"use client";

import { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, Search, X } from "lucide-react";
import Link from "next/link";

const nav = [
  ["About", "/about"], ["Research", "/research"], ["Projects", "/projects"],
  ["Publications", "/publications"], ["Team", "/team"], ["Partnerships", "/partnerships"],
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="header-main container">
        <Link href="/" aria-label="AIDC home" className="brand">
          <span className="brand-mark">AIDC</span>
          <span className="brand-name">AI Development Centre<br/><small>Digital Bridge Institute</small></span>
        </Link>
        <nav aria-label="Primary" className="desktop-nav">
          {nav.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
          <Link href="/contact" className="btn btn-primary header-contact">Contact</Link>
        </nav>
        <div className="header-tools">
          <Dialog.Root>
            <Dialog.Trigger asChild><button className="icon-button" aria-label="Open search"><Search size={19}/></button></Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="dialog-overlay"/>
              <Dialog.Content className="search-dialog">
                <Dialog.Title className="search-title">Search AIDC</Dialog.Title>
                <form action="/research" className="search-form">
                  <label htmlFor="site-search" className="visually-hidden">Search</label>
                  <input id="site-search" name="q" placeholder="Research, projects, publications..." />
                  <button className="btn btn-primary" type="submit">Search</button>
                </form>
                <Dialog.Close asChild><button className="dialog-close" aria-label="Close search"><X size={20}/></button></Dialog.Close>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
          <Dialog.Root>
            <Dialog.Trigger asChild><button className="icon-button mobile-menu" aria-label="Open navigation"><Menu size={22}/></button></Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="dialog-overlay"/>
              <Dialog.Content className="mobile-drawer">
                <div className="drawer-heading"><Dialog.Title>Explore AIDC</Dialog.Title><Dialog.Close asChild><button className="icon-button" aria-label="Close navigation"><X size={20}/></button></Dialog.Close></div>
                <nav aria-label="Mobile" className="drawer-nav">
                  {nav.concat([["News & Events","/news"],["Training","/training"],["Contact","/contact"]]).map(([label, href]) => <Link key={href} href={href}>{label}<span aria-hidden="true">→</span></Link>)}
                </nav>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
      <div className="action-strip">
        <div className="container action-strip-inner">
          <strong>What do you want to do?</strong>
          <Link href="/research">Explore research <span aria-hidden="true">→</span></Link>
          <span className="action-divider" aria-hidden="true"/>
          <Link href="/partnerships">Partner with us <span aria-hidden="true">→</span></Link>
          <span className="action-divider" aria-hidden="true"/>
          <Link href="/publications">Read publications <span aria-hidden="true">→</span></Link>
        </div>
      </div>
      <style>{`
        .site-header{position:sticky;top:0;z-index:50;background:rgba(255,255,255,.96);backdrop-filter:blur(14px);border-bottom:1px solid #e8ebf1;transition:box-shadow .22s ease}
        .site-header.is-scrolled{box-shadow:0 6px 24px rgba(20,35,68,.09)}
        .header-main{min-height:76px;display:flex;align-items:center;justify-content:space-between;gap:1.5rem;transition:min-height .22s ease}
        .is-scrolled .header-main{min-height:64px}
        .brand{display:flex;align-items:center;gap:.7rem;flex-shrink:0}
        .brand-mark{display:grid;place-items:center;width:44px;height:44px;border-radius:11px;background:linear-gradient(145deg,#284382,#1b2d5a);color:#fff;font-size:15px;font-weight:900;letter-spacing:-.05em;box-shadow:0 5px 12px rgba(40,67,130,.2)}
        .brand-name{font-size:.84rem;font-weight:700;line-height:1.25;color:#1b2d5a}
        .brand-name small{font-size:.72rem;font-weight:400;color:#647084}
        .desktop-nav{display:flex;align-items:center;justify-content:flex-end;gap:clamp(.65rem,1.55vw,1.4rem)}
        .desktop-nav>a:not(.btn){position:relative;padding:.55rem 0;color:#333d4e;font-size:.88rem;font-weight:500;white-space:nowrap;transition:color .18s ease}
        .desktop-nav>a:not(.btn)::after{content:"";position:absolute;left:0;right:100%;bottom:.3rem;height:2px;background:#f50103;transition:right .2s ease}
        .desktop-nav>a:not(.btn):hover{color:#284382}
        .desktop-nav>a:not(.btn):hover::after{right:0}
        .header-contact{min-height:42px;padding:.65rem 1rem}
        .header-tools{display:flex;align-items:center;gap:.25rem}
        .icon-button{display:grid;place-items:center;width:42px;height:42px;border:0;border-radius:8px;background:transparent;color:#284382;cursor:pointer;transition:background .18s ease,transform .18s ease}
        .icon-button:hover{background:#f0f3f9;transform:translateY(-1px)}
        .mobile-menu{display:none}
        .action-strip{background:linear-gradient(90deg,#f7f8fb,#f0f3f9);border-top:1px solid #f0f2f6}
        .action-strip-inner{min-height:42px;display:flex;align-items:center;gap:1rem;overflow:auto;white-space:nowrap;font-size:.84rem}
        .action-strip-inner strong{color:#29364d;font-weight:700}
        .action-strip-inner a{color:#284382;font-weight:600;transition:color .16s ease}
        .action-strip-inner a:hover{color:#f50103}
        .action-strip-inner a span{display:inline-block;margin-left:.15rem;transition:transform .18s ease}
        .action-strip-inner a:hover span{transform:translateX(3px)}
        .action-divider{width:3px;height:3px;flex:none;border-radius:50%;background:#a6afbf}
        .dialog-overlay{position:fixed;inset:0;z-index:60;background:rgba(12,24,51,.52);backdrop-filter:blur(3px);animation:fade-in .18s ease both}
        .search-dialog{position:fixed;z-index:61;top:14%;left:50%;transform:translateX(-50%);width:min(600px,calc(100% - 2rem));padding:1.6rem;border:1px solid #e6e9ef;border-radius:14px;background:#fff;box-shadow:0 24px 80px rgba(10,20,45,.24);animation:enter-up .22s ease both}
        .search-title{margin:0 0 1rem;color:#1b2d5a;font-size:1.3rem}
        .search-form{display:flex;gap:.65rem}
        .search-form input{flex:1;min-width:0;min-height:48px;padding:0 .9rem;border:1px solid #d7dce6;border-radius:8px;color:#14181f}
        .search-form input:focus{border-color:#4a66a8;outline:3px solid #e4e9f4}
        .dialog-close{position:absolute;top:.8rem;right:.8rem}
        .mobile-drawer{position:fixed;z-index:61;inset:0 0 0 auto;width:min(380px,90vw);padding:1.25rem;background:#fff;box-shadow:-20px 0 60px rgba(10,20,45,.15);animation:drawer-in .24s var(--ease-out) both}
        .drawer-heading{display:flex;align-items:center;justify-content:space-between;padding-bottom:1rem;border-bottom:1px solid #e8ebf1}
        .drawer-heading h2{margin:0;font-size:1.2rem;color:#1b2d5a}
        .drawer-nav{display:grid;margin-top:.7rem}
        .drawer-nav a{display:flex;justify-content:space-between;align-items:center;padding:.85rem .3rem;border-bottom:1px solid #edf0f5;color:#2f3b4e;font-weight:500}
        .drawer-nav a span{color:#4a66a8;transition:transform .18s ease}
        .drawer-nav a:hover span{transform:translateX(4px)}
        .visually-hidden{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
        @keyframes fade-in{from{opacity:0}to{opacity:1}}
        @keyframes drawer-in{from{opacity:.6;transform:translateX(18px)}to{opacity:1;transform:translateX(0)}}
        @media(max-width:1100px){.desktop-nav{gap:.7rem}.desktop-nav>a:not(.btn){font-size:.82rem}}
        @media(max-width:900px){.desktop-nav{display:none}.mobile-menu{display:grid}.header-main{min-height:66px}.is-scrolled .header-main{min-height:60px}}
        @media(max-width:600px){.action-strip-inner{gap:.5rem;min-height:40px;font-size:.72rem;scrollbar-width:none}.action-strip-inner::-webkit-scrollbar{display:none}.action-strip-inner strong{display:none}.action-strip-inner a span,.action-divider{display:none}.brand-name{font-size:.8rem}.search-dialog{top:8%;padding:1.25rem}.search-form{flex-wrap:wrap}.search-form input{flex-basis:100%}}
        @media(prefers-reduced-motion:reduce){.site-header,.header-main,.icon-button,.desktop-nav>a,.action-strip-inner a,.dialog-overlay,.search-dialog,.mobile-drawer,.drawer-nav a span{animation:none!important;transition:none!important}}
      `}</style>
    </header>
  );
}
