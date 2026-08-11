"use client";

import Link from "next/link";
import { useState } from "react";
import { programs } from "@/lib/content";
import { assetPath } from "@/lib/paths";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <div className="announcement">
        <div className="container announcement-inner">
          <p>Support education, healthcare, clean water, and pathways toward freedom.</p>
          <Link href="/donate">Donate now <span aria-hidden="true">→</span></Link>
        </div>
      </div>
      <header className="site-header">
        <div className="container nav-shell">
          <Link className="brand" href="/" aria-label="Care and Freedom Foundation home">
            <img className="brand-logo" src={assetPath("/foundation-logo.png")} alt="" aria-hidden="true" />
            <span><b>Care & Freedom</b><small>Foundation</small></span>
          </Link>
          <nav className="desktop-nav" aria-label="Primary navigation">
            <Link href="/about">About</Link>
            <div className="nav-dropdown">
              <Link href="/programs">Our Work <span aria-hidden="true">⌄</span></Link>
              <div className="mega-menu">
                <div>
                  <p className="eyebrow">How we serve</p>
                  <h3>Care today. Opportunity tomorrow.</h3>
                  <p>Explore practical programs shaped around dignity, resilience, and long-term independence.</p>
                  <Link className="text-link" href="/programs">View all programs →</Link>
                </div>
                <ul>
                  {programs.map((program) => (
                    <li key={program.slug}><Link href={`/programs/${program.slug}`}>{program.title}<span aria-hidden="true">↗</span></Link></li>
                  ))}
                </ul>
              </div>
            </div>
            <Link href="/impact">Impact</Link>
            <Link href="/stories">Stories</Link>
            <Link href="/get-involved">Get Involved</Link>
            <Link href="/contact">Contact</Link>
          </nav>
          <Link className="button button-primary nav-donate" href="/donate">Donate Now</Link>
          <button className="menu-button" type="button" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
            <span>{open ? "Close" : "Menu"}</span><i aria-hidden="true" />
          </button>
        </div>
        <div id="mobile-menu" className={`mobile-menu ${open ? "is-open" : ""}`}>
          <nav className="container" aria-label="Mobile navigation">
            <Link onClick={() => setOpen(false)} href="/about">About</Link>
            <Link onClick={() => setOpen(false)} href="/programs">Our Work</Link>
            {programs.slice(0, 4).map((p) => <Link className="mobile-sub" onClick={() => setOpen(false)} key={p.slug} href={`/programs/${p.slug}`}>{p.title}</Link>)}
            <Link onClick={() => setOpen(false)} href="/impact">Impact</Link>
            <Link onClick={() => setOpen(false)} href="/stories">Stories</Link>
            <Link onClick={() => setOpen(false)} href="/get-involved">Get Involved</Link>
            <Link onClick={() => setOpen(false)} href="/contact">Contact</Link>
            <Link className="button button-primary" onClick={() => setOpen(false)} href="/donate">Donate Now</Link>
          </nav>
        </div>
      </header>
    </>
  );
}
