import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[50vh] max-w-3xl flex-col items-center justify-center px-4 py-20 text-center motion-safe:animate-fade-in-up">
      <p className="text-sm font-bold uppercase tracking-[0.25em] text-brand-red">
        404
      </p>
      <h1 className="mt-4 text-3xl font-bold text-brand-navy sm:text-4xl">
        Page not found
      </h1>
      <p className="mt-4 text-brand-muted">
        The page you requested doesn&apos;t exist. Use the navigation above or
        return to the homepage.
      </p>
      <ButtonLink href="/" className="mt-8">
        Back to home
      </ButtonLink>
    </section>
  );
}