import type { Metadata } from "next";
import { headers } from "next/headers";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.includes("localhost") ? "http" : "https");
  const metadataBase = new URL(`${protocol}://${host}`);
  return {
    metadataBase,
    title: { default: "Care & Freedom Foundation", template: "%s | Care & Freedom Foundation" },
    description: "Restoring dignity and creating opportunity through education, healthcare, clean water, livelihoods, and compassionate humanitarian support.",
    openGraph: {
      type: "website",
      siteName: "Care & Freedom Foundation",
      title: "Care & Freedom Foundation",
      description: "Restoring Dignity. Creating Opportunity. Bringing Freedom.",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: "Care & Freedom Foundation — Restoring Dignity. Creating Opportunity. Bringing Freedom." }],
    },
    twitter: { card: "summary_large_image", title: "Care & Freedom Foundation", description: "Restoring Dignity. Creating Opportunity. Bringing Freedom.", images: ["/og.png"] },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><SiteHeader /><main id="main-content">{children}</main><SiteFooter /></body></html>;
}
