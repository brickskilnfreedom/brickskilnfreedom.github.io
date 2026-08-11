/** CMS-ready content contracts. Keep verified records unpublished until reviewed. */
export type PublicationState = "draft" | "review" | "published";
export type ApprovedMedia = { url: string; alt: string; credit?: string; consentConfirmed: boolean };
export type ImpactMetricRecord = { id: string; label: string; value: number | null; unit?: string; period: string; definition: string; evidenceReference: string; verified: boolean; state: PublicationState };
export type StoryRecord = { slug: string; title: string; category: string; excerpt: string; body: string; featuredImage?: ApprovedMedia; authorLabel?: string; publishedAt?: string; consentConfirmed: boolean; safeguardingReviewed: boolean; seoTitle?: string; seoDescription?: string; state: PublicationState };
export type FoundationSettings = { officialEmail: string | null; officialPhone: string | null; officeAddress: string | null; registrationNumber: string | null; socialLinks: Record<string, string | null>; bankDetails: string | null; donationGatewayEnabled: boolean };
export const initialFoundationSettings: FoundationSettings = { officialEmail: null, officialPhone: null, officeAddress: null, registrationNumber: null, socialLinks: {}, bankDetails: null, donationGatewayEnabled: false };
