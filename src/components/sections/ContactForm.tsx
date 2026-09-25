"use client";

import { useEffect, useId, useState, type FormEvent } from "react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { cn } from "@/lib/cn";

type FormDict = Dictionary["contact"]["form"];
type Service = { id: string; name: string };
type Status = "idle" | "sending" | "success" | "error";

const OTHER = "other";
const KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

const field =
  "w-full rounded-md border border-line bg-ink/60 px-3.5 text-[0.9375rem] text-bone placeholder:text-fog transition-colors duration-200 hover:border-line-strong focus:border-signal focus:outline-none aria-invalid:border-[#e5484d]";

/**
 * 4 fields: name · email · service (3 services or "something else" → free text) · brief.
 * Sends through Web3Forms (NEXT_PUBLIC_WEB3FORMS_KEY). "Discuss this service" buttons pre-select the service.
 */
export function ContactForm({ dict, services }: { dict: FormDict; services: Service[] }) {
  const id = useId();
  const [service, setService] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Pre-select the service when a "Discuss this service" button is clicked.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.("[data-service]");
      const value = el?.getAttribute("data-service");
      if (value) setService(value);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const other = String(data.get("other") ?? "").trim();
    const brief = String(data.get("brief") ?? "").trim();

    const next: Record<string, string> = {};
    if (!name) next.name = dict.required;
    if (!email) next.email = dict.required;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = dict.invalidEmail;
    if (!service) next.service = dict.required;
    if (service === OTHER && !other) next.other = dict.required;
    if (!brief) next.brief = dict.required;
    setErrors(next);
    if (Object.keys(next).length) {
      requestAnimationFrame(() => form.querySelector<HTMLElement>("[aria-invalid='true']")?.focus());
      return;
    }

    const serviceLabel = service === OTHER ? other : services.find((s) => s.id === service)?.name ?? service;
    setStatus("sending");
    try {
      if (!KEY) throw new Error("Missing NEXT_PUBLIC_WEB3FORMS_KEY");
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: KEY,
          subject: `Portfolio enquiry: ${serviceLabel}`,
          from_name: "Portfolio contact form",
          name,
          email,
          service: serviceLabel,
          message: brief,
          botcheck: data.get("botcheck") ? "on" : "",
        }),
      });
      const json = (await res.json()) as { success?: boolean };
      if (!res.ok || !json.success) throw new Error("Send failed");
      setStatus("success");
      form.reset();
      setService("");
    } catch {
      setStatus("error");
    }
  };

  const err = (k: string) =>
    errors[k] ? (
      <p id={`${id}-${k}-err`} className="mt-1.5 text-xs text-[#e5484d]">
        {errors[k]}
      </p>
    ) : null;
  const a11y = (k: string) => ({
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `${id}-${k}-err` : undefined,
  });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      {/* honeypot for bots */}
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className="mb-1.5 block text-sm font-medium text-bone">
            {dict.name}
          </label>
          <input id={`${id}-name`} name="name" autoComplete="name" placeholder={dict.namePh} className={cn(field, "h-11")} {...a11y("name")} />
          {err("name")}
        </div>
        <div>
          <label htmlFor={`${id}-email`} className="mb-1.5 block text-sm font-medium text-bone">
            {dict.email}
          </label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            dir="ltr"
            autoComplete="email"
            placeholder={dict.emailPh}
            className={cn(field, "h-11 rtl:text-right")}
            {...a11y("email")}
          />
          {err("email")}
        </div>
      </div>

      <div>
        <label htmlFor={`${id}-service`} className="mb-1.5 block text-sm font-medium text-bone">
          {dict.service}
        </label>
        <div className={cn("grid gap-3", service === OTHER && "sm:grid-cols-2")}>
          <div className="relative">
            <select
              id={`${id}-service`}
              name="service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className={cn(field, "h-11 appearance-none pe-10", !service && "text-fog")}
              {...a11y("service")}
            >
              <option value="" disabled>
                {dict.servicePh}
              </option>
              {services.map((s) => (
                <option key={s.id} value={s.id} className="text-bone">
                  {s.name}
                </option>
              ))}
              <option value={OTHER} className="text-bone">
                {dict.other}
              </option>
            </select>
            <svg aria-hidden width="12" height="12" viewBox="0 0 12 12" className="pointer-events-none absolute end-3.5 top-1/2 -translate-y-1/2 text-mist">
              <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" fill="none" />
            </svg>
            {err("service")}
          </div>
          {service === OTHER && (
            <div>
              <input
                name="other"
                aria-label={dict.otherPh}
                placeholder={dict.otherPh}
                autoFocus
                className={cn(field, "h-11")}
                {...a11y("other")}
              />
              {err("other")}
            </div>
          )}
        </div>
      </div>

      <div>
        <label htmlFor={`${id}-brief`} className="mb-1.5 block text-sm font-medium text-bone">
          {dict.brief}
        </label>
        <textarea id={`${id}-brief`} name="brief" rows={4} placeholder={dict.briefPh} className={cn(field, "resize-none py-3 leading-relaxed")} {...a11y("brief")} />
        {err("brief")}
      </div>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex h-12 items-center justify-center gap-2.5 rounded-md bg-signal px-6 font-display text-[0.9375rem] font-semibold text-on-signal transition-colors hover:bg-signal-hover disabled:opacity-60"
        >
          {status === "sending" ? dict.sending : dict.submit}
          <svg aria-hidden width="14" height="14" viewBox="0 0 14 14" fill="none" className="transition-transform duration-300 group-hover:translate-x-[4px] rtl:-scale-x-100 rtl:group-hover:-translate-x-[4px]">
            <path d="M1 7h11M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
          </svg>
        </button>
        <p role="status" aria-live="polite" className={cn("text-sm", status === "success" ? "text-[#30a46c]" : "text-[#e5484d]")}>
          {status === "success" ? dict.success : status === "error" ? dict.error : ""}
        </p>
      </div>
    </form>
  );
}
