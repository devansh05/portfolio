import {
  FaYoutube,
  FaInstagram,
  FaXTwitter,
  FaLinkedin,
  FaGithub,
  FaEnvelope,
  FaPhone,
  FaRegFilePdf,
} from "react-icons/fa6";

import type { IconType } from "react-icons";

import type { SocialPlatform } from "@/types/social-link";

export const SOCIAL_ICONS = {
  youtube: FaYoutube,
  instagram: FaInstagram,
  x: FaXTwitter,
  linkedin: FaLinkedin,
  github: FaGithub,
  email: FaEnvelope,
  phone: FaPhone,
  resume: FaRegFilePdf,
} as const satisfies Record<SocialPlatform, IconType>;
