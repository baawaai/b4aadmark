/** Royalty-free imagery (Unsplash) — stored locally for fast, reliable delivery. */

export type HeroSlide = {
  src: string;
  alt: string;
  credit?: string;
};

export const heroSlides: HeroSlide[] = [
  {
    src: "/banner.avif",
    alt: "B4A ADMARK advertising visual",
  },
  {
    src: "/images/hero-city.jpg",
    alt: "City skyline at dusk with illuminated buildings",
    credit: "Unsplash",
  },
  {
    src: "/images/hero-billboard.jpg",
    alt: "Modern office tower representing high-visibility brand placement",
    credit: "Unsplash",
  },
  {
    src: "/images/hero-office.jpg",
    alt: "Bright contemporary office workspace",
    credit: "Unsplash",
  },
];

export type GalleryItem = {
  src: string;
  alt: string;
  title: string;
  caption: string;
};

export const showcaseGallery: GalleryItem[] = [
  {
    src: "/images/gallery-retail.jpg",
    alt: "Retail storefront with warm lighting",
    title: "Retail visibility",
    caption: "Seasonal campaigns that draw foot traffic to shops and malls.",
  },
  {
    src: "/images/gallery-realestate.jpg",
    alt: "Residential property with classic architecture",
    title: "Property promotion",
    caption: "To-Let listings presented with clarity for serious tenants.",
  },
  {
    src: "/images/gallery-digital.jpg",
    alt: "Analytics dashboard on a laptop",
    title: "Digital reach",
    caption: "Plan billboard tiers alongside measurable digital touchpoints.",
  },
  {
    src: "/images/gallery-team.jpg",
    alt: "Creative team collaborating in a meeting room",
    title: "Agency partnership",
    caption: "Dedicated creative, marketing, and accounts support in Lahore.",
  },
  {
    src: "/images/campaign-urban.jpg",
    alt: "Urban street at night with city lights",
    title: "Urban billboards",
    caption: "Prime metropolitan slots for maximum brand exposure.",
  },
];

export const pageHeroImages = {
  home: "/images/campaign-urban.jpg",
  services: "/images/services-commercial.jpg",
  about: "/images/about-workspace.jpg",
  contact: "/images/contact-office.jpg",
  campaigns: "/images/hero-billboard.jpg",
} as const;