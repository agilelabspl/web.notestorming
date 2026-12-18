"use client";

import { useRef, useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import type { ViewsContent } from "@/lib/content";
import { Txt } from "./Txt";

type F = ViewsContent["dlaFirm"]["form"];
type Field = "company" | "name" | "email" | "phone" | "message";
const REQUIRED: Field[] = ["company", "name", "email", "message"];

/**
 * Formularz 07.05: walidacja przy opuszczeniu pola i przy wysyłce, fokus na pierwszy błąd.
 * ZAŚLEPKA: brak odbiorcy i integracji, nic nie jest wysyłane. Po „wysłaniu”
 * jasny komunikat, że formularz jest niepodłączony; wpisane dane zostają.
 */
export function BusinessForm({ f }: { f: F }) {
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState("");

  const check = (name: Field, value: string) => {
    if (REQUIRED.includes(name) && !value.trim()) return f.required;
    if (name === "email" && value.trim() && !/^\S+@\S+\.\S+$/.test(value.trim())) return f.invalidEmail;
    return "";
  };

  const onBlur = (name: Field, value: string) => setErrors((e) => ({ ...e, [name]: check(name, value) }));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const data = new FormData(form.current!);
    const next: Partial<Record<Field, string>> = {};
    (["company", "name", "email", "phone", "message"] as Field[]).forEach((n) => {
      const msg = check(n, String(data.get(n) ?? ""));
      if (msg) next[n] = msg;
    });
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      setStatus("");
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus(f.notConnected);
  };

  const field = (name: Field, label: string, type = "text", extra: Record<string, string> = {}) => (
    <label className="block">
      <span className="font-display text-[1.1rem] font-extrabold">{label}</span>
      <input
        name={name}
        type={type}
        className="field mt-2"
        aria-invalid={errors[name] ? true : undefined}
        aria-describedby={errors[name] ? `${name}-err` : undefined}
        onBlur={(e) => onBlur(name, e.target.value)}
        {...extra}
      />
      {errors[name] && (
        <span id={`${name}-err`} className="mt-1 block text-sm font-bold text-error">
          {errors[name]}
        </span>
      )}
    </label>
  );

  return (
    <form ref={form} noValidate onSubmit={onSubmit} className="rounded-2xl bg-bg-muted p-6 md:p-7">
      <div className="grid gap-x-7 gap-y-5 md:grid-cols-2">
        {field("company", f.company, "text", { autoComplete: "organization" })}
        {field("name", f.name, "text", { autoComplete: "name" })}
        {field("email", f.email, "email", { autoComplete: "email", inputMode: "email" })}
        {field("phone", f.phone, "tel", { autoComplete: "tel", inputMode: "tel" })}
        <label className="block md:col-span-2">
          <span className="font-display text-[1.1rem] font-extrabold">{f.message}</span>
          <textarea
            name="message"
            rows={4}
            placeholder={f.messagePlaceholder}
            className="field mt-2 resize-y"
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={errors.message ? "message-err" : undefined}
            onBlur={(e) => onBlur("message", e.target.value)}
          />
          {errors.message && (
            <span id="message-err" className="mt-1 block text-sm font-bold text-error">
              {errors.message}
            </span>
          )}
        </label>
      </div>
      <p className="mt-5 text-sm">
        <Txt>{f.privacy}</Txt>
      </p>
      <button type="submit" className="btn btn-primary btn-lg mt-6">
        {f.submit} <ArrowRight className="h-4 w-4" strokeWidth={3} aria-hidden />
      </button>
      <p role="status" className="mt-4 min-h-6">
        {status && <Txt>{status}</Txt>}
      </p>
    </form>
  );
}
