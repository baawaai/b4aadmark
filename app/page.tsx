import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Megaphone, Building2, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/layout/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { HeroSlider } from "@/components/ui/hero-slider";
import { ImageCarousel } from "@/components/ui/image-carousel";
import { createPageMetadata } from "@/lib/metadata";
import { heroSlides, showcaseGallery } from "@/lib/media";
import { services, site } from "@/lib/site";

export const metadata = createPageMetadata({
  title: `${site.name} — Creative Advertising in Lahore`,
  description: site.motto,
  path: "/",
});

const highlights = [
  {
    icon: Megaphone,
    title: "To-Let advertising",
    description:
      "Promote houses, shops, and offices with targeted campaigns that connect owners to serious tenants.",
  },
  {
    icon: Sparkles,
    title: "Brand & billboard campaigns",
    description:
      "Launch high-visibility digital billboard campaigns tailored to your industry and audience.",
  },
  {
    icon: Building2,
    title: "Trusted Lahore team",
    description:
      "Work with experienced marketers focused on clarity, creativity, and dependable service.",
  },
];

export default function HomePage() {
  return (
    <>
      <HeroSlider slides={heroSlides}>
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:px-8 lg:pb-28 lg:pt-28">
          <div className="motion-safe:animate-fade-in-up">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.28em] text-white/70">
              {site.tagline}
            </p>
            <h1 className="text-balance text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              {site.name}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85 sm:text-xl">
              {site.motto}
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <ButtonLink href="/services" variant="highlight">
                Explore To-Let services
              </ButtonLink>
              <ButtonLink href="/home" variant="onDark">
                View campaign categories
              </ButtonLink>
            </div>
          </div>

          <div className="glass-panel rounded-3xl p-6 motion-safe:animate-fade-in-up sm:p-8 [animation-delay:120ms]">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-red">
              Your brand deserves the spotlight
            </p>
            <p className="mt-4 text-2xl font-bold leading-tight">
              Advertising solutions for property owners, brands, and growing
              businesses across Lahore.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-white/85">
              <li>• Office, shop, and house To-Let campaigns</li>
              <li>• Digital billboard category planning</li>
              <li>• Dedicated creative and accounts support</li>
            </ul>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:gap-3 hover:text-white/90"
            >
              Start a conversation
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </HeroSlider>

      <section className="mx-auto max-w-7xl section-pad px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why B4A ADMARK"
          title="Professional advertising with a personal, creative edge"
          description="We help businesses, brands, and property owners promote with confidence — from To-Let listings to large-format campaign visibility."
        />
        <div className="stagger-children mt-12 grid gap-6 md:grid-cols-3">
          {highlights.map((item) => (
            <article key={item.title} className="premium-card group p-7">
              <div
                aria-hidden
                className="mb-5 inline-flex rounded-2xl bg-brand-red/10 p-3 text-brand-red transition group-hover:bg-brand-red group-hover:text-white"
              >
                <item.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-brand-navy">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-brand-muted">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Showcase"
            title="Visibility that feels premium"
            description="From storefront To-Let boards to large-format digital placements — see the kinds of environments our campaigns are built for."
            align="center"
          />
          <div className="mt-12">
            <ImageCarousel items={showcaseGallery} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl section-pad px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Core services"
            title="To-Let advertising that gets properties seen"
            description="Simple, reliable promotion for shops, offices, and houses — built around visibility and the right audience."
          />
          <ButtonLink href="/services" variant="secondary" className="shrink-0">
            All services
          </ButtonLink>
        </div>
        <div className="stagger-children mt-10 grid gap-6 lg:grid-cols-3">
          {services.map((service, i) => {
            const images = [
              "/images/hero-office.jpg",
              "/images/gallery-retail.jpg",
              "/images/gallery-realestate.jpg",
            ] as const;
            return (
              <article
                key={service.slug}
                className="premium-card group overflow-hidden"
              >
                <div className="relative h-44 w-full">
                  <Image
                    src={images[i] ?? images[0]}
                    alt=""
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 to-transparent" />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-brand-navy">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-brand-muted">
                    {service.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <div className="relative overflow-hidden rounded-[2rem] bg-brand-navy px-6 py-12 text-white sm:px-10 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand-red/20 blur-3xl"
            aria-hidden
          />
          <div className="relative">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/60">
              Ready when you are
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight">
              Your Advertisement, Our Responsibility!
            </h2>
            <p className="mt-4 max-w-2xl text-white/80">
              Tell us about your property or campaign goals. We&apos;ll recommend
              the right advertising approach and next steps.
            </p>
          </div>
          <ButtonLink
            href="/contact"
            variant="highlight"
            className="relative mt-8 shrink-0 lg:mt-0"
          >
            Contact our team
          </ButtonLink>
        </div>
      </section>
    </>
  );
}