"use client";

import { AlertCircle, CheckCircle2, Loader2, Paperclip, Send } from "lucide-react";
import { createContext, useContext, useId, useRef, useState } from "react";
import { CDL_FILE, fileValue, formRules, validateField, validateForm, type FormErrors, type FormType } from "@/lib/forms";

type Ctx = { type: FormType; errors: FormErrors; validateOne: (name: string, value: string) => void };
const FormContext = createContext<Ctx | null>(null);

function useFormCtx() {
  const ctx = useContext(FormContext);
  if (!ctx) throw new Error("Form fields must be used inside <SmartForm>");
  return ctx;
}

type Status = "idle" | "submitting" | "success" | "error";

export function SmartForm({
  type,
  submitLabel,
  successTitle,
  successText,
  children,
}: {
  type: FormType;
  submitLabel: string;
  successTitle: string;
  successText: string;
  children: React.ReactNode;
}) {
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const validateOne = (name: string, value: string) => {
    const rule = formRules[type][name];
    if (!rule) return;
    const err = validateField(rule, value);
    setErrors((prev) => {
      const next = { ...prev };
      if (err) next[name] = err;
      else delete next[name];
      return next;
    });
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const values = Object.fromEntries(
      Array.from(formData.entries()).map(([k, v]) => [k, typeof v === "string" ? v : fileValue(v)]),
    );

    const found = validateForm(type, values);
    setErrors(found);
    if (Object.keys(found).length) {
      const first = Object.keys(formRules[type]).find((name) => found[name]);
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("submitting");
    setServerMessage("");
    try {
      // Sent as multipart form data so file uploads (CDL) travel with the other fields
      formData.set("type", type);
      const res = await fetch("/api/contact", { method: "POST", body: formData });
      const data = (await res.json().catch(() => ({}))) as { errors?: FormErrors; message?: string };
      if (!res.ok) {
        if (data.errors) setErrors(data.errors);
        setServerMessage(data.message ?? "Something went wrong. Please try again or call us.");
        setStatus("error");
        return;
      }
      form.reset();
      setStatus("success");
      requestAnimationFrame(() => successRef.current?.focus());
    } catch {
      setServerMessage("We couldn't send your message. Check your connection and try again, or call us.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="rounded-xl border-2 border-brand bg-brand/10 p-8 text-center outline-none sm:p-12"
      >
        <CheckCircle2 className="mx-auto size-14 text-brand-dark" aria-hidden />
        <h3 className="mt-4 text-3xl">{successTitle}</h3>
        <p className="mx-auto mt-3 max-w-md text-lg text-graphite">{successText}</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 font-semibold text-brand-ink underline underline-offset-4 hover:text-charcoal"
        >
          Send another
        </button>
      </div>
    );
  }

  const errorCount = Object.keys(errors).length;

  return (
    <FormContext.Provider value={{ type, errors, validateOne }}>
      <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
        {/* Honeypot: hidden from people, bots tend to fill it */}
        <div className="hidden" aria-hidden>
          <label>
            Website <input type="text" name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        {children}

        <div className="sm:col-span-2" aria-live="polite">
          {errorCount > 0 && (
            <p className="flex items-center gap-2 rounded-md bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
              <AlertCircle className="size-5 shrink-0" aria-hidden />
              Please fix {errorCount === 1 ? "the highlighted field" : `the ${errorCount} highlighted fields`}.
            </p>
          )}
          {status === "error" && serverMessage && errorCount === 0 && (
            <p className="flex items-center gap-2 rounded-md bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
              <AlertCircle className="size-5 shrink-0" aria-hidden />
              {serverMessage}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <button
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-brand px-8 py-4 font-display text-lg font-semibold tracking-wider text-charcoal uppercase shadow-sm transition-colors hover:bg-brand-dark hover:text-white disabled:cursor-wait disabled:opacity-70 sm:w-auto"
          >
            {status === "submitting" ? (
              <>
                <Loader2 className="size-5 animate-spin" aria-hidden /> Sending…
              </>
            ) : (
              <>
                {submitLabel} <Send className="size-5" aria-hidden />
              </>
            )}
          </button>
        </div>
      </form>
    </FormContext.Provider>
  );
}

const inputBase =
  "mt-1.5 block w-full rounded-md border bg-white px-3.5 py-3 text-base text-charcoal shadow-sm transition-colors placeholder:text-graphite/60 focus:border-brand-dark focus:ring-2 focus:ring-brand/40 focus:outline-none";

function useField(name: string) {
  const { type, errors, validateOne } = useFormCtx();
  const id = useId();
  const rule = formRules[type][name];
  const error = errors[name];
  const errorId = `${id}-error`;
  return {
    id,
    rule,
    error,
    errorId,
    required: !!rule?.required,
    inputProps: {
      id,
      name,
      "aria-invalid": error ? true : undefined,
      "aria-describedby": error ? errorId : undefined,
      required: !!rule?.required,
      onBlur: (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        if (e.target.value || error) validateOne(name, e.target.value);
      },
    },
    className: `${inputBase} ${error ? "border-red-600" : "border-black/15"}`,
  };
}

function Label({ htmlFor, label, required }: { htmlFor: string; label: string; required: boolean }) {
  return (
    <label htmlFor={htmlFor} className="text-sm font-semibold text-charcoal">
      {label}
      {required ? (
        <span className="text-red-700" aria-hidden>
          {" "}
          *
        </span>
      ) : (
        <span className="font-normal text-graphite"> (optional)</span>
      )}
    </label>
  );
}

function FieldError({ id, error }: { id: string; error?: string }) {
  if (!error) return null;
  return (
    <p id={id} className="mt-1.5 text-sm font-medium text-red-700">
      {error}
    </p>
  );
}

type Span = { full?: boolean };

export function TextField({
  name,
  label,
  type = "text",
  autoComplete,
  placeholder,
  inputMode,
  full,
  min,
}: {
  name: string;
  label: string;
  type?: string;
  autoComplete?: string;
  placeholder?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  min?: string;
} & Span) {
  const f = useField(name);
  return (
    <div className={full ? "sm:col-span-2" : undefined}>
      <Label htmlFor={f.id} label={label} required={f.required} />
      <input
        {...f.inputProps}
        type={type}
        autoComplete={autoComplete}
        placeholder={placeholder}
        inputMode={inputMode}
        min={min}
        className={f.className}
      />
      <FieldError id={f.errorId} error={f.error} />
    </div>
  );
}

export function SelectField({
  name,
  label,
  options,
  placeholder = "Select…",
  full,
}: { name: string; label: string; options: readonly string[]; placeholder?: string } & Span) {
  const f = useField(name);
  return (
    <div className={full ? "sm:col-span-2" : undefined}>
      <Label htmlFor={f.id} label={label} required={f.required} />
      <select {...f.inputProps} defaultValue="" className={`${f.className} appearance-auto`}>
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      <FieldError id={f.errorId} error={f.error} />
    </div>
  );
}

export function TextArea({
  name,
  label,
  placeholder,
  rows = 5,
}: {
  name: string;
  label: string;
  placeholder?: string;
  rows?: number;
}) {
  const f = useField(name);
  return (
    <div className="sm:col-span-2">
      <Label htmlFor={f.id} label={label} required={f.required} />
      <textarea {...f.inputProps} rows={rows} placeholder={placeholder} className={f.className} />
      <FieldError id={f.errorId} error={f.error} />
    </div>
  );
}

/** File upload (e.g. CDL photo or PDF). Validated as soon as a file is picked. */
export function FileField({ name, label, hint, full }: { name: string; label: string; hint?: string } & Span) {
  const f = useField(name);
  const { validateOne } = useFormCtx();
  const [fileName, setFileName] = useState("");
  const hintId = `${f.id}-hint`;
  return (
    <div className={full ? "sm:col-span-2" : undefined}>
      <Label htmlFor={f.id} label={label} required={f.required} />
      <label
        htmlFor={f.id}
        className={`mt-1.5 flex cursor-pointer items-center gap-3 rounded-md border-2 border-dashed bg-white px-4 py-4 text-base transition-colors hover:border-brand-dark focus-within:border-brand-dark focus-within:ring-2 focus-within:ring-brand/40 ${
          f.error ? "border-red-600" : "border-black/20"
        }`}
      >
        <Paperclip className="size-5 shrink-0 text-brand-dark" aria-hidden />
        <span className={`min-w-0 flex-1 truncate ${fileName ? "text-charcoal" : "text-graphite/70"}`}>
          {fileName || "Choose a photo or PDF…"}
        </span>
        <span className="shrink-0 rounded bg-charcoal px-3 py-1.5 text-sm font-semibold text-white">Browse</span>
        <input
          id={f.id}
          name={name}
          type="file"
          accept={CDL_FILE.accept}
          required={f.required}
          aria-invalid={f.error ? true : undefined}
          aria-describedby={[hint ? hintId : "", f.error ? f.errorId : ""].filter(Boolean).join(" ") || undefined}
          onChange={(e) => {
            const file = e.target.files?.[0];
            setFileName(file?.name ?? "");
            validateOne(name, fileValue(file));
          }}
          className="sr-only"
        />
      </label>
      {hint && (
        <p id={hintId} className="mt-1.5 text-sm text-graphite">
          {hint}
        </p>
      )}
      <FieldError id={f.errorId} error={f.error} />
    </div>
  );
}

export function Checkbox({ name, children }: { name: string; children: React.ReactNode }) {
  const f = useField(name);
  return (
    <div className="sm:col-span-2">
      <div className="flex items-start gap-3">
        <input
          id={f.id}
          name={name}
          type="checkbox"
          required={f.required}
          aria-invalid={f.error ? true : undefined}
          aria-describedby={f.error ? f.errorId : undefined}
          className="mt-1 size-5 shrink-0 accent-brand-dark"
        />
        <label htmlFor={f.id} className="text-sm leading-relaxed text-graphite">
          {children}
        </label>
      </div>
      <FieldError id={f.errorId} error={f.error} />
    </div>
  );
}

export function FieldGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="grid gap-5 sm:col-span-2 sm:grid-cols-2">
      <legend className="mb-1 flex w-full items-center gap-3 font-display text-lg font-semibold tracking-wider uppercase">
        {title}
        <span className="h-px flex-1 bg-black/10" aria-hidden />
      </legend>
      {children}
    </fieldset>
  );
}
