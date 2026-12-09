import Image from "next/image";
import { PageHero } from "@/components/layout/page-hero";
import { SectionHeading } from "@/components/layout/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { createPageMetadata } from "@/lib/metadata";
import { pageHeroImages } from "@/lib/media";
import { team } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "About Us",
  description:
    "Get to know B4A ADMARK — a Lahore advertising company focused on To-Let campaigns, creative teamwork, and reliable service.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        imageSrc={pageHeroImages.about}
        imageAlt="Collaborative team working together"
        eyebrow="About"
        title="Get to know us"
        description="We are a professional advertising company dedicated to helping businesses, brands, and individuals promote their products and services through effective advertising solutions."
      />

      <section className="mx-auto max-w-7xl section-pad px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 lg:items-center">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-2xl shadow-brand-navy/15">
            <Image
              src="/images/about-workspace.jpg"
              alt="B4A ADMARK team collaboration"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-brand-navy/10 rounded-[2rem]" />
          </div>

          <div className="space-y-6 text-brand-muted leading-relaxed">
            <p>
              Our main service is To-Let Advertising, helping property owners,
              landlords, and real estate agents advertise their available shops,
              offices, houses, and commercial properties to reach potential
              tenants.
            </p>
            <p>
              Our team consists of passionate, creative, and hardworking
              professionals who are dedicated to providing the best advertising
              services. We work together to help property owners advertise their
              available houses, shops, offices, and commercial spaces through our
              To-Let advertising services.
            </p>
            <p>
              We believe in teamwork, creativity, and customer satisfaction.
              Every team member plays an important role in making advertising
              simple, effective, and successful.
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <article className="rounded-3xl bg-brand-navy p-7 text-white shadow-xl shadow-brand-navy/20 lg:col-span-1">
            <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-white/60">
              Our mission
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/85">
              Our mission is to connect property owners with the right tenants
              through simple, effective, and reliable advertising services.
            </p>
          </article>
          <article className="premium-card p-7">
            <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-brand-red">
              Our vision
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-brand-muted">
              We aim to become a trusted advertising platform where people can
              easily promote their properties and find the right opportunities.
            </p>
          </article>
          <article className="rounded-3xl bg-brand-red p-7 text-white shadow-xl shadow-brand-red/25 sm:col-span-2 lg:col-span-1">
            <p className="text-xl font-bold leading-snug">
              Your Advertisement, Our Responsibility!
            </p>
          </article>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="People"
            title="Our team"
            description="Dedicated professionals across leadership, marketing, creative, and accounts."
          />
          <div className="stagger-children mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <article key={member.name} className="premium-card p-6">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-navy to-brand-navy/80 text-lg font-bold text-white shadow-md">
                  {member.name
                    .split(" ")
                    .slice(1)
                    .map((part) => part[0])
                    .join("")}
                </div>
                <h3 className="font-bold text-brand-navy">{member.name}</h3>
                <p className="mt-2 text-sm text-brand-muted">{member.role}</p>
              </article>
            ))}
          </div>
          <p className="mt-8 text-sm text-brand-muted">
            Team photography from the original website was not available in this
            rebuild. Initials placeholders are used until official portraits are
            supplied.
          </p>
          <div className="mt-8">
            <ButtonLink href="/contact">Work with our team</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}