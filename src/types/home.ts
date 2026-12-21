import type { LucideIcon } from "lucide-react";

export type HomeHero = {
  eyebrow: string;
  title: string;
  description: string;
  catalogLabel: string;
  contactsLabel: string;
};

export type ServicePreview = {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
};

export type ServicesPreview = {
  title: string;
  linkLabel: string;
  items: ServicePreview[];
};

export type Advantage = {
  id: string;
  icon: LucideIcon;
  title: string;
  text: string;
};

export type Advantages = {
  title: string;
  items: Advantage[];
};

export type Certificate = {
  id: string;
  title: string;
  image: string;
  alt: string;
};

export type Certificates = {
  title: string;
  certificates: Certificate[];
};
