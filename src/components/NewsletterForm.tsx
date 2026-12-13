"use client";

import { useState } from "react";
import type { HomeContent } from "@/lib/content";
import { Txt } from "./Txt";

/** Formularz zapisu. W kroku 1 nie wysyła danych (brak backendu na GitHub Pages). */
export function NewsletterForm({
  forms,
  withName = true,
  dark = false,
}: {
  forms: HomeContent["forms"];
  withName?: boolean;
  dark?: boolean;
}) {
  const [sent, setSent] = useState(false);
  const input =
    "min-h-11 w-full rounded-md border border-border bg-white px-4 py-3 text-black focus:border-brand-yellow focus:outline-none focus:ring-3 focus:ring-brand-yellow/30";

  if (sent)
    return (
      <p role="status" className={`rounded-md p-4 ${dark ? "bg-white/10" : "bg-white"}`}>
        {forms.notConnected}
      </p>
    );

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="grid gap-4"
    >
      <div className={`grid gap-4 ${withName ? "md:grid-cols-2" : ""}`}>
        {withName && (
          <label className="grid gap-1.5 text-sm">
            {forms.nameLabel}
            <input type="text" name="name" autoComplete="given-name" className={input} />
          </label>
        )}
        <label className="grid gap-1.5 text-sm">
          {forms.emailLabel}
          <input type="email" name="email" required autoComplete="email" className={input} />
        </label>
      </div>
      <label className="flex items-start gap-3 text-sm">
        <input type="checkbox" required className="mt-1 h-4 w-4 accent-brand-navy" />
        <span>
          <Txt>{forms.consent}</Txt>
        </span>
      </label>
      <div>
        <button type="submit" className={`btn ${dark ? "btn-primary" : "btn-secondary"} w-full md:w-auto`}>
          {forms.submit}
        </button>
      </div>
    </form>
  );
}
