"use client";

import { useEffect, useRef, useState } from "react";
import { galleryItems } from "@/lib/content";

export function GalleryGrid() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const categories = ["All", ...Array.from(new Set(galleryItems.map(item => item[2])))];
  const visible = galleryItems.map((item, index) => ({ item, index })).filter(({ item }) => filter === "All" || item[2] === filter);

  useEffect(() => {
    if (selected === null) return;
    closeButtonRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      triggerRef.current?.focus();
    };
  }, [selected]);

  const open = (index: number, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger;
    setSelected(index);
  };

  return <>
    <div className="filter-row" role="group" aria-label="Filter gallery by category">{categories.map(category => <button type="button" key={category} className={filter === category ? "active" : ""} aria-pressed={filter === category} onClick={() => setFilter(category)}>{category}</button>)}</div>
    <div className="gallery-grid">{visible.map(({ item, index }) => <button type="button" className="gallery-item" key={item[0]} onClick={(event) => open(index, event.currentTarget)} aria-label={`Open image: ${item[1]}`}><img src={item[0]} alt={item[1]} loading="lazy" /><span>{item[2]} <b aria-hidden="true">＋</b></span></button>)}</div>
    {selected !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Gallery image"><button ref={closeButtonRef} type="button" className="lightbox-close" onClick={() => setSelected(null)} aria-label="Close image">Close ×</button><img src={galleryItems[selected][0]} alt={galleryItems[selected][1]} /><p>{galleryItems[selected][2]}</p></div>}
  </>;
}
