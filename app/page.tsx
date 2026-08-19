import type { Metadata } from "next";
import Link from "next/link";
import { DonationCta, ProgramCard, SectionHeading } from "@/components/ui";
import { images, programs, site } from "@/lib/content";
import { SocialHighlightsSection } from "@/components/SocialHighlightsSection";

export const metadata: Metadata = {
  title: "Restoring Dignity. Creating Opportunity. Bringing Freedom.",
  description: "Bricks Kiln Freedom Ministry supports vulnerable families through education, healthcare, clean water, livelihood opportunities, and compassionate humanitarian care.",
};

export default function Home() {
  return <>
    <section className="home-hero">
      <div className="hero-image"><img src={images.hero} alt="Children and community members gathered near a brick kiln" /></div>
      <div className="hero-overlay" />
      <div className="container hero-content">
        <p className="eyebrow eyebrow-light">Care. Dignity. Hope. Freedom.</p>
        <h1><span>Restoring Dignity.</span><span>Creating Opportunity.</span><span>Bringing Freedom.</span></h1>
        <p>{site.shortMission}</p>
        <div className="hero-actions"><a className="button button-sand" href={site.donationUrl} target="_blank" rel="noopener noreferrer">Donate on GoFundMe</a><Link className="button button-ghost-light" href="/programs">Explore Our Work</Link><Link className="hero-text-link" href="/volunteer">Become a volunteer <span aria-hidden="true">↗</span></Link></div>
      </div>
      <div className="hero-caption"><span>01</span><p>Dignity-first humanitarian care<br />for stronger, more independent futures.</p></div>
    </section>

    <section className="trust-strip"><div className="container trust-grid">{[["01","Community focused"],["02","Dignity-first support"],["03","Sustainable pathways"],["04","Transparent giving"]].map(([n,label]) => <div key={label}><span>{n}</span><p>{label}</p></div>)}</div></section>

    <section className="section intro-section"><div className="container intro-grid">
      <div><SectionHeading eyebrow="Why we exist" title="Care that goes beyond immediate relief" /><p className="lead-copy">Lasting change grows when compassionate support is paired with real opportunities to build a more independent future.</p><p>From helping children access education to walking alongside families affected by exploitation, our work is intended to meet urgent needs while strengthening health, skills, livelihoods, and freedom.</p><Link className="button button-outline" href="/about">Learn About Our Mission</Link></div>
      <div className="editorial-media"><img src={images.community} alt="A community visit among rows of drying bricks" loading="lazy" /><span className="media-note">Care today<br /><b>Opportunity tomorrow</b></span></div>
    </div></section>

    <section className="section programs-section"><div className="container">
      <SectionHeading eyebrow="Our programs" title="How we serve" copy="Every community faces different challenges. Our programs respond with practical care while focusing on long-term dignity, opportunity, and independence." />
      <div className="program-grid">{programs.map((program, i) => <ProgramCard key={program.slug} program={program} featured={i === 0 || i === 5} />)}</div>
      <div className="section-link"><Link className="button button-outline" href="/programs">Explore all programs</Link></div>
    </div></section>

    <section className="feature-section feature-dark"><div className="container feature-grid">
      <div className="feature-media"><img src={programs[0].image} alt={programs[0].imageAlt} loading="lazy" /><span>Freedom begins<br />with opportunity.</span></div>
      <div><p className="eyebrow eyebrow-light">A central cause</p><h2>Breaking the cycle of bonded labour</h2><p>For families living and working around brick kilns, poverty and debt can create cycles that are difficult to escape. Our approach brings immediate care together with education, skills, and responsible pathways toward greater independence.</p><div className="response-grid">{[["Immediate support","Food, healthcare, education, and emergency assistance."],["Skills & livelihood","Practical routes toward alternative sources of income."],["Education","Helping children remain in school and widen future choices."],["Long-term independence","Reducing dependence through opportunity and capability."]].map(([title,copy],i)=><div key={title}><span>0{i+1}</span><h3>{title}</h3><p>{copy}</p></div>)}</div><Link className="button button-sand" href="/programs/brick-kiln-workers">Learn about the initiative</Link></div>
    </div></section>

    <section className="section faith-section"><div className="container faith-grid">
      <div><p className="eyebrow">Faith in action</p><blockquote>“Religion that God our Father accepts as pure and faultless is this: to look after orphans and widows in their distress…”<cite>James 1:27</cite></blockquote></div>
      <div><h2>Standing with widows and orphans</h2><p>Our Christian inspiration calls us to serve people in need with compassion, humility, and love. Support is offered with dignity and without exclusion based on background.</p><ul className="tick-list"><li>Family and food assistance</li><li>Children’s education</li><li>Healthcare and emergency care</li><li>Skills and livelihood support</li></ul><Link className="text-link" href="/programs/widows-orphans">Support a family →</Link></div>
    </div></section>

    <section className="section pathways-section"><div className="container"><SectionHeading eyebrow="Opportunity in practice" title="Skills that create independence" align="center" copy="Sewing and vocational programs aim to equip women and girls with practical skills that can grow into reliable, dignified income." /><div className="pathway-line">{["Learn","Practice","Receive equipment","Start earning"].map((step,i)=><div key={step}><span>{i+1}</span><h3>{step}</h3>{i<3 && <b aria-hidden="true">→</b>}</div>)}</div><div className="section-link"><Link className="button button-primary" href="/programs/women-empowerment">Support a sewing center</Link></div></div></section>

    <section className="split-causes"><article><img src={images.water} alt="A child beside a water channel at a brick kiln worksite" loading="lazy" /><div><p className="eyebrow eyebrow-light">Clean water</p><h2>Clean water changes everything</h2><p>Safer water protects health, supports education, and strengthens entire communities.</p><Link href="/programs/clean-water">Help provide clean water →</Link></div></article><article><img src={images.medical} alt="A community health awareness meeting" loading="lazy" /><div><p className="eyebrow eyebrow-light">Medical support</p><h2>Healthcare should not be out of reach</h2><p>Support is considered according to available resources, verified need, and individual circumstances.</p><Link href="/programs/medical-assistance">Support medical care →</Link></div></article></section>

    <section className="section impact-preview"><div className="container"><SectionHeading eyebrow="Evidence with integrity" title="Impact should be verified, not invented" copy="Until approved evidence is available, the public website explains its reporting standard instead of displaying fabricated totals." /><div className="impact-grid reporting-grid">{[["01","Evidence","Keep supporting records for every result."],["02","Privacy","Report progress without exposing people to harm."],["03","Context","Publish definitions, periods, and limitations beside each figure."]].map(([n,title,copy])=><div key={title}><strong>{n}</strong><p>{title}</p><small>{copy}</small></div>)}</div><div className="section-link"><Link className="button button-outline" href="/impact">View our impact approach</Link></div></div></section>

    <section className="section stories-preview"><div className="container"><SectionHeading eyebrow="Stories of hope" title="Human stories, shared with care" copy="No personal story is published without reviewed material and appropriate permission." /><div className="story-empty"><div className="story-empty-mark">“</div><div><h3>People come before content.</h3><p>Every future story must preserve privacy, agency, context, and dignity—without sensationalizing hardship.</p><Link className="text-link" href="/stories">Read our storytelling principles →</Link></div></div></div></section>

    <SocialHighlightsSection />

    <section className="section involve-preview"><div className="container"><SectionHeading eyebrow="Take part" title="There is more than one way to care" align="center" /><div className="involve-grid"><article><span>01</span><h3>Donate</h3><p>Help fund approved humanitarian programs through our official GoFundMe.</p><a href={site.donationUrl} target="_blank" rel="noopener noreferrer">Donate on GoFundMe →</a></article>{[["02","Volunteer","Offer your time, skills, and compassion.","/volunteer","Become a volunteer"],["03","Partner","Collaborate as a church, business, or organization.","/partner","Partner with us"]].map(([n,title,copy,href,cta])=><article key={title}><span>{n}</span><h3>{title}</h3><p>{copy}</p><Link href={href}>{cta} →</Link></article>)}</div></div></section>
    <DonationCta title="Your support can change a family’s future" />
  </>;
}
