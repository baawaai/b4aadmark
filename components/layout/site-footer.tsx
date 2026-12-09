import { FooterYear } from "@/components/layout/footer-year";
import { navLinks, site } from "@/lib/site";
import { Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="relative border-t border-white/10 bg-brand-navy text-white">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-red/50 to-transparent"
        aria-hidden
      />
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1.2fr_0.8fr_1fr] lg:px-8">
        <div>
          <Image
            src="/logo.avif"
            alt={`${site.legalName} logo`}
            width={220}
            height={56}
            className="mb-6 h-11 w-auto "
          />
          <p className="max-w-md text-sm leading-relaxed text-white/75">
            {site.motto}
          </p>
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-brand-red">
            Your advertisement, our responsibility
          </p>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-white/60">
            Navigate
          </h2>
          <ul className="space-y-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm font-medium text-white/85 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-white/60">
            Contact
          </h2>
          <ul className="space-y-4 text-sm text-white/85">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" aria-hidden />
              <span>{site.address.full}</span>
            </li>
            <li>
              <a
                href={site.phoneHref}
                className="inline-flex items-center gap-3 transition-colors hover:text-white"
              >
                <Phone className="h-4 w-4 shrink-0 text-brand-red" aria-hidden />
                {site.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-3 transition-colors hover:text-white"
              >
                <Mail className="h-4 w-4 shrink-0 text-brand-red" aria-hidden />
                {site.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            © <FooterYear /> {site.legalName}. All rights reserved.
          </p>
          <p>
            {site.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}