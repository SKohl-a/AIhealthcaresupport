import type { ReactNode } from "react";
import { AlertCircle, ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

/** Shared form primitives for the project inquiry and talent application forms. */

export const inputBase =
  "block w-full rounded-xl border bg-white px-3.5 text-[15px] text-ink shadow-[0_1px_2px_rgb(16_28_53/0.04)] transition-[border-color,box-shadow] placeholder:text-subtle focus:outline-none focus:ring-4";
export const inputOk = "border-line-strong hover:border-[#bcc6d6] focus:border-brand-600 focus:ring-brand-600/15";
export const inputErr = "border-red-400 focus:border-red-500 focus:ring-red-500/15";

export function Field({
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

export function SelectField({
  id,
  label,
  options,
  value,
  error,
  onChange,
  onBlur,
}: {
  id: string;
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
