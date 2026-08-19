"use client";

import { useEffect, useRef, useState } from "react";
import { socialAccounts, socialFeedItems, type SocialFeedItem, type SocialPlatform } from "@/lib/social-content";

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

function SocialFeedCard({ item }: { item: SocialFeedItem }) {
  const embedUrl = trustedEmbedUrl(item.embedUrl);
  const youtubeUrl = item.embedType === "youtube" && item.embedId
    ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(item.embedId)}`
    : null;

  return <article className="social-card">
    <header className="social-card-header">
      {item.profileImage ? <img src={item.profileImage} alt="" loading="lazy" /> : <span className={`social-platform-mark platform-${item.platform.toLowerCase()}`} aria-hidden="true">{platformAbbreviations[item.platform]}</span>}
      <div><h3>{item.profileName}</h3><p>{item.platform}{item.publishedAt ? ` · ${item.publishedAt}` : ""}</p></div>
      <a href={item.postUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open this ${item.platform} post`}>↗</a>
    </header>
    <div className="social-card-media">
      {youtubeUrl ? <iframe src={youtubeUrl} title={`${item.profileName} YouTube post`} loading="lazy" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
        : embedUrl && item.embedType === "iframe" ? <iframe src={embedUrl} title={`${item.profileName} ${item.platform} post`} loading="lazy" allow="encrypted-media; picture-in-picture" />
        : item.previewImage ? <img src={item.previewImage} alt={item.previewAlt ?? "Social post preview"} loading="lazy" />
        : null}
    </div>
    <div className="social-card-copy"><p>{item.caption}</p></div>
    <footer className="social-card-footer"><span>{item.publishedAt ?? "Official update"}</span><a href={item.postUrl} target="_blank" rel="noopener noreferrer">{item.ctaLabel} <b aria-hidden="true">→</b></a></footer>
  </article>;
}

function SocialHighlightsContent({ items }: { items: SocialFeedItem[] }) {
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

  const accounts = socialAccounts.filter(account => account.verified && account.url);
  return <section className="section social-highlights-section" aria-labelledby="social-highlights-title">
    <div className="container">
      <div className="section-heading align-center social-heading"><p className="eyebrow">Follow our journey</p><h2 id="social-highlights-title">Social Media Highlights</h2><p className="section-copy">Approved updates from verified Bricks Kiln Freedom Ministry accounts.</p></div>
      <div className="social-feed-frame">
        <button className="social-control social-control-previous" type="button" onClick={() => move(-1)} disabled={!canPrevious} aria-label="Show previous social posts">←</button>
        <div className="social-feed-track" ref={trackRef} role="region" aria-label="Social media highlights" aria-live="polite">
          {items.map(item => <SocialFeedCard key={item.id} item={item} />)}
        </div>
        <button className="social-control social-control-next" type="button" onClick={() => move(1)} disabled={!canNext} aria-label="Show next social posts">→</button>
      </div>
      <div className="social-progress" aria-hidden="true"><span style={{ transform: `scaleX(${Math.max(.16, progress)})` }} /></div>
      {accounts.length > 0 && <div className="social-cta-row">{accounts.map(account => <a className="button button-primary" href={account.url} target="_blank" rel="noopener noreferrer" key={account.platform}>{account.label}</a>)}</div>}
    </div>
  </section>;
}

export function SocialHighlightsSection() {
  const verifiedItems = socialFeedItems.filter(item => item.verified && item.postUrl);
  if (verifiedItems.length === 0) return null;
  return <SocialHighlightsContent items={verifiedItems} />;
}
