"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { programs, site } from "@/lib/content";
import { assetPath } from "@/lib/paths";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const current = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return <>
    <a className="skip-link" href="#main-content">Skip to main content</a>
    <div className="announcement"><div className="container announcement-inner"><p>Support education, healthcare, clean water, and pathways toward freedom.</p><a href={site.donationUrl} target="_blank" rel="noopener noreferrer">Donate now <span aria-hidden="true">→</span></a></div></div>
    <header className="site-header">
      <div className="container nav-shell">
        <Link className="brand" href="/" aria-label="Bricks Kiln Freedom Ministry home"><img className="brand-logo" src={assetPath("/foundation-logo.png")} alt="" aria-hidden="true" /><span><b>Bricks Kiln Freedom</b><small>Ministry</small></span></Link>
        <nav className="desktop-nav" aria-label="Primary navigation">
          <Link href="/about" aria-current={current("/about") ? "page" : undefined}>About</Link>
          <div className="nav-dropdown">
            <Link href="/programs" aria-current={current("/programs") ? "page" : undefined}>Our Work <span aria-hidden="true">⌄</span></Link>
            <div className="mega-menu"><div><p className="eyebrow">How we serve</p><h3>Care today. Opportunity tomorrow.</h3><p>Explore practical programs shaped around dignity, resilience, and long-term independence.</p><Link className="text-link" href="/programs">View all programs →</Link></div><ul>{programs.map((program) => <li key={program.slug}><Link href={`/programs/${program.slug}`}>{program.title}<span aria-hidden="true">↗</span></Link></li>)}</ul></div>
          </div>
          <Link href="/impact" aria-current={current("/impact") ? "page" : undefined}>Impact</Link><Link href="/stories" aria-current={current("/stories") ? "page" : undefined}>Stories</Link><Link href="/get-involved" aria-current={current("/get-involved") ? "page" : undefined}>Get Involved</Link><Link href="/contact" aria-current={current("/contact") ? "page" : undefined}>Contact</Link>
        </nav>
        <a className="button button-primary nav-donate" href={site.donationUrl} target="_blank" rel="noopener noreferrer">Donate Now</a>
        <button className="menu-button" type="button" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}><span>{open ? "Close" : "Menu"}</span><i aria-hidden="true" /></button>
      </div>
      {open && <div id="mobile-menu" className="mobile-menu is-open"><nav className="container" aria-label="Mobile navigation">
        <Link onClick={() => setOpen(false)} href="/about">About</Link><Link onClick={() => setOpen(false)} href="/programs">Our Work</Link>
        {programs.slice(0, 4).map((program) => <Link className="mobile-sub" onClick={() => setOpen(false)} key={program.slug} href={`/programs/${program.slug}`}>{program.title}</Link>)}
        <Link onClick={() => setOpen(false)} href="/impact">Impact</Link><Link onClick={() => setOpen(false)} href="/stories">Stories</Link><Link onClick={() => setOpen(false)} href="/get-involved">Get Involved</Link><Link onClick={() => setOpen(false)} href="/contact">Contact</Link>
        <a className="button button-primary" onClick={() => setOpen(false)} href={site.donationUrl} target="_blank" rel="noopener noreferrer">Donate Now</a>
      </nav></div>}
    </header>
  </>;
}
