"use client";

import { FormEvent, useState } from "react";

type Status = "idle" | "sending" | "success" | "error";

function useDemoForm() {
  const [status, setStatus] = useState<Status>("idle");
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("sending");
    window.setTimeout(() => setStatus("success"), 650);
  };
  return { status, submit, reset: () => setStatus("idle") };
}

function FormStatus({ status, success }: { status: Status; success: string }) {
  if (status === "success") return <p className="form-status success" role="status">{success}</p>;
  if (status === "error") return <p className="form-status error" role="alert">We could not submit this form. Please try again or use the official contact channel once it is published.</p>;
  return null;
}

export function NewsletterForm() {
  const { status, submit } = useDemoForm();
  return <form className="newsletter-form" onSubmit={submit}>
    <label><span>First name</span><input name="firstName" autoComplete="given-name" required placeholder="First name" /></label>
    <label><span>Email address</span><input name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></label>
    <button className="button button-sand" disabled={status === "sending"}>{status === "sending" ? "Subscribing…" : "Subscribe"}</button>
    <small>By subscribing, you agree to receive mission updates. Connection to the official mailing service is required before launch.</small>
    <FormStatus status={status} success="Thank you. This preview demonstrates the confirmation state; no details were transmitted." />
  </form>;
}

export function ContactForm() {
  const { status, submit } = useDemoForm();
  return <form className="form-card" onSubmit={submit}>
    <div className="form-row"><label>Full name<input name="name" autoComplete="name" required /></label><label>Email address<input name="email" type="email" autoComplete="email" required /></label></div>
    <div className="form-row"><label>Phone <small>(optional)</small><input name="phone" type="tel" autoComplete="tel" /></label><label>Subject<select name="subject" required defaultValue=""><option value="" disabled>Select a subject</option><option>General Inquiry</option><option>Donation</option><option>Volunteer</option><option>Partnership</option><option>Request Support</option><option>Media</option><option>Other</option></select></label></div>
    <label>Message<textarea name="message" rows={6} minLength={20} required /></label>
    <label className="check-field"><input type="checkbox" required /><span>I consent to the foundation using these details to respond to my inquiry.</span></label>
    <button className="button button-primary" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send message"}</button>
    <FormStatus status={status} success="Thank you. This preview demonstrates the confirmation state; secure delivery must be connected before launch." />
  </form>;
}

export function VolunteerForm() {
  const { status, submit } = useDemoForm();
  return <form className="form-card" onSubmit={submit}>
    <div className="form-row"><label>Full name<input name="name" autoComplete="name" required /></label><label>Email address<input name="email" type="email" autoComplete="email" required /></label></div>
    <div className="form-row"><label>Phone<input name="phone" type="tel" autoComplete="tel" required /></label><label>City<input name="city" autoComplete="address-level2" required /></label></div>
    <div className="form-row"><label>Profession / skills<input name="skills" required /></label><label>Area of interest<select name="interest" required defaultValue=""><option value="" disabled>Select an area</option><option>Education</option><option>Medical Camps</option><option>Community Outreach</option><option>Sewing Centers</option><option>Fundraising</option><option>Media / Photography</option><option>Administration</option><option>Other</option></select></label></div>
    <label>Availability<input name="availability" placeholder="Days, times, or frequency" required /></label>
    <label>How would you like to help?<textarea name="message" rows={5} required /></label>
    <label className="check-field"><input type="checkbox" required /><span>I consent to being contacted about volunteering and understand that screening may be required.</span></label>
    <button className="button button-primary" disabled={status === "sending"}>{status === "sending" ? "Submitting…" : "Express interest"}</button>
    <FormStatus status={status} success="Thank you. This preview demonstrates the confirmation state; secure delivery must be connected before launch." />
  </form>;
}

export function PartnershipForm() {
  const { status, submit } = useDemoForm();
  return <form className="form-card" onSubmit={submit}>
    <div className="form-row"><label>Organization name<input name="organization" autoComplete="organization" required /></label><label>Contact person<input name="name" autoComplete="name" required /></label></div>
    <div className="form-row"><label>Email address<input name="email" type="email" autoComplete="email" required /></label><label>Phone<input name="phone" type="tel" autoComplete="tel" /></label></div>
    <div className="form-row"><label>Organization type<select name="type" required defaultValue=""><option value="" disabled>Select type</option><option>Church</option><option>Corporate</option><option>NGO</option><option>Medical Organization</option><option>School / University</option><option>Community Group</option><option>Other</option></select></label><label>Partnership interest<input name="interest" required /></label></div>
    <label>Message<textarea name="message" rows={6} required /></label>
    <label className="check-field"><input type="checkbox" required /><span>I consent to being contacted about this partnership inquiry.</span></label>
    <button className="button button-primary" disabled={status === "sending"}>{status === "sending" ? "Submitting…" : "Start a conversation"}</button>
    <FormStatus status={status} success="Thank you. This preview demonstrates the confirmation state; secure delivery must be connected before launch." />
  </form>;
}

export function DonationForm() {
  const [frequency, setFrequency] = useState("one-time");
  const { status, submit } = useDemoForm();
  return <form className="donation-form form-card" onSubmit={submit}>
    <fieldset><legend>Giving frequency</legend><div className="segmented"><button type="button" className={frequency === "one-time" ? "active" : ""} onClick={() => setFrequency("one-time")}>One-time</button><button type="button" className={frequency === "monthly" ? "active" : ""} onClick={() => setFrequency("monthly")}>Monthly</button></div></fieldset>
    <fieldset><legend>Donation amount</legend><div className="amount-grid">{["25", "50", "100", "250"].map(a => <label key={a}><input type="radio" name="amount" value={a} required /><span>{`$${a}`}</span></label>)}<label className="custom-amount"><span>$</span><input name="customAmount" inputMode="decimal" aria-label="Custom donation amount" placeholder="Custom" /></label></div><small>Currency and verified program-cost examples will be configured with the payment provider.</small></fieldset>
    <div className="form-row"><label>Full name<input name="name" autoComplete="name" required /></label><label>Email address<input name="email" type="email" autoComplete="email" required /></label></div>
    <div className="form-row"><label>Country<input name="country" autoComplete="country-name" required /></label><label>Designation<select name="designation" required><option>Where Needed Most</option><option>Brick Kiln Families</option><option>Education</option><option>Widows & Orphans</option><option>Clean Water</option><option>Medical Assistance</option><option>Women Empowerment</option><option>Emergency Relief</option></select></label></div>
    <label>Message <small>(optional)</small><textarea name="message" rows={3} /></label>
    <label className="check-field"><input type="checkbox" name="anonymous" /><span>List this gift as anonymous in public acknowledgements.</span></label>
    <button className="button button-primary button-wide" disabled={status === "sending"}>{status === "sending" ? "Preparing…" : "Continue to secure payment"}</button>
    <p className="secure-note">No payment credentials are collected in this preview. A verified payment gateway and official banking details must be connected before launch.</p>
    <FormStatus status={status} success="The secure payment connection is not configured yet. No donation or personal details were submitted." />
  </form>;
}
