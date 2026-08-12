import Link from "next/link";
import type { ReactNode } from "react";
import { site, type Program } from "@/lib/content";

export function SectionHeading({ eyebrow, title, copy, light = false, align = "left" }: { eyebrow: string; title: string; copy?: string; light?: boolean; align?: "left" | "center" }) {
  return <div className={`section-heading ${light ? "section-heading-light" : ""} align-${align}`}><p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{copy && <p className="section-copy">{copy}</p>}</div>;
}

export function ProgramCard({ program, featured = false }: { program: Program; featured?: boolean }) {
  return <article className={`program-card ${featured ? "program-card-featured" : ""}`}>
    <Link className="card-image" href={`/programs/${program.slug}`}><img src={program.image} alt={program.imageAlt} loading="lazy" /></Link>
    <div className="card-body"><p className="eyebrow">{program.eyebrow}</p><h3><Link href={`/programs/${program.slug}`}>{program.title}</Link></h3><p>{program.summary}</p><Link className="text-link" href={`/programs/${program.slug}`}>Learn more <span aria-hidden="true">→</span></Link></div>
  </article>;
}

export function PageHero({ eyebrow, title, copy, image, imageAlt, children }: { eyebrow: string; title: string; copy: string; image?: string; imageAlt?: string; children?: ReactNode }) {
  return <section className={`page-hero ${image ? "page-hero-image" : ""}`}><div className="container page-hero-grid"><div><p className="eyebrow eyebrow-light">{eyebrow}</p><h1>{title}</h1><p>{copy}</p>{children}</div>{image && <div className="page-hero-media"><img src={image} alt={imageAlt || ""} /></div>}</div></section>;
}

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return <nav className="breadcrumbs container" aria-label="Breadcrumb"><ol>{items.map((item, index) => <li key={item.label}>{item.href ? <Link href={item.href}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}{index < items.length - 1 && <b aria-hidden="true">/</b>}</li>)}</ol></nav>;
}

export function DonationCta({ title = "Your support can help a family move forward.", copy = "Help extend education, healthcare, clean water, skills, and practical support to people facing hardship." }: { title?: string; copy?: string }) {
  return <section className="donation-cta"><div className="container donation-cta-inner"><div><p className="eyebrow eyebrow-light">Compassion in action</p><h2>{title}</h2><p>{copy}</p></div><div className="cta-actions"><a className="button button-sand" href={site.donationUrl} target="_blank" rel="noopener noreferrer">Donate on GoFundMe</a><Link className="button button-ghost-light" href="/get-involved">Other ways to help</Link></div></div></section>;
}

export function PlaceholderNotice({ children }: { children: ReactNode }) {
  return <div className="placeholder-notice"><span aria-hidden="true">i</span><p>{children}</p></div>;
}
