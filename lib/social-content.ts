export type SocialPlatform = "Facebook" | "Instagram" | "YouTube" | "TikTok" | "X";

export type SocialFeedItem = {
  id: string;
  platform: SocialPlatform;
  profileName: string;
  profileHandle?: string;
  profileImage?: string;
  accountUrl?: string;
  postUrl?: string;
  embedType: "preview" | "youtube" | "iframe";
  embedId?: string;
  embedUrl?: string;
  previewImage?: string;
  previewAlt?: string;
  caption: string;
  publishedAt?: string;
  ctaLabel: string;
  verified: boolean;
  featured?: boolean;
};

export type SocialAccount = {
  platform: SocialPlatform;
  label: string;
  url: string;
  verified: boolean;
};

/**
 * CMS-ready curated feed. Publish an item only after the account and post URL
 * have been verified by the foundation. YouTube supports lazy iframe embeds;
 * approved Facebook and Instagram plugin URLs can use the iframe strategy.
 */
export const socialFeedItems: SocialFeedItem[] = [];

/** Official account links remain empty until the foundation supplies them. */
export const socialAccounts: SocialAccount[] = [];
