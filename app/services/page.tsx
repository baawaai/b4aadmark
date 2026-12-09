import Image from "next/image";
import { Building2, Home, Store } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { createPageMetadata } from "@/lib/metadata";
import { pageHeroImages } from "@/lib/media";
import { services } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "Our Services",
  description:
    "Professional To-Let advertising for offices, shops, and houses in Lahore — connecting landlords with potential tenants.",
  path: "/services",
});

const iconMap = {
  building: Building2,
  store: Store,
  home: Home,
} as const;

const serviceImages = {
  "office-to-let": "/images/hero-office.jpg",
  "shop-to-let": "/images/gallery-retail.jpg",
  "house-to-let": "/images/gallery-realestate.jpg",
} as const;

export default function ServicesPage() {
  return (
    <>
      <PageHero
        imageSrc={pageHeroImages.services}
        imageAlt="Commercial towers representing office and retail advertising"
        eyebrow="Services"
        title="Our services"
        description="We provide professional To-Let advertising services to help property owners promote their houses, shops, offices, and commercial spaces. Our goal is to connect landlords with potential tenants quickly and easily. Customer satisfaction and reliable service are our top priorities."
      />

      <section className="mx-auto max-w-7xl section-pad px-4 sm:px-6 lg:px-8">
        <div className="stagger-children grid gap-8 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = iconMap[service.icon];
            const image =
              serviceImages[service.slug as keyof typeof serviceImages];
            return (
              <article
                key={service.slug}
                id={service.slug}
                className="premium-card flex h-full flex-col overflow-hidden"
              >
                <div className="relative h-48">
                  <Image
                    src={image}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/85 to-brand-navy/20" />
                  <div
                    aria-hidden
                    className="absolute bottom-4 left-4 inline-flex rounded-2xl bg-white/95 p-3 text-brand-red shadow-lg"
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <h2 className="text-xl font-bold text-brand-navy">
                    {service.title}
                  </h2>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-brand-muted">
                    {service.description}
                  </p>
                  <ButtonLink
                    href="/contact"
                    variant="secondary"
                    className="mt-8 w-full"
                  >
                    Request this service
                  </ButtonLink>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="relative overflow-hidden bg-brand-navy py-16 text-white lg:py-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          aria-hidden
        >
          <Image
            src="/images/services-commercial.jpg"
            alt=""
            fill
            className="object-cover"
            sizes="100vw"
          />
        </div>
        <div className="absolute inset-0 bg-brand-navy/88" aria-hidden />
        <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">
              Need a tailored advertising plan?
            </h2>
            <p className="mt-3 max-w-2xl text-lg text-white/80">
              Share your property details or campaign goals and we&apos;ll
              recommend the right mix of placements and promotion.
            </p>
          </div>
          <ButtonLink href="/contact" variant="highlight" className="shrink-0">
            Contact us
          </ButtonLink>
        </div>
      </section>
    </>
  );
}