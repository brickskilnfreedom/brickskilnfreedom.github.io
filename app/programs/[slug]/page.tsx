import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs, DonationCta, PageHero, PlaceholderNotice, ProgramCard, SectionHeading } from "@/components/ui";
import { programs } from "@/lib/content";

export function generateStaticParams() {
  return programs.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const program = programs.find((item) => item.slug === slug);
  if (!program) return {};
  const metadataBase = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000");
  const imageUrl = new URL(program.image, `${metadataBase.origin}/`).toString();
  return {
    title: program.title,
    description: program.summary,
    openGraph: { title: program.title, description: program.summary, images: [{ url: imageUrl, alt: program.imageAlt }] },
    twitter: { card: "summary_large_image", title: program.title, description: program.summary, images: [imageUrl] },
  };
}

export default async function ProgramPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const program = programs.find((item) => item.slug === slug);
  if (!program) notFound();
  const related = programs.filter((item) => item.slug !== slug).slice(0, 3);

  return <>
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Programs", href: "/programs" }, { label: program.title }]} />
    <PageHero eyebrow={program.eyebrow} title={program.headline} copy={program.summary} image={program.image} imageAlt={program.imageAlt} />

    <section className="section"><div className="container content-grid"><div className="sticky-content"><SectionHeading eyebrow="The challenge" title="Why this work matters" /><p className="lead-copy">We describe hardship without defining people by it.</p></div><div><p>{program.challenge}</p><p>Our role is to respond carefully, respect each person’s agency, and avoid promises beyond available resources. Program eligibility and delivery should be based on verified need, responsible review, and capacity.</p><PlaceholderNotice>Verified locations, project totals, partner names, and case-level outcomes will be added only after official approval.</PlaceholderNotice></div></div></section>

    <section className="band"><div className="container content-grid"><div><SectionHeading eyebrow="Our response" title="Care that creates room to move forward" copy={program.supports} /></div><div><ol className="number-list">{program.response.map((item) => <li key={item}>{item}</li>)}</ol></div></div></section>

    {slug === "women-empowerment" && <section className="section pathways-section"><div className="container"><SectionHeading eyebrow="A practical pathway" title="From learning to earning" align="center" /><div className="pathway-line">{["Learn", "Practice", "Receive equipment", "Start earning"].map((step, index) => <div key={step}><span>{index + 1}</span><h3>{step}</h3>{index < 3 && <b aria-hidden="true">→</b>}</div>)}</div></div></section>}

    {slug === "widows-orphans" && <section className="quote-band"><div className="container"><blockquote>“Religion that God our Father accepts as pure and faultless is this: to look after orphans and widows in their distress…”<cite>James 1:27</cite></blockquote></div></section>}

    {program.gallery && program.gallery.length > 0 && <section className="section program-photo-section"><div className="container"><SectionHeading eyebrow="Program gallery" title={`${program.title} in pictures`} copy="Photographs are presented without personal names or unverified beneficiary stories." /><div className="program-photo-grid">{program.gallery.map((photo, index) => <figure className="program-photo" key={photo.src}><img src={photo.src} alt={photo.alt} loading="lazy" /><figcaption><span>{String(index + 1).padStart(2, "0")}</span>{photo.alt}</figcaption></figure>)}</div></div></section>}

    <section className="section impact-preview"><div className="container"><SectionHeading eyebrow="Evidence & stories" title="How this program will be reported" copy="Program photographs are presented without invented identities or personal stories. Results will be published only after documentation and approval." /><div className="impact-grid reporting-grid">{[["01","Document the activity","Record what was delivered, when, where, and through which approved process."],["02","Protect people","Use the minimum personal information needed and apply a dignity-first review to media and stories."],["03","Explain the result","Separate activities from outcomes and publish limitations beside any claim."]].map(([n,title,copy]) => <div key={title}><strong>{n}</strong><p>{title}</p><small>{copy}</small></div>)}</div></div></section>

    <section className="section"><div className="container"><SectionHeading eyebrow="Continue exploring" title="Related programs" /><div className="related-grid">{related.map((item) => <ProgramCard key={item.slug} program={item} />)}</div></div></section>
    <DonationCta title={program.cta} copy={program.summary} />
  </>;
}
