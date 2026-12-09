import Image from "next/image";
import { SectionHeading } from "@/components/layout/section-heading";

type PageHeroProps = {
  imageSrc: string;
  imageAlt: string;
  eyebrow?: string;
  title: string;
  description?: string;
};

export function PageHero({
  imageSrc,
  imageAlt,
  eyebrow,
  title,
  description,
}: PageHeroProps) {
  return (
    <section className="relative isolate min-h-[280px] overflow-hidden border-b border-brand-navy/10 sm:min-h-[320px]">
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/95 via-brand-navy/88 to-brand-navy/75" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(196,0,0,0.12),transparent_50%)]" />
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          description={description}
          light
        />
      </div>
    </section>
  );
}