"use client";

import { useEffect, useRef, useState } from "react";
import { socialAccounts, socialFeedItems, type SocialFeedItem, type SocialPlatform } from "@/lib/social-content";
import { assetPath } from "@/lib/paths";

type DisplayItem = SocialFeedItem | {
  id: string;
  platform: SocialPlatform;
  caption: string;
  verified: false;
  placeholder: true;
};

const placeholders: DisplayItem[] = [
  { id: "facebook-pending", platform: "Facebook", caption: "An approved Facebook update can be featured here.", verified: false, placeholder: true },
  { id: "instagram-pending", platform: "Instagram", caption: "An approved Instagram post can be featured here.", verified: false, placeholder: true },
  { id: "youtube-pending", platform: "YouTube", caption: "An approved YouTube update can be featured here.", verified: false, placeholder: true },
  { id: "tiktok-pending", platform: "TikTok", caption: "An approved short-form update can be featured here.", verified: false, placeholder: true },
];

const platformAbbreviations: Record<SocialPlatform, string> = {
  Facebook: "f",
  Instagram: "ig",
  YouTube: "▶",
  TikTok: "tt",
  X: "x",
};

function trustedEmbedUrl(value?: string) {
  if (!value) return null;
  try {
    const url = new URL(value);
    const trustedHosts = ["www.youtube.com", "www.youtube-nocookie.com", "www.facebook.com", "www.instagram.com"];
    return url.protocol === "https:" && trustedHosts.includes(url.hostname) ? url.toString() : null;
  } catch {
    return null;
  }
}

function SocialFeedCard({ item }: { item: DisplayItem }) {
  if ("placeholder" in item) {
    return <article className="social-card social-card-placeholder">
      <header className="social-card-header">
        <img src={assetPath("/foundation-logo.png")} alt="" aria-hidden="true" loading="lazy" />
        <div><h3>Care & Freedom Foundation</h3><p>{item.platform} · Official account pending</p></div>
      </header>
      <div className="social-placeholder-media"><span>{item.platform}</span><strong>Approved post<br />will appear here.</strong><small>CMS-ready social feed</small></div>
      <div className="social-card-copy"><p>{item.caption}</p></div>
      <footer className="social-card-footer"><span>Verification required before publishing</span><b aria-hidden="true">↗</b></footer>
    </article>;
  }

  const embedUrl = trustedEmbedUrl(item.embedUrl);
  const youtubeUrl = item.embedType === "youtube" && item.embedId
    ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(item.embedId)}`
    : null;
  const canOpen = item.verified && item.postUrl;

  return <article className="social-card">
    <header className="social-card-header">
      {item.profileImage ? <img src={item.profileImage} alt="" loading="lazy" /> : <span className={`social-platform-mark platform-${item.platform.toLowerCase()}`} aria-hidden="true">{platformAbbreviations[item.platform]}</span>}
      <div><h3>{item.profileName}</h3><p>{item.platform}{item.publishedAt ? ` · ${item.publishedAt}` : ""}</p></div>
      {canOpen && <a href={item.postUrl} target="_blank" rel="noreferrer" aria-label={`Open this ${item.platform} post`}>↗</a>}
    </header>
    <div className="social-card-media">
      {youtubeUrl ? <iframe src={youtubeUrl} title={`${item.profileName} YouTube post`} loading="lazy" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
        : embedUrl && item.embedType === "iframe" ? <iframe src={embedUrl} title={`${item.profileName} ${item.platform} post`} loading="lazy" allow="encrypted-media; picture-in-picture" />
        : item.previewImage ? <img src={item.previewImage} alt={item.previewAlt ?? "Social post preview"} loading="lazy" />
        : <div className="social-placeholder-media"><span>{item.platform}</span><strong>Media preview</strong></div>}
    </div>
    <div className="social-card-copy"><p>{item.caption}</p></div>
    <footer className="social-card-footer"><span>{item.publishedAt ?? "Official update"}</span>{canOpen ? <a href={item.postUrl} target="_blank" rel="noreferrer">{item.ctaLabel} <b aria-hidden="true">→</b></a> : <span>Link pending verification</span>}</footer>
  </article>;
}

export function SocialHighlightsSection() {
  const items: DisplayItem[] = socialFeedItems.length ? socialFeedItems : placeholders;
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [canPrevious, setCanPrevious] = useState(false);
  const [canNext, setCanNext] = useState(true);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const update = () => {
      const maximum = Math.max(0, track.scrollWidth - track.clientWidth);
      const current = Math.min(maximum, track.scrollLeft);
      setProgress(maximum ? current / maximum : 1);
      setCanPrevious(current > 4);
      setCanNext(current < maximum - 4);
    };
    update();
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { track.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, [items.length]);

  const move = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * track.clientWidth * .84, behavior: "smooth" });
  };

  return <section className="section social-highlights-section" aria-labelledby="social-highlights-title">
    <div className="container">
      <div className="section-heading align-center social-heading"><p className="eyebrow">Follow our journey</p><h2 id="social-highlights-title">Social Media Highlights</h2><p className="section-copy">Stay connected with our latest updates, community work, awareness posts, and important moments from verified official social media pages.</p></div>
      <div className="social-feed-frame">
        <button className="social-control social-control-previous" type="button" onClick={() => move(-1)} disabled={!canPrevious} aria-label="Show previous social posts">←</button>
        <div className="social-feed-track" ref={trackRef} tabIndex={0} aria-label="Social media highlights. Scroll horizontally to see more posts.">
          {items.map(item => <SocialFeedCard key={item.id} item={item} />)}
        </div>
        <button className="social-control social-control-next" type="button" onClick={() => move(1)} disabled={!canNext} aria-label="Show next social posts">→</button>
      </div>
      <div className="social-progress" aria-hidden="true"><span style={{ transform: `scaleX(${Math.max(.16, progress)})` }} /></div>
      <div className="social-cta-row">
        {socialAccounts.filter(account => account.verified).map(account => <a className="button button-primary" href={account.url} target="_blank" rel="noreferrer" key={account.platform}>{account.label}</a>)}
        {!socialAccounts.some(account => account.verified) && <span className="button social-cta-pending" aria-disabled="true">Official social links pending</span>}
      </div>
      {!socialFeedItems.length && <p className="social-integrity-note">This local preview contains no invented posts or accounts. Approved social content can be added through the curated feed data.</p>}
    </div>
  </section>;
}
