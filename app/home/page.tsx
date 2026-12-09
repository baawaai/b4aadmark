import Image from "next/image";
import { PageHero } from "@/components/layout/page-hero";
import { SectionHeading } from "@/components/layout/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { ImageCarousel } from "@/components/ui/image-carousel";
import { createPageMetadata } from "@/lib/metadata";
import { pageHeroImages, showcaseGallery } from "@/lib/media";
import { campaignCategories, site } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "Billboard Campaign Categories",
  description:
    "Explore advertising categories for digital billboard campaigns — tailored sectors, time slots, and metropolitan display packages.",
  path: "/home",
});

const categoryImages = [
  "/images/gallery-retail.jpg",
  "/images/hero-office.jpg",
  "/images/gallery-retail.jpg",
  "/images/gallery-digital.jpg",
  "/images/gallery-realestate.jpg",
  "/images/gallery-team.jpg",
  "/images/gallery-digital.jpg",
  "/images/campaign-urban.jpg",
] as const;

export default function CampaignsHomePage() {
  return (
    <>
      <PageHero
        imageSrc={pageHeroImages.campaigns}
        imageAlt="Modern building facade suitable for large-format advertising"
        eyebrow="Campaigns"
        title="Your brand deserves the spotlight"
        description="Tailor your campaign to precise industry sectors. Our programmatic digital billboards offer customized time slots and location packages across premier metropolitan display networks."
      />

      <section className="mx-auto max-w-7xl section-pad px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <ImageCarousel items={showcaseGallery} />
        </div>

        <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Categories"
            title="Explore advertising categories"
            description="Select the sector that matches your offer. We help you plan creative, placements, and scheduling for maximum visibility."
          />
        </div>

        <div className="stagger-children grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {campaignCategories.map((category, index) => (
            <article
              key={category.title}
              className="premium-card group overflow-hidden"
            >
              <div className="relative h-32 overflow-hidden">
                <Image
                  src={categoryImages[index] ?? categoryImages[0]}
                  alt=""
                  fill
                  className="object-cover transition duration-500 group-hover:scale-110"
                  sizes="(max-width: 1280px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/90 via-brand-navy/40 to-transparent" />
                <p className="absolute bottom-3 left-4 text-xs font-bold uppercase tracking-[0.2em] text-white/90">
                  {String(index + 1).padStart(2, "0")}
                </p>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-brand-navy">
                  {category.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-brand-muted">
                  {category.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden bg-brand-navy py-16 text-white lg:py-24">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(196,0,0,0.15),transparent_55%)]"
          aria-hidden
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <SectionHeading
              eyebrow="Get started"
              title="Launch your billboard campaign"
              description={`Select your advertising tier, share your creative media, and secure premium digital billboard slots with ${site.name}.`}
              align="center"
              light
            />
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <ButtonLink href="/contact" variant="highlight">
                Request campaign planning
              </ButtonLink>
              <ButtonLink href="/services" variant="onDark">
                To-Let services
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}