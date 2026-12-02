"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { AlertCircle, ArrowRight, CheckCircle2, ChevronDown, Loader2, ShieldAlert } from "lucide-react";
import { budgetRanges, organizationTypes, projectTypes, timelines } from "@/content/contact";
import { siteConfig } from "@/content/site";
import {
  contactFields,
  validateContact,
  type ContactErrors,
  type ContactField,
  type ContactInput,
} from "@/lib/contact-schema";
import { cn } from "@/lib/cn";

const initialValues: ContactInput = {
  name: "",
  email: "",
  company: "",
  website: "",
  organizationType: "",
  projectType: "",
  description: "",
  budget: "",
  timeline: "",
};

type Status = "idle" | "submitting" | "success" | "error";

const inputBase =
  "block w-full rounded-xl border bg-white px-3.5 text-[15px] text-ink shadow-[0_1px_2px_rgb(16_28_53/0.04)] transition-[border-color,box-shadow] placeholder:text-subtle focus:outline-none focus:ring-4";
const inputOk = "border-line-strong hover:border-[#bcc6d6] focus:border-brand-600 focus:ring-brand-600/15";
const inputErr = "border-red-400 focus:border-red-500 focus:ring-red-500/15";

export function ContactForm() {
  const [values, setValues] = useState<ContactInput>(initialValues);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState("");
  const startedAt = useRef(0);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  // Record when the form became interactive (used server-side as a light bot check).
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const setField = (field: ContactField, value: string) => {
    const next = { ...values, [field]: value };
    setValues(next);
    // After the first submit attempt, re-validate live so errors clear as they're fixed.
    if (submitted) setErrors(validateContact(next).errors);
  };

  const onBlur = (field: ContactField) => {
    if (submitted) return;
    const fieldError = validateContact(values).errors[field];
    // Only surface on blur once the user has typed something — don't scold empty fields.
    if (values[field] !== "" || errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: fieldError }));
    }
  };

  const focusFirstError = (errs: ContactErrors) => {
    const first = contactFields.find((f) => errs[f]);
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
    setServerMessage(null);

    const { data, errors: errs } = validateContact(values);
    setErrors(errs);
    if (!data) {
      focusFirstError(errs);
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, nickname: honeypot, startedAt: startedAt.current }),
      });
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; errors?: ContactErrors; message?: string };

      if (res.ok && body.ok) {
        setStatus("success");
        requestAnimationFrame(() => successRef.current?.focus());
        return;
      }
      if (body.errors && Object.keys(body.errors).length) {
        setErrors(body.errors);
        focusFirstError(body.errors);
      }
      setServerMessage(body.message ?? "Something went wrong sending your inquiry.");
      setStatus("error");
    } catch {
      setServerMessage("We couldn't reach the server. Check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="flex min-h-[520px] flex-col items-start justify-center px-2 py-10 sm:px-6">
        <span className="flex size-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 ring-1 ring-emerald-600/20">
          <CheckCircle2 className="size-6" aria-hidden />
        </span>
        <h2
          ref={successRef}
          tabIndex={-1}
          className="mt-6 text-[1.7rem] leading-tight font-semibold tracking-[-0.02em] text-ink focus:outline-none"
        >
          Thanks, {values.name.split(" ")[0]} — we&rsquo;ve received your inquiry.
        </h2>
        <p className="mt-4 max-w-md text-[16px] leading-relaxed text-muted">
          We&rsquo;ll review what you shared and reply to <strong className="text-ink">{values.email}</strong> to
          set up a conversation. If anything changes in the meantime, email us at{" "}
          <a href={`mailto:${siteConfig.email}`} className="font-medium text-brand-700 hover:text-brand-800">
            {siteConfig.email}
          </a>
          .
        </p>
        <Link
          href="/services"
          className="group mt-8 inline-flex items-center gap-1.5 text-[14.5px] font-medium text-brand-700 hover:text-brand-800"
        >
          Explore our services while you wait
          <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    );
  }

  const errorCount = contactFields.filter((f) => errors[f]).length;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-describedby="form-phi-note" className="space-y-5">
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
        <Field id="name" label="Name" error={errors.name}>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={(e) => setField("name", e.target.value)}
            onBlur={() => onBlur("name")}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={cn(inputBase, "h-11", errors.name ? inputErr : inputOk)}
          />
        </Field>
        <Field id="email" label="Work email" error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => setField("email", e.target.value)}
            onBlur={() => onBlur("email")}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={cn(inputBase, "h-11", errors.email ? inputErr : inputOk)}
          />
        </Field>
        <Field id="company" label="Company" error={errors.company}>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            value={values.company}
            onChange={(e) => setField("company", e.target.value)}
            onBlur={() => onBlur("company")}
            aria-invalid={!!errors.company}
            aria-describedby={errors.company ? "company-error" : undefined}
            className={cn(inputBase, "h-11", errors.company ? inputErr : inputOk)}
          />
        </Field>
        <Field id="website" label="Website" optional error={errors.website}>
          <input
            id="website"
            name="website"
            type="text"
            inputMode="url"
            autoComplete="url"
            placeholder="example.com"
            value={values.website}
            onChange={(e) => setField("website", e.target.value)}
            onBlur={() => onBlur("website")}
            aria-invalid={!!errors.website}
            aria-describedby={errors.website ? "website-error" : undefined}
            className={cn(inputBase, "h-11", errors.website ? inputErr : inputOk)}
          />
        </Field>

        <SelectField
          id="organizationType"
          label="Organization type"
          options={organizationTypes}
          value={values.organizationType}
          error={errors.organizationType}
          onChange={(v) => setField("organizationType", v)}
          onBlur={() => onBlur("organizationType")}
        />
        <SelectField
          id="projectType"
          label="What do you need help with?"
          options={projectTypes}
          value={values.projectType}
          error={errors.projectType}
          onChange={(v) => setField("projectType", v)}
          onBlur={() => onBlur("projectType")}
        />
      </div>

      <Field
        id="description"
        label="Project description"
        error={errors.description}
        hint="What's not working, what you'd like to build, and which systems are involved."
      >
        <textarea
          id="description"
          name="description"
          rows={6}
          value={values.description}
          onChange={(e) => setField("description", e.target.value)}
          onBlur={() => onBlur("description")}
          aria-invalid={!!errors.description}
          aria-describedby={cn("description-hint", errors.description && "description-error")}
          className={cn(inputBase, "resize-y py-3 leading-relaxed", errors.description ? inputErr : inputOk)}
        />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <SelectField
          id="budget"
          label="Estimated budget"
          options={budgetRanges}
          value={values.budget}
          error={errors.budget}
          onChange={(v) => setField("budget", v)}
          onBlur={() => onBlur("budget")}
        />
        <SelectField
          id="timeline"
          label="Preferred timeline"
          options={timelines}
          value={values.timeline}
          error={errors.timeline}
          onChange={(v) => setField("timeline", v)}
          onBlur={() => onBlur("timeline")}
        />
      </div>

      {/* Honeypot — hidden from people and assistive tech; bots tend to fill it. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="nickname">Leave this field empty</label>
        <input
          id="nickname"
          name="nickname"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div
        id="form-phi-note"
        className="flex gap-3 rounded-xl border border-amber-200/80 bg-amber-50/70 px-4 py-3 text-[13.5px] leading-relaxed text-amber-900"
      >
        <ShieldAlert aria-hidden className="mt-0.5 size-4 shrink-0 text-amber-600" />
        <p>
          <strong className="font-semibold">Please don&rsquo;t include patient information.</strong> This form is
          not intended for protected health information (PHI) or other sensitive data — just describe the
          problem in general terms.
        </p>
      </div>

      {status === "error" && serverMessage && (
        <div
          role="alert"
          className="flex gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[14px] text-red-800"
        >
          <AlertCircle aria-hidden className="mt-0.5 size-4 shrink-0" />
          <p>
            {serverMessage} You can also email us directly at{" "}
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
              Submit Project Inquiry
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
            </>
          )}
        </button>
        <p className="text-[12.5px] leading-relaxed text-subtle sm:max-w-[16rem] sm:text-right">
          By submitting, you agree to our{" "}
          <Link href="/privacy" className="underline underline-offset-2 hover:text-ink">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
      <p aria-live="polite" className="sr-only">
        {status === "submitting" ? "Sending your inquiry…" : ""}
      </p>
    </form>
  );
}

function Field({
  id,
  label,
  optional,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 flex items-baseline justify-between text-[14px] font-medium text-ink">
        {label}
        {optional && <span className="text-[12.5px] font-normal text-subtle">Optional</span>}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-[12.5px] text-subtle">
          {hint}
        </p>
      )}
      {hint && error && (
        <p id={`${id}-hint`} className="sr-only">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 flex items-center gap-1.5 text-[13px] text-red-700">
          <AlertCircle aria-hidden className="size-3.5 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

function SelectField({
  id,
  label,
  options,
  value,
  error,
  onChange,
  onBlur,
}: {
  id: ContactField;
  label: string;
  options: readonly string[];
  value: string;
  error?: string;
  onChange: (v: string) => void;
  onBlur: () => void;
}) {
  return (
    <Field id={id} label={label} error={error}>
      <div className="relative">
        <select
          id={id}
          name={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={cn(
            inputBase,
            "h-11 appearance-none pr-10",
            value === "" && "text-subtle",
            error ? inputErr : inputOk,
          )}
        >
          <option value="" disabled>
            Select…
          </option>
          {options.map((o) => (
            <option key={o} value={o} className="text-ink">
              {o}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden
          className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-subtle"
        />
      </div>
    </Field>
  );
}
