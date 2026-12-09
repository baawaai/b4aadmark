"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

type FormState = "idle" | "submitting" | "success" | "error";

const inputClass =
  "w-full rounded-xl border border-brand-navy/15 bg-white px-4 py-3 text-sm text-brand-navy outline-none transition-shadow placeholder:text-brand-muted/70 focus:border-brand-navy/30 focus:ring-4 focus:ring-brand-navy/10";

export function ContactForm() {
  const [state, setState] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("submitting");
    setErrorMessage(null);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      phone: String(formData.get("phone") ?? "").trim(),
      subject: String(formData.get("subject") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as { error?: string; ok?: boolean };

      if (!response.ok) {
        throw new Error(
          data.error ??
            "We could not send your message. Please email us directly.",
        );
      }

      setState("success");
      form.reset();
    } catch (error) {
      setState("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again or email us directly.",
      );
    }
  }

  return (
    <div className="premium-card p-6 sm:p-8">
      <form className="space-y-5" onSubmit={handleSubmit} noValidate>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="mb-2 block text-sm font-semibold text-brand-navy">
              Full name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              autoComplete="name"
              className={inputClass}
              placeholder="Your name"
            />
          </div>
          <div>
            <label htmlFor="phone" className="mb-2 block text-sm font-semibold text-brand-navy">
              Phone
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              className={inputClass}
              placeholder="+92 ..."
            />
          </div>
        </div>

        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-semibold text-brand-navy">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className={inputClass}
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label htmlFor="subject" className="mb-2 block text-sm font-semibold text-brand-navy">
            Subject
          </label>
          <input
            id="subject"
            name="subject"
            type="text"
            required
            className={inputClass}
            placeholder="To-Let advertising, billboard campaign, ..."
          />
        </div>

        <div>
          <label htmlFor="message" className="mb-2 block text-sm font-semibold text-brand-navy">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            className={`${inputClass} resize-y`}
            placeholder="Tell us about your property or campaign requirements"
          />
        </div>

        {state === "success" ? (
          <p
            className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
            role="status"
          >
            Thank you — your message was sent successfully. Our team will respond
            as soon as possible.
          </p>
        ) : null}

        {state === "error" && errorMessage ? (
          <p
            className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
            role="alert"
          >
            {errorMessage}{" "}
            <a
              href={`mailto:${site.email}`}
              className="font-semibold underline underline-offset-2"
            >
              Email {site.email}
            </a>
          </p>
        ) : null}

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button type="submit" disabled={state === "submitting"} className="sm:min-w-40">
            {state === "submitting" ? "Sending…" : "Send message"}
          </Button>
          <a
            href={`mailto:${site.email}`}
            className="text-sm font-semibold text-brand-navy/75 underline-offset-4 hover:text-brand-navy hover:underline"
          >
            Or email us directly
          </a>
        </div>
      </form>
    </div>
  );
}