export const site = {
  name: "B4A ADMARK",
  legalName: "B4A ADMARK (SMC) PVT. LTD.",
  tagline: "Advertisement & Marketing",
  motto:
    "Creative thinker, brand builder, advertising expert and a passionate storyteller.",
  description:
    "Professional advertising and To-Let marketing in Lahore — helping property owners and brands reach the right audience.",
  url: "https://b4aadmark.com",
  email: "info@b4aadmark.com",
  phone: "+92 311 1182601",
  phoneHref: "tel:+923111182601",
  address: {
    street: "161-C Ferozepur Road",
    city: "Lahore",
    country: "Pakistan",
    full: "161-C Ferozepur Road, Lahore",
  },
  hours: [
    { label: "Monday – Friday", value: "9:00 – 18:00" },
    { label: "Saturday", value: "9:00 – 16:00" },
  ],
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/home", label: "Campaigns" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const services = [
  {
    slug: "office-to-let",
    title: "Office To-Let Advertising",
    description:
      "We promote available office spaces and help businesses find suitable workplaces according to their needs.",
    icon: "building" as const,
  },
  {
    slug: "shop-to-let",
    title: "Shop To-Let Advertising",
    description:
      "We help shop owners advertise their vacant shops and commercial spaces to attract potential tenants quickly.",
    icon: "store" as const,
  },
  {
    slug: "house-to-let",
    title: "House To-Let Advertising",
    description:
      "We help landlords and agents showcase houses and residential listings to connect with qualified tenants.",
    icon: "home" as const,
  },
] as const;

export const campaignCategories = [
  {
    title: "Restaurants & Food",
    description:
      "Appetizing culinary promotions synchronized to capture peak lunchtime and evening dinner crowds.",
  },
  {
    title: "Corporate & B2B",
    description:
      "Corporate messaging and B2B brand leadership broadcast directly outside high-rise business towers.",
  },
  {
    title: "Fashion & Retail",
    description:
      "High-glamour runway imagery and seasonal apparel drops showcased on oversized urban display facades.",
  },
  {
    title: "Technology & Gadgets",
    description:
      "Hardware debuts and consumer gadget launches displayed with vivid high-frame-rate digital motion.",
  },
  {
    title: "Real Estate",
    description:
      "Luxury residential listings and commercial property developments showcased to prime regional buyers.",
  },
  {
    title: "Education",
    description:
      "University enrollments, online masterclasses, and specialized training institutes reaching ambitious talent.",
  },
  {
    title: "SaaS & Technology",
    description:
      "SaaS announcements, cloud platforms, and developer conferences highlighted across tech hub corridors.",
  },
  {
    title: "Events & Entertainment",
    description:
      "Concerts, film premieres, and sporting tournaments promoted with high-impact visual schedules.",
  },
] as const;

export const team = [
  { name: "Ms. Kiran Imran", role: "CEO" },
  { name: "Mr. Wasim Tahir", role: "Manager Admin and Marketing" },
  { name: "Mr. Sadam Bhatti", role: "Digital Content Creator" },
  { name: "Ms. Tayyaba", role: "Accounts Officer" },
] as const;