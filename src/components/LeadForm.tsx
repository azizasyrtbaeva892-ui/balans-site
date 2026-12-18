"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { waLink } from "@/config/site";
import type { Dict } from "@/content";
import { WhatsAppIcon } from "./ui";
import { track } from "@/lib/track";

type Props = {
  t: Dict["common"];
  variant: "consult" | "offer";
  privacyHref: string;
  page: string;
};

type Status = "idle" | "sending" | "ok" | "error";

const inputCls =
  "mt-1.5 block w-full rounded-xl border border-line bg-white px-4 py-3 text-base text-ink outline-none transition-[border-color,box-shadow] placeholder:text-muted/70 focus:border-navy focus:ring-4 focus:ring-navy/10 aria-[invalid=true]:border-red";
const labelCls = "block text-sm font-medium text-navy";

function Select({ name, label, options }: { name: string; label: string; options: string[] }) {
  return (
    <label className={labelCls}>
      {label}
      <select name={name} className={`${inputCls} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 20 20%22><path d=%22M5 8l5 5 5-5%22 fill=%22none%22 stroke=%22%230f2747%22 stroke-width=%221.6%22/></svg>')] bg-[length:18px] bg-[right_14px_center] bg-no-repeat pr-10`} defaultValue="">
        <option value="">—</option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}

export function LeadForm({ t, variant, privacyHref, page }: Props) {
  const f = t.forms;
  const startedAt = useRef(0);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") || "").trim();
    const phone = String(fd.get("phone") || "").replace(/[^\d+]/g, "");
    const errs: Record<string, string> = {};
    if (name.length < 2) errs.name = f.errors.name;
    if (phone.replace(/\D/g, "").length < 9) errs.phone = f.errors.phone;
    if (!fd.get("consent")) errs.consent = f.errors.consent;
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...Object.fromEntries(fd.entries()),
          form: variant,
          page,
          elapsed: Date.now() - startedAt.current,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("ok");
      track("generate_lead", { form: variant, page_path: page });
    } catch {
      setStatus("error");
    }
  }

  if (status === "ok") {
    return (
      <div role="status" className="flex flex-col items-center gap-4 py-10 text-center">
        <CheckCircle2 className="h-12 w-12 text-navy" aria-hidden="true" />
        <p className="max-w-sm text-lg text-navy">{f.success}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      {/* honeypot */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className={labelCls}>
          {f.fields.name} <span className="text-red">*</span>
          <input name="name" autoComplete="name" className={inputCls} aria-invalid={!!errors.name} aria-describedby={errors.name ? `${variant}-name-err` : undefined} />
          {errors.name && <span id={`${variant}-name-err`} className="mt-1 block text-sm text-red">{errors.name}</span>}
        </label>
        <label className={labelCls}>
          {f.fields.phone} <span className="text-red">*</span>
          <input name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder={f.fields.phonePlaceholder} className={inputCls} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? `${variant}-phone-err` : undefined} />
          {errors.phone && <span id={`${variant}-phone-err`} className="mt-1 block text-sm text-red">{errors.phone}</span>}
        </label>
      </div>

      {variant === "consult" ? (
        <Select name="business" label={f.fields.business} options={f.fields.businessOptions} />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          <Select name="business" label={f.fields.business} options={f.fields.businessOptions.slice(0, 2)} />
          <Select name="regime" label={f.fields.regime} options={f.fields.regimeOptions} />
          <Select name="vat" label={f.fields.vat} options={f.fields.vatOptions} />
          <Select name="staff" label={f.fields.staff} options={f.fields.staffOptions} />
          <Select name="ops" label={f.fields.ops} options={f.fields.opsOptions} />
          <Select name="ved" label={f.fields.ved} options={f.fields.vedOptions} />
        </div>
      )}

      <label className={labelCls}>
        {f.fields.message}
        <textarea name="message" rows={3} className={`${inputCls} resize-y`} />
      </label>

      <label className="flex items-start gap-3 text-sm text-graphite">
        <input type="checkbox" name="consent" value="yes" className="mt-0.5 h-5 w-5 shrink-0 accent-navy" aria-invalid={!!errors.consent} />
        <span>
          {f.fields.consentBefore}
          <Link href={privacyHref} className="text-navy underline underline-offset-2" target="_blank">
            {f.fields.consentLink}
          </Link>
          {errors.consent && <span className="mt-1 block text-red">{errors.consent}</span>}
        </span>
      </label>

      {status === "error" && (
        <p role="alert" className="flex items-start gap-2 rounded-xl bg-red-50 p-3 text-sm text-red-700">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          {f.error}
        </p>
      )}

      <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center">
        <button type="submit" disabled={status === "sending"} className="btn-primary w-full disabled:opacity-60 sm:w-auto">
          {status === "sending" ? f.sending : variant === "consult" ? f.consult.submit : f.offer.submit}
        </button>
        <p className="text-sm text-muted">
          {f.fields.orWhatsapp}{" "}
          <a href={waLink(t.whatsappText)} target="_blank" rel="noopener" data-track="click_whatsapp" className="inline-flex items-center gap-1 font-semibold text-navy underline underline-offset-2">
            <WhatsAppIcon className="h-4 w-4" /> WhatsApp
          </a>
        </p>
      </div>
    </form>
  );
}
