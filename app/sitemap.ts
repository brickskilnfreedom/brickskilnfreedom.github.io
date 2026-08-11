import type { MetadataRoute } from "next";
import { programs } from "@/lib/content";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap { const base=(process.env.NEXT_PUBLIC_SITE_URL??"http://localhost:3000").replace(/\/$/,""); const routes=["","/about","/programs","/impact","/stories","/news","/gallery","/get-involved","/volunteer","/partner","/donate","/contact","/transparency","/privacy","/terms","/donation-policy"]; return [...routes.map(route=>({url:`${base}${route}`,changeFrequency:"monthly" as const,priority:route===""?1:.7})),...programs.map(program=>({url:`${base}/programs/${program.slug}`,changeFrequency:"monthly" as const,priority:.8}))]; }
