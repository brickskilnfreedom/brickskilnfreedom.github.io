import type { Metadata } from "next";
import Link from "next/link";
import { DonationCta, PageHero, SectionHeading } from "@/components/ui";

export const metadata: Metadata = { title: "Get Involved", description: "Donate, volunteer, partner, fundraise, or contribute skills to Care & Freedom Foundation." };
const ways=[[
"Donate","Support approved humanitarian programs through one-time or monthly giving.","/donate"],["Volunteer","Offer professional skills, time, outreach, or practical service.","/volunteer"],["Church partnership","Build a thoughtful relationship around service and responsible giving.","/partner"],["Corporate partnership","Collaborate through funding, expertise, equipment, or employee engagement.","/partner"],["Sponsor a project","Discuss education, water, medical, or livelihood program support.","/partner"],["Fundraise","Invite your community to support a verified foundation priority.","/contact"]];
export default function GetInvolvedPage(){return <><PageHero eyebrow="Get involved" title="Turn compassion into responsible action." copy="Give, volunteer, partner, or bring your community together around practical care and sustainable opportunity."/><section className="section"><div className="container"><SectionHeading eyebrow="Ways to take part" title="Choose the role that fits you"/><div className="band-grid">{ways.map(([t,c,h],i)=><article className="info-card" key={t}><p className="eyebrow">0{i+1}</p><h3>{t}</h3><p>{c}</p><Link className="text-link" href={h}>Learn more →</Link></article>)}</div></div></section><DonationCta/></>}
