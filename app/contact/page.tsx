import { ContactForm } from "@/components/contact/contact-form";
import { PageHero } from "@/components/layout/page-hero";
import { pageHeroImages } from "@/lib/media";
import { createPageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import { Clock3, Mail, MapPin, Phone } from "lucide-react";

export const metadata = createPageMetadata({
  title: "Contact Us",
  description:
    "Contact B4A ADMARK in Lahore for To-Let advertising and campaign inquiries. Call, email, or send a message.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        imageSrc={pageHeroImages.contact}
        imageAlt="Professional office reception area"
        eyebrow="Contact"
        title="Contact us"
        description="Feel free to contact us with any questions or concerns. You can use the form on our website or email us directly. We appreciate your interest and look forward to hearing from you."
      />

      <section className="mx-auto max-w-7xl section-pad px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <aside className="space-y-6">
            {/* <div className="relative mb-2 hidden overflow-hidden rounded-3xl lg:block">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/contact-office.jpg"
                  alt="B4A ADMARK office environment"
                  fill
                  className="object-cover"
                  sizes="400px"
                />
              </div>
            </div> */}

            <div className="premium-card p-6">
              <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-brand-red">
                Contacts
              </h2>
              <ul className="mt-5 space-y-4 text-sm">
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="inline-flex items-start gap-3 font-medium text-brand-navy transition hover:text-brand-red"
                  >
                    <Mail className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                    {site.email}
                  </a>
                </li>
                <li>
                  <a
                    href={site.phoneHref}
                    className="inline-flex items-start gap-3 font-medium text-brand-navy transition hover:text-brand-red"
                  >
                    <Phone className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                    {site.phone}
                  </a>
                </li>
              </ul>
            </div>

            <div className="premium-card p-6">
              <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-brand-red">
                Address
              </h2>
              <p className="mt-5 inline-flex items-start gap-3 text-sm text-brand-muted">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand-navy"
                  aria-hidden
                />
                {site.address.full}
              </p>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address.full)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-sm font-semibold text-brand-navy underline-offset-4 transition hover:text-brand-red hover:underline"
              >
                Open in Google Maps
              </a>
            </div>

            <div className="premium-card p-6">
              <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-brand-red">
                Opening hours
              </h2>
              <ul className="mt-5 space-y-3 text-sm text-brand-muted">
                {site.hours.map((entry) => (
                  <li key={entry.label} className="flex items-start gap-3">
                    <Clock3
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-navy"
                      aria-hidden
                    />
                    <span>
                      <span className="font-semibold text-brand-navy">
                        {entry.label}:
                      </span>{" "}
                      {entry.value}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <ContactForm />
        </div>
      </section>
    </>
  );
}