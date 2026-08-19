import type { Metadata } from "next";
import { PageHero, PlaceholderNotice } from "@/components/ui";

export const metadata: Metadata = {
  title: "Donation Policy",
  description: "Donation processing and transparency information for Bricks Kiln Freedom Ministry’s official GoFundMe fundraiser.",
};

export default function DonationPolicyPage() {
  return <>
    <PageHero eyebrow="Giving policy" title="Donation policy" copy="Clear information about giving through the ministry’s official GoFundMe fundraiser." />
    <section className="section"><article className="legal-copy container">
      <PlaceholderNotice>Tax treatment and jurisdiction-specific language require official legal confirmation.</PlaceholderNotice>
      <h2>Official donation channel</h2><p>Bricks Kiln Freedom Ministry accepts online donations only through its official GoFundMe fundraiser at gofund.me/7a47f985d. This website does not directly collect card numbers, bank details, or other payment credentials.</p>
      <h2>Use of donations</h2><p>Donations are intended to support approved humanitarian programs and responsible operational needs. Exact allocation percentages will not be stated unless supported by audited figures.</p>
      <h2>Payments and security</h2><p>Payment processing, platform security, donor receipts, and transaction records are handled by GoFundMe under its applicable terms and policies.</p>
      <h2>Refunds and errors</h2><p>Refund or payment-error requests should follow GoFundMe’s applicable process. The ministry may assist with legitimate questions through its official contact channels once published.</p>
      <h2>Anonymous giving and privacy</h2><p>Donor visibility and anonymity options are managed through GoFundMe. Financial, legal, and platform requirements may still require certain information to be retained.</p>
      <h2>Policy date</h2><p>Last updated: 12 August 2026.</p>
    </article></section>
  </>;
}
