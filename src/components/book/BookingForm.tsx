"use client";

import * as React from "react";
import Image from "next/image";
import { toast, Toaster } from "sonner";
import { artists, bookPage, site, ui } from "@/content/site";
import { cn } from "@/lib/utils";

// Fallback form, shown only when NEXT_PUBLIC_BOOKING_EMBED_URL is empty.
// Same white card and 2-step look as the Keep The Fees embed. Posts to /api/book.

const f = bookPage.form;
const input =
  "block w-full rounded-lg border border-[#d4d4d8] bg-white px-3.5 py-2.5 text-[15px] text-[#18181b] placeholder:text-[#a1a1aa] focus:border-[#18181b] focus:outline-none focus-visible:outline-2 focus-visible:outline-crimson";
const labelCls = "mb-1.5 block text-sm font-medium text-[#18181b]";

function Label({ htmlFor, children, required }: { htmlFor: string; children: React.ReactNode; required?: boolean }) {
  return (
    <label htmlFor={htmlFor} className={labelCls}>
      {children}
      {required ? <span className="ml-1.5 text-red-600">*</span> : null}
    </label>
  );
}

export function BookingForm() {
  const [step, setStep] = React.useState<1 | 2>(1);
  const [sending, setSending] = React.useState(false);
  const formRef = React.useRef<HTMLFormElement>(null);
  const step1Ref = React.useRef<HTMLDivElement>(null);

  const next = () => {
    const fields = step1Ref.current?.querySelectorAll<HTMLInputElement>("input[required]") ?? [];
    for (const el of Array.from(fields)) {
      if (!el.reportValidity()) return;
    }
    setStep(2);
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (step === 1) return next();
    const data = new FormData(e.currentTarget);
    const files = data.getAll("references").filter((x) => x instanceof File && x.size > 0);
    if (files.length > 5) {
      toast.error(f.fields.references.label);
      return;
    }
    setSending(true);
    try {
      const res = await fetch("/api/book", { method: "POST", body: data });
      if (!res.ok) throw new Error(String(res.status));
      toast.success(f.success);
      formRef.current?.reset();
      setStep(1);
    } catch {
      toast.error(f.error);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="overflow-hidden rounded-xl bg-white text-[#18181b]">
      <Toaster position="top-center" richColors />
      <div className="flex items-center gap-4 border-b border-[#e4e4e7] px-6 py-4 md:px-20">
        <Image src={site.logo.src} alt={site.logo.alt} width={36} height={44} className="h-11 w-9" />
        <div>
          <p className="text-lg font-semibold leading-tight">{f.cardTitle}</p>
          <p className="text-sm text-[#52525b]">{f.cardSub}</p>
        </div>
      </div>

      <ol className="mt-5 flex items-start justify-center gap-4" aria-label={ui.stepsLabel}>
        {f.steps.map((s, i) => {
          const n = i + 1;
          const active = step === n;
          return (
            <React.Fragment key={s}>
              {i > 0 ? <li aria-hidden className="mt-5 h-px w-12 bg-[#e4e4e7]" /> : null}
              <li className="flex flex-col items-center" aria-current={active ? "step" : undefined}>
                <span
                  className={cn(
                    "flex size-9 items-center justify-center rounded-full text-sm",
                    active ? "bg-[#18181b] text-white ring-2 ring-[#18181b] ring-offset-2" : "bg-[#f4f4f5] text-[#71717a]",
                  )}
                >
                  {n}
                </span>
                <span className={cn("mt-2 text-xs", active ? "font-medium text-[#18181b]" : "text-[#71717a]")}>{s}</span>
              </li>
            </React.Fragment>
          );
        })}
      </ol>

      <form ref={formRef} onSubmit={onSubmit} className="px-4 pb-8 pt-6 md:px-20">
        <div className="text-center">
          <h2 className="text-2xl font-bold">{step === 1 ? f.step1Title : f.step2Title}</h2>
          <p className="mt-2 text-sm text-[#71717a]">
            {f.step1Sub.split("*")[0]}
            <span className="text-red-600">*</span>
            {f.step1Sub.split("*")[1]}
          </p>
        </div>

        <div className="mt-6 rounded-xl border border-[#e4e4e7] p-6">
          <div ref={step1Ref} hidden={step !== 1} className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="firstName" required>{f.fields.firstName.label}</Label>
              <input id="firstName" name="firstName" required autoComplete="given-name" placeholder={f.fields.firstName.placeholder} className={input} />
            </div>
            <div>
              <Label htmlFor="lastName" required>{f.fields.lastName.label}</Label>
              <input id="lastName" name="lastName" required autoComplete="family-name" placeholder={f.fields.lastName.placeholder} className={input} />
            </div>
            <div>
              <Label htmlFor="email" required>{f.fields.email.label}</Label>
              <input id="email" name="email" type="email" required autoComplete="email" placeholder={f.fields.email.placeholder} className={input} />
            </div>
            <div>
              <Label htmlFor="phone" required>{f.fields.phone.label}</Label>
              <input id="phone" name="phone" type="tel" required autoComplete="tel" placeholder={f.fields.phone.placeholder} className={input} />
            </div>
          </div>

          <div hidden={step !== 2} className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="placement">{f.fields.placement.label}</Label>
              <input id="placement" name="placement" className={input} />
            </div>
            <div>
              <Label htmlFor="size">{f.fields.size.label}</Label>
              <select id="size" name="size" className={input} defaultValue="">
                <option value="" disabled>
                  —
                </option>
                {f.fields.size.options.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </div>
            <div>
              <Label htmlFor="style">{f.fields.style.label}</Label>
              <input id="style" name="style" className={input} />
            </div>
            <div>
              <Label htmlFor="artist">{f.fields.artist.label}</Label>
              <select id="artist" name="artist" className={input} defaultValue={artists[0]?.name}>
                {artists.map((a) => (
                  <option key={a.slug}>{a.name}</option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="description">{f.fields.description.label}</Label>
              <textarea id="description" name="description" rows={4} className={input} />
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="references">{f.fields.references.label}</Label>
              <input id="references" name="references" type="file" accept="image/*" multiple className={cn(input, "py-2")} />
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="days">{f.fields.days.label}</Label>
              <input id="days" name="days" className={input} />
            </div>
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          {step === 2 ? (
            <button
              type="button"
              onClick={() => setStep(1)}
              className="flex-1 cursor-pointer rounded-lg border border-[#d4d4d8] py-3 font-semibold text-[#18181b] hover:bg-[#f4f4f5]"
            >
              {f.back}
            </button>
          ) : null}
          <button
            type="submit"
            disabled={sending}
            className="flex-1 cursor-pointer rounded-lg bg-[#18181b] py-3 font-semibold text-white hover:bg-[#27272a] disabled:opacity-60"
          >
            {step === 1 ? f.continue : f.submit}
          </button>
        </div>
      </form>
    </div>
  );
}
