"use client";

import { useState } from "react";
import { galleryItems } from "@/lib/content";

export function GalleryGrid() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<number | null>(null);
  const categories = ["All", ...Array.from(new Set(galleryItems.map(i => i[2])))];
  const visible = galleryItems.map((item, index) => ({ item, index })).filter(({ item }) => filter === "All" || item[2] === filter);
  return <>
    <div className="filter-row" role="group" aria-label="Filter gallery by category">{categories.map(category => <button key={category} className={filter === category ? "active" : ""} onClick={() => setFilter(category)}>{category}</button>)}</div>
    <div className="gallery-grid">{visible.map(({ item, index }) => <button className="gallery-item" key={item[0]} onClick={() => setSelected(index)}><img src={item[0]} alt={item[1]} loading="lazy" /><span>{item[2]} <b aria-hidden="true">＋</b></span></button>)}</div>
    {selected !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Gallery image"><button className="lightbox-close" onClick={() => setSelected(null)} aria-label="Close image">Close ×</button><img src={galleryItems[selected][0]} alt={galleryItems[selected][1]} /><p>{galleryItems[selected][2]}</p></div>}
  </>;
}
