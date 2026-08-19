import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, PlaceholderNotice, SectionHeading } from "@/components/ui";

export const metadata: Metadata = { title: "Trust & Transparency", description: "Governance, registration, reporting, safeguarding, and donation transparency for Bricks Kiln Freedom Ministry." };
const records=[
  {title:"Legal registration",status:"Not yet published",copy:"An official registration record is required before legal status or a registration number is stated."},
  {title:"Board & leadership",status:"Not yet published",copy:"Approved governance roles and leadership profiles have not been supplied for publication."},
  {title:"Financial reports",status:"Not yet published",copy:"No approved audited or financial report is currently available on this website."},
  {title:"Annual reports",status:"Not yet published",copy:"No approved annual report is currently available on this website."},
  {title:"Safeguarding",status:"Not yet published",copy:"A formally approved public safeguarding policy has not been supplied."},
  {title:"Project reporting",status:"Not yet published",copy:"Verified project reports will be added with reporting periods and source notes."},
  {title:"Donation policy",status:"Available",copy:"The public policy explains the website’s GoFundMe-only donation process."},
  {title:"Official contact",status:"Not yet published",copy:"No verified public email address, phone number, or office address has been supplied."},
  {title:"Complaints process",status:"Not yet published",copy:"An approved feedback and complaints procedure has not been supplied."},
];
export default function TransparencyPage(){return <><PageHero eyebrow="Trust & transparency" title="Credibility is built by showing the work." copy="This center states what is available and what is not, so missing records are never replaced with fabricated data."/><section className="section"><div className="container"><SectionHeading eyebrow="Accountability center" title="Records and policies"/><div className="transparency-grid">{records.map(({title,status,copy},i)=><article className="transparency-card" key={title}><span>{String(i+1).padStart(2,"0")}</span><p className={`status-pill ${status==="Available"?"status-available":""}`}>{status}</p><h3>{title}</h3><p>{copy}</p>{title==="Donation policy"&&<Link className="text-link" href="/donation-policy">Read policy →</Link>}</article>)}</div><PlaceholderNotice>Unpublished records are clearly identified and will be added only after official verification and approval.</PlaceholderNotice></div></section><section className="quote-band"><div className="container"><blockquote>Transparency is not a slogan. It is the practice of making claims only when evidence can support them.</blockquote></div></section></>}
