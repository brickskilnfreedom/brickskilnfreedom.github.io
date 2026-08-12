import type { Metadata } from "next";
import { GalleryGrid } from "@/components/GalleryGrid";
import { PageHero, PlaceholderNotice, SectionHeading } from "@/components/ui";

export const metadata: Metadata = { title: "Gallery", description: "A dignity-first gallery architecture for approved Care & Freedom Foundation photography." };
export default function GalleryPage(){return <><PageHero eyebrow="Gallery" title="Service, community, and hope—seen with dignity." copy="A selection of program photographs organized without invented names, personal histories, or beneficiary claims."/><section className="section"><div className="container"><SectionHeading eyebrow="Program photography" title="People first, always" copy="Captions describe only what can be seen and the relevant program area. Personal identities and sensitive details are withheld."/><GalleryGrid/><PlaceholderNotice>Public use of photography involving children or vulnerable people requires the foundation to maintain appropriate permission and safeguarding records.</PlaceholderNotice></div></section></>}
