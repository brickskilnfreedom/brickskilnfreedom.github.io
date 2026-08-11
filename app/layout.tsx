import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MotionEnhancer } from "@/components/MotionEnhancer";
import { assetPath } from "@/lib/paths";
import "./globals.css";

export function generateMetadata(): Metadata {
  const metadataBase = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000");
  const socialImage = new URL(assetPath("/og.png"), `${metadataBase.origin}/`).toString();

  return {
    metadataBase,
    title: { default: "Care & Freedom Foundation", template: "%s | Care & Freedom Foundation" },
    description: "Restoring dignity and creating opportunity through education, healthcare, clean water, livelihoods, and compassionate humanitarian support.",
    icons: {
      icon: [{ url: assetPath("/foundation-logo.png"), type: "image/png" }],
      shortcut: assetPath("/foundation-logo.png"),
      apple: assetPath("/foundation-logo.png"),
    },
    openGraph: {
      type: "website",
      siteName: "Care & Freedom Foundation",
      title: "Care & Freedom Foundation",
      description: "Restoring Dignity. Creating Opportunity. Bringing Freedom.",
      images: [{
        url: socialImage,
        width: 1200,
        height: 630,
        alt: "Care & Freedom Foundation — Restoring Dignity. Creating Opportunity. Bringing Freedom.",
      }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Care & Freedom Foundation",
      description: "Restoring Dignity. Creating Opportunity. Bringing Freedom.",
      images: [socialImage],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><MotionEnhancer /><SiteHeader /><main id="main-content">{children}</main><SiteFooter /></body></html>;
}
