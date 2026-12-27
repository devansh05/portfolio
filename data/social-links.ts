import type { SocialPlatform } from "@/types/social-link";

export const SOCIAL_LINKS = [
  "youtube",
  "instagram",
  "x",
  "linkedin",
  "github",
  "email",
  "phone",
  "resume",
] as const satisfies readonly SocialPlatform[];
