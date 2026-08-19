import type { Metadata } from "next";
import { DonationCta, PageHero, ProgramCard, SectionHeading } from "@/components/ui";
import { programs } from "@/lib/content";

export const metadata: Metadata = { title: "Our Programs", description: "Explore Bricks Kiln Freedom Ministry programs across freedom, education, healthcare, clean water, livelihoods, and humanitarian support." };

export default function ProgramsPage() {
  return <><PageHero eyebrow="What we do" title="Practical care. Sustainable pathways." copy="Our program framework responds to immediate hardship while creating room for education, health, skills, livelihood, and greater independence." />
    <section className="section programs-section"><div className="container"><SectionHeading eyebrow="Eight connected areas" title="How we serve" copy="Program delivery, locations, and capacity will be reported as verified information becomes available. The descriptions below express intended areas of work, not unsupported claims of completed activity." /><div className="program-grid">{programs.map((p,i)=><ProgramCard key={p.slug} program={p} featured={i===0 || i===5} />)}</div></div></section>
    <section className="section"><div className="container content-grid"><div><SectionHeading eyebrow="Our operating principle" title="Support should protect dignity" /></div><div><ol className="number-list"><li>Listen to the person and understand the situation.</li><li>Review need using responsible, privacy-conscious processes.</li><li>Match support to available resources and program capacity.</li><li>Protect children, women, and vulnerable adults through safeguarding practice.</li><li>Report outcomes only when evidence is verified and consent is in place.</li></ol></div></div></section><DonationCta /></>;
}
