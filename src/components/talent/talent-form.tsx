"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { AlertCircle, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { Field, SelectField, inputBase, inputErr, inputOk } from "@/components/forms/fields";
import { availabilityOptions, experienceOptions, talentTrackOptions } from "@/content/company";
import { siteConfig } from "@/content/site";
import {
  talentFields,
  validateTalent,
  type TalentErrors,
  type TalentField,
  type TalentInput,
} from "@/lib/talent-schema";
import { cn } from "@/lib/cn";

const initialValues: TalentInput = {
  name: "",
  email: "",
  location: "",
  track: "",
  experience: "",
  availability: "",
  profileUrl: "",
  about: "",
};

type Status = "idle" | "submitting" | "success" | "error";

export function TalentForm() {
  const [values, setValues] = useState<TalentInput>(initialValues);
  const [errors, setErrors] = useState<TalentErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState("");
  const startedAt = useRef(0);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const setField = (field: TalentField, value: string) => {
    const next = { ...values, [field]: value };
    setValues(next);
    if (submitted) setErrors(validateTalent(next).errors);
  };

  const onBlur = (field: TalentField) => {
    if (submitted) return;
    const fieldError = validateTalent(values).errors[field];
    if (values[field] !== "" || errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: fieldError }));
    }
  };

  const focusFirstError = (errs: TalentErrors) => {
    const first = talentFields.find((f) => errs[f]);
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
    setServerMessage(null);

    const { data, errors: errs } = validateTalent(values);
    setErrors(errs);
    if (!data) {
      focusFirstError(errs);
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/talent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, nickname: honeypot, startedAt: startedAt.current }),
      });
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; errors?: TalentErrors; message?: string };

      if (res.ok && body.ok) {
        setStatus("success");
        requestAnimationFrame(() => successRef.current?.focus());
        return;
      }
      if (body.errors && Object.keys(body.errors).length) {
        setErrors(body.errors);
        focusFirstError(body.errors);
      }
      setServerMessage(body.message ?? "Something went wrong sending your application.");
      setStatus("error");
    } catch {
      setServerMessage("We couldn't reach the server. Check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="flex min-h-[420px] flex-col items-start justify-center px-2 py-10 sm:px-6">
        <span className="flex size-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 ring-1 ring-emerald-600/20">
          <CheckCircle2 className="size-6" aria-hidden />
        </span>
        <h3
          ref={successRef}
          tabIndex={-1}
          className="mt-6 text-[1.7rem] leading-tight font-semibold tracking-[-0.02em] text-ink focus:outline-none"
        >
          Thanks, {values.name.split(" ")[0]} — your application is in.
        </h3>
        <p className="mt-4 max-w-md text-[16px] leading-relaxed text-muted">
          We review every application and will reply to <strong className="text-ink">{values.email}</strong> if
          there&rsquo;s a fit for the next step.
        </p>
        <Link
          href="/doctrine"
          className="group mt-8 inline-flex items-center gap-1.5 text-[14.5px] font-medium text-brand-700 hover:text-brand-800"
        >
          Read our doctrine
          <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    );
  }

  const errorCount = talentFields.filter((f) => errors[f]).length;

  const text = (field: TalentField, label: string, opts: { type?: string; autoComplete?: string; placeholder?: string; optional?: boolean; inputMode?: "email" | "url" } = {}) => (
    <Field id={field} label={label} optional={opts.optional} error={errors[field]}>
      <input
        id={field}
        name={field}
        type={opts.type ?? "text"}
        inputMode={opts.inputMode}
        autoComplete={opts.autoComplete}
        placeholder={opts.placeholder}
        value={values[field]}
        onChange={(e) => setField(field, e.target.value)}
        onBlur={() => onBlur(field)}
        aria-invalid={!!errors[field]}
        aria-describedby={errors[field] ? `${field}-error` : undefined}
        className={cn(inputBase, "h-11", errors[field] ? inputErr : inputOk)}
      />
    </Field>
  );

  const select = (field: TalentField, label: string, options: readonly string[]) => (
    <SelectField
      id={field}
      label={label}
      options={options}
      value={values[field]}
      error={errors[field]}
      onChange={(v) => setField(field, v)}
      onBlur={() => onBlur(field)}
    />
  );

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-5">
      {submitted && errorCount > 0 && (
        <div
          role="alert"
          className="flex gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[14px] text-red-800"
        >
          <AlertCircle aria-hidden className="mt-0.5 size-4 shrink-0" />
          Please fix {errorCount === 1 ? "the highlighted field" : `the ${errorCount} highlighted fields`} below.
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        {text("name", "Name", { autoComplete: "name" })}
        {text("email", "Email", { type: "email", inputMode: "email", autoComplete: "email" })}
        {text("location", "Location", { autoComplete: "address-level2", placeholder: "City, state or country" })}
        {select("track", "Track", talentTrackOptions)}
        {select("experience", "Years of experience", experienceOptions)}
        {select("availability", "Availability", availabilityOptions)}
      </div>

      {text("profileUrl", "LinkedIn, GitHub, or portfolio", {
        inputMode: "url",
        autoComplete: "url",
        placeholder: "linkedin.com/in/you",
        optional: true,
      })}

      <Field
        id="about"
        label="Tell us about something you've built or improved"
        error={errors.about}
        hint="What was the problem, what did you do, and what changed as a result?"
      >
        <textarea
          id="about"
          name="about"
          rows={6}
          value={values.about}
          onChange={(e) => setField("about", e.target.value)}
          onBlur={() => onBlur("about")}
          aria-invalid={!!errors.about}
          aria-describedby={cn("about-hint", errors.about && "about-error")}
          className={cn(inputBase, "resize-y py-3 leading-relaxed", errors.about ? inputErr : inputOk)}
        />
      </Field>

      {/* Honeypot — hidden from people and assistive tech; bots tend to fill it. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="talent-nickname">Leave this field empty</label>
        <input
          id="talent-nickname"
          name="nickname"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {status === "error" && serverMessage && (
        <div
          role="alert"
          className="flex gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[14px] text-red-800"
        >
          <AlertCircle aria-hidden className="mt-0.5 size-4 shrink-0" />
          <p>
            {serverMessage} You can also email us at{" "}
            <a href={`mailto:${siteConfig.email}`} className="font-semibold underline underline-offset-2">
              {siteConfig.email}
            </a>
            .
          </p>
        </div>
      )}

      <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand-600 px-7 text-[15px] font-medium text-white shadow-[0_1px_0_rgb(255_255_255/0.18)_inset,0_1px_2px_rgb(16_28_53/0.2),0_6px_16px_-6px_rgb(53_106_230/0.6)] transition-colors hover:bg-brand-700 disabled:cursor-wait disabled:opacity-80"
        >
          {status === "submitting" ? (
            <>
              <Loader2 aria-hidden className="size-4 animate-spin" />
              Sending…
            </>
          ) : (
            <>
              Apply to the Network
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
            </>
          )}
        </button>
        <p className="text-[12.5px] leading-relaxed text-subtle sm:max-w-[16rem] sm:text-right">
          By applying, you agree to our{" "}
          <Link href="/privacy" className="underline underline-offset-2 hover:text-ink">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
      <p aria-live="polite" className="sr-only">
        {status === "submitting" ? "Sending your application…" : ""}
      </p>
    </form>
  );
}
