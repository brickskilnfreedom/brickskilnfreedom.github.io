import Link from "next/link";
import { programs, site } from "@/lib/content";
import { NewsletterForm } from "./forms";
import { assetPath } from "@/lib/paths";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="newsletter-band">
        <div className="container newsletter-grid">
          <div><p className="eyebrow eyebrow-light">Stay connected</p><h2>Follow the mission as it grows.</h2><p>Receive thoughtful program updates once official communications are connected.</p></div>
          <NewsletterForm />
        </div>
      </div>
      <div className="container footer-grid">
        <div className="footer-intro">
          <Link className="brand brand-light" href="/">
            <img className="brand-logo" src={assetPath("/foundation-logo.png")} alt="" aria-hidden="true" />
            <span><b>Care & Freedom</b><small>Foundation</small></span>
          </Link>
          <p>{site.shortMission}</p>
          <p className="footer-motto">Serving vulnerable communities with dignity, compassion, and hope.</p>
        </div>
        <div><h3>Explore</h3><Link href="/about">About</Link><Link href="/programs">Programs</Link><Link href="/impact">Impact</Link><Link href="/stories">Stories</Link><Link href="/transparency">Transparency</Link></div>
        <div><h3>Programs</h3>{programs.slice(0, 6).map(p => <Link key={p.slug} href={`/programs/${p.slug}`}>{p.title}</Link>)}</div>
        <div><h3>Take part</h3><Link href="/donate">Donate</Link><Link href="/volunteer">Volunteer</Link><Link href="/partner">Partner with us</Link><Link href="/contact">Contact</Link><p className="contact-placeholder">{site.placeholders.email}<br />{site.placeholders.phone}<br />{site.placeholders.address}</p></div>
      </div>
      <div className="container footer-bottom"><p>© {new Date().getFullYear()} Care & Freedom Foundation. All rights reserved.</p><div><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/donation-policy">Donation Policy</Link></div></div>
    </footer>
  );
}
