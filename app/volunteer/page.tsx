import type { Metadata } from "next";
import { VolunteerForm } from "@/components/forms";
import { PageHero, SectionHeading, PlaceholderNotice } from "@/components/ui";

export const metadata: Metadata = { title: "Volunteer", description: "Express interest in volunteering skills and time with Care & Freedom Foundation." };
export default function VolunteerPage(){return <><PageHero eyebrow="Volunteer" title="Offer your time, skills, and compassion." copy="Tell us how you would like to serve. Volunteer roles, screening, safeguarding, and availability will be confirmed by the foundation before any placement."/><section className="section"><div className="container form-layout"><SectionHeading eyebrow="Expression of interest" title="Start with a conversation" copy="Areas may include education, medical camps, outreach, sewing centers, fundraising, media, photography, and administration."/><div><VolunteerForm/><PlaceholderNotice>Submitting this form does not confirm a volunteer placement. Official review, safeguarding, and role requirements must be completed first.</PlaceholderNotice></div></div></section></>}
