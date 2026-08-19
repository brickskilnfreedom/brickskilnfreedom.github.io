import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, SectionHeading } from "@/components/ui";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Donate",
  description: "Support Bricks Kiln Freedom Ministry through its official GoFundMe fundraiser.",
};

export default function DonatePage() {
  return <>
    <PageHero eyebrow="Donate" title="Give with compassion. Give through GoFundMe." copy="Bricks Kiln Freedom Ministry accepts online donations only through its official GoFundMe fundraiser. We do not collect payment or banking details on this website.">
      <div className="hero-actions"><a className="button button-sand" href={site.donationUrl} target="_blank" rel="noopener noreferrer">Continue to GoFundMe</a></div>
    </PageHero>
    <section className="section"><div className="container content-grid"><div><SectionHeading eyebrow="Official donation channel" title="One secure place to give" copy="All Donate buttons on this website lead to the same official GoFundMe fundraiser." /></div><div><p>Donation amounts, payment processing, receipts, refunds, and donor information are handled on GoFundMe according to its platform terms and policies.</p><p>Please verify that the destination address begins with <strong>gofund.me/7a47f985d</strong> before completing your contribution.</p><a className="button button-primary" href={site.donationUrl} target="_blank" rel="noopener noreferrer">Open Official GoFundMe</a></div></div></section>
    <section className="band"><div className="container content-grid"><div><SectionHeading eyebrow="Donation transparency" title="Clear and consistent giving" /></div><div><p>This website does not offer direct card payments, bank transfers, cryptocurrency, or any alternative donation gateway.</p><Link className="text-link" href="/donation-policy">Read the donation policy →</Link></div></div></section>
  </>;
}
