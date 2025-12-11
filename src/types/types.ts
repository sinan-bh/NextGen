import { LucideIcon } from "lucide-react";

//features
export type FeaturesType = {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  color: string;
};

//footerLinks
export type FooterLinksType = {
  label: string;
  href: string;
};

//socialLinks
export type SocialLinksType = {
  id: string;
  icon: LucideIcon;
  href: string;
  label: string;
};

//testimonials
export type TestimonialsType = {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  avatar: string;
};
