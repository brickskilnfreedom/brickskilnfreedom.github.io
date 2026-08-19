import type { Metadata, Viewport } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MotionEnhancer } from "@/components/MotionEnhancer";
import { assetPath } from "@/lib/paths";
import "./globals.css";

export const viewport: Viewport = { themeColor: "#063477", colorScheme: "light" };

export function generateMetadata(): Metadata {
  const metadataBase = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000");
  const socialImage = new URL(assetPath("/images/brick-kiln-workers/brick-kiln-workers-14.jpeg"), `${metadataBase.origin}/`).toString();

  return {
    metadataBase,
    applicationName: "Bricks Kiln Freedom Ministry",
    category: "nonprofit",
    title: { default: "Bricks Kiln Freedom Ministry", template: "%s | Bricks Kiln Freedom Ministry" },
    description: "Restoring dignity and creating opportunity through education, healthcare, clean water, livelihoods, and compassionate humanitarian support.",
    robots: { index: true, follow: true },
    icons: {
      icon: [{ url: assetPath("/foundation-logo.png"), type: "image/png" }],
      shortcut: assetPath("/foundation-logo.png"),
      apple: assetPath("/foundation-logo.png"),
    },
    openGraph: {
      type: "website",
      siteName: "Bricks Kiln Freedom Ministry",
      url: metadataBase,
      title: "Bricks Kiln Freedom Ministry",
      description: "Restoring Dignity. Creating Opportunity. Bringing Freedom.",
      images: [{
        url: socialImage,
        alt: "Children and community members gathered near a brick kiln",
      }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Bricks Kiln Freedom Ministry",
      description: "Restoring Dignity. Creating Opportunity. Bringing Freedom.",
      images: [socialImage],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><MotionEnhancer /><SiteHeader /><main id="main-content">{children}</main><SiteFooter /></body></html>;
}
