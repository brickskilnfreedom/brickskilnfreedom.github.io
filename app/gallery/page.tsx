import type { Metadata } from "next";
import { GalleryGrid } from "@/components/GalleryGrid";
import { PageHero, PlaceholderNotice, SectionHeading } from "@/components/ui";

export const metadata: Metadata = { title: "Gallery", description: "A dignity-first gallery architecture for approved Care & Freedom Foundation photography." };
export default function GalleryPage(){return <><PageHero eyebrow="Gallery" title="Service, community, and hope—seen with dignity." copy="This gallery currently uses editorial development imagery to establish the visual system. Official program media should replace it after consent and approval."/><section className="section"><div className="container"><SectionHeading eyebrow="Development image library" title="A respectful visual language" copy="Images involving children or vulnerable people must have appropriate permission before public use."/><GalleryGrid/><PlaceholderNotice>Current photographs are development imagery, not documented Care & Freedom Foundation projects or beneficiaries.</PlaceholderNotice></div></section></>}
