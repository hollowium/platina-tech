"use client";

import { useState, type FormEvent } from "react";
import { CONTACT } from "@/lib/site/content";
import { SectionHeading } from "@/components/site/ui/SectionHeading";
import { useReveal } from "@/hooks/site/use-reveal";
import { Check, AlertCircle, Loader2, ArrowRight, Mail, Phone, Linkedin, Twitter as XIcon } from "lucide-react";

type FormState = {
  name: string;
  email: string;
  company: string;
  service: string;
  message: string;
};

type Errors = Partial<Record<keyof FormState, string>>;

type Status = "idle" | "submitting" | "success" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const EMPTY: FormState = {
  name: "",
  email: "",
  company: "",
  service: "",
  message: "",
};

export function ContactPage() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMsg, setServerMsg] = useState<string>("");

  function validate(f: FormState): Errors {
    const e: Errors = {};
    if (!f.name.trim()) e.name = "Please tell us your name.";
    if (!f.email.trim()) e.email = "We need an email to reply.";
    else if (!EMAIL_RE.test(f.email)) e.email = "That email does not look right.";
    if (!f.service) e.service = "Pick the closest fit — it helps us route the reply.";
    if (!f.message.trim()) e.message = "Tell us a little about the project.";
    else if (f.message.trim().length < 20) e.message = "A bit more detail helps — at least 20 characters.";
    return e;
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const v = validate(form);
    setErrors(v);
    if (Object.keys(v).length > 0) return;

    setStatus("submitting");
    setServerMsg("");

    try {
      // Real backend: POST to /api/contact. The route validates again server-side,
      // rate-limits per IP, and stores the submission in memory (swap for a
      // database or inbox forwarder before launch — see the route file).
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      let data: { ok?: boolean; message?: string; error?: string; errors?: Record<string, string> } = {};
      try {
        data = await res.json();
      } catch {
        // non-JSON response
      }

      if (!res.ok || !data.ok) {
        setStatus("error");
        if (data.errors) {
          // Server-side validation errors — surface them inline.
          setErrors(data.errors as Errors);
          setServerMsg("Please fix the highlighted fields and try again.");
        } else {
          setServerMsg(
            data.error ||
              "Something went wrong sending the form. Try again, or email us directly."
          );
        }
        return;
      }

      setStatus("success");
      setForm(EMPTY);
      setServerMsg(
        data.message ||
          "Thanks. We read every inquiry and reply with a written scope or a straight answer."
      );
    } catch {
      setStatus("error");
      setServerMsg(
        "Network error sending the form. Try again, or email us directly."
      );
    }
  }

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) {
      setErrors((e) => ({ ...e, [key]: undefined }));
    }
  }

  return (
    <>
      {/* Hero */}
      <section
        className="relative overflow-hidden border-b border-[var(--bb-border)]"
        style={{ paddingTop: "clamp(120px, 16vh, 180px)", paddingBottom: "clamp(48px, 6vw, 80px)" }}
      >
        <div className="absolute inset-0 bb-hex-grid" aria-hidden="true" style={{ opacity: 0.5 }} />
        <div className="bb-container relative">
          <SectionHeading
            eyebrow="Contact"
            accentEyebrow
            title="Tell us what you are trying to build."
            subtitle={CONTACT.intro}
          />
        </div>
      </section>

      <section className="bb-section">
        <div className="bb-container">
          <div className="grid gap-10 md:gap-16 md:grid-cols-[1fr_1.3fr]">
            {/* Left: intro + direct contact + expectations */}
            <ContactInfo />

            {/* Right: form */}
            <ContactForm
              form={form}
              errors={errors}
              status={status}
              serverMsg={serverMsg}
              onSubmit={onSubmit}
              update={update}
              onReset={() => {
                setStatus("idle");
                setServerMsg("");
              }}
            />
          </div>
        </div>
      </section>
    </>
  );
}

function ContactInfo() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className="bb-reveal flex flex-col" style={{ gap: "1.5rem" }}>
      <div>
        <h2 className="bb-eyebrow mb-3">Direct</h2>
        <a
          href={`mailto:${CONTACT.email}`}
          className="bb-text-h3 inline-flex items-center transition-colors hover:text-[var(--bb-accent)]"
          style={{ color: "var(--bb-text-primary)", gap: "0.5rem" }}
        >
          <Mail size={18} style={{ color: "var(--bb-accent)" }} />
          {CONTACT.email}
        </a>
        <div className="mt-4 flex flex-col" style={{ gap: "0.5rem" }}>
          {CONTACT.phones.map((phone) => (
            <a
              key={phone}
              href={`tel:${phone}`}
              className="bb-text-body inline-flex items-center transition-colors hover:text-[var(--bb-accent)]"
              style={{ color: "var(--bb-text-secondary)", gap: "0.5rem" }}
            >
              <Phone size={16} style={{ color: "var(--bb-text-tertiary)" }} />
              {phone}
            </a>
          ))}
        </div>
        <div className="mt-5 flex items-center" style={{ gap: "1rem" }}>
          <a
            href={CONTACT.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="bb-text-small inline-flex items-center transition-colors hover:text-[var(--bb-accent)]"
            style={{ color: "var(--bb-text-tertiary)", gap: "0.4rem" }}
          >
            <Linkedin size={15} />
            LinkedIn
          </a>
          <a
            href={CONTACT.x}
            target="_blank"
            rel="noopener noreferrer"
            className="bb-text-small inline-flex items-center transition-colors hover:text-[var(--bb-accent)]"
            style={{ color: "var(--bb-text-tertiary)", gap: "0.4rem" }}
          >
            <XIcon size={15} />
            X
          </a>
        </div>
      </div>

      <div className="rounded-[var(--radius-md)] border border-[var(--bb-border)] bg-[var(--bb-bg-elevated)] p-6">
        <h3 className="bb-eyebrow mb-4">What happens after you submit</h3>
        <ol className="flex flex-col" style={{ gap: "0.875rem" }}>
          {CONTACT.expectations.map((exp, i) => (
            <li key={i} className="flex items-start" style={{ gap: "0.75rem" }}>
              <span
                className="shrink-0 flex items-center justify-center rounded-full bb-text-mono"
                style={{
                  width: 24,
                  height: 24,
                  background: "var(--bb-accent-muted)",
                  border: "1px solid var(--bb-accent)",
                  color: "var(--bb-accent)",
                  fontSize: "0.7rem",
                  fontWeight: 600,
                  marginTop: 2,
                }}
              >
                {i + 1}
              </span>
              <span className="bb-text-body" style={{ color: "var(--bb-text-secondary)" }}>
                {exp}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

interface ContactFormProps {
  form: FormState;
  errors: Errors;
  status: Status;
  serverMsg: string;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  update: <K extends keyof FormState>(key: K, value: FormState[K]) => void;
  onReset: () => void;
}

function ContactForm({
  form,
  errors,
  status,
  serverMsg,
  onSubmit,
  update,
  onReset,
}: ContactFormProps) {
  const ref = useReveal<HTMLDivElement>();
  const submitting = status === "submitting";
  const success = status === "success";
  const error = status === "error";

  return (
    <div ref={ref} className="bb-reveal">
      <form
        onSubmit={onSubmit}
        noValidate
        className="rounded-[var(--radius-lg)] border border-[var(--bb-border)] bg-[var(--bb-bg-elevated)] p-6 md:p-8"
        aria-label="Contact form"
      >
        {success ? (
          <SuccessState msg={serverMsg} onReset={onReset} />
        ) : (
          <>
            <div className="grid gap-5 md:grid-cols-2">
              <Field
                id="name"
                label="Name"
                required
                error={errors.name}
              >
                <input
                  id="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  disabled={submitting}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  className="bb-input"
                  placeholder="Your name"
                />
              </Field>

              <Field
                id="email"
                label="Email"
                required
                error={errors.email}
              >
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  disabled={submitting}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className="bb-input"
                  placeholder="you@company.com"
                />
              </Field>

              <Field id="company" label="Company" error={errors.company}>
                <input
                  id="company"
                  type="text"
                  autoComplete="organization"
                  value={form.company}
                  onChange={(e) => update("company", e.target.value)}
                  disabled={submitting}
                  className="bb-input"
                  placeholder="Company (optional)"
                />
              </Field>

              <Field
                id="service"
                label="Service interested in"
                required
                error={errors.service}
              >
                <select
                  id="service"
                  value={form.service}
                  onChange={(e) => update("service", e.target.value)}
                  disabled={submitting}
                  aria-invalid={!!errors.service}
                  aria-describedby={errors.service ? "service-error" : undefined}
                  className="bb-input"
                >
                  <option value="" disabled>
                    Pick one
                  </option>
                  {CONTACT.serviceOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            <div className="mt-5">
              <Field
                id="message"
                label="Message"
                required
                error={errors.message}
              >
                <textarea
                  id="message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => update("message", e.target.value)}
                  disabled={submitting}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  className="bb-input"
                  placeholder="What are you trying to build, fix, or automate?"
                  style={{ resize: "vertical", minHeight: 120 }}
                />
              </Field>
            </div>

            {error && (
              <div
                role="alert"
                className="mt-5 flex items-start rounded-[var(--radius-sm)] border p-3"
                style={{
                  borderColor: "var(--bb-danger)",
                  background: "rgba(255, 92, 92, 0.08)",
                  gap: "0.625rem",
                }}
              >
                <AlertCircle size={16} style={{ color: "var(--bb-danger)", marginTop: 2, flexShrink: 0 }} />
                <p className="bb-text-small" style={{ color: "var(--bb-text-primary)" }}>
                  {serverMsg}
                </p>
              </div>
            )}

            <div className="mt-6 flex items-center justify-between gap-4">
              <p className="bb-text-caption" style={{ color: "var(--bb-text-tertiary)" }}>
                We read every inquiry.
              </p>
              <button
                type="submit"
                disabled={submitting}
                className="bb-btn bb-btn--primary bb-btn--lg"
                style={{ minWidth: 160 }}
              >
                {submitting ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send message
                    <ArrowRight size={16} />
                  </>
                )}
              </button>
            </div>

            <style jsx>{`
              .bb-input {
                width: 100%;
                background: var(--bb-bg-base);
                border: 1px solid var(--bb-border);
                border-radius: var(--radius-sm);
                padding: 0.75rem 0.875rem;
                font-size: var(--text-body);
                color: var(--bb-text-primary);
                font-family: var(--font-inter), sans-serif;
                transition: border-color 180ms var(--ease-confident),
                  box-shadow 180ms var(--ease-confident);
                outline: none;
              }
              .bb-input::placeholder {
                color: var(--bb-text-tertiary);
              }
              .bb-input:hover:not(:disabled) {
                border-color: var(--bb-border-strong);
              }
              .bb-input:focus {
                border-color: var(--bb-accent);
                box-shadow: 0 0 0 3px rgba(255, 201, 60, 0.18);
              }
              .bb-input:disabled {
                opacity: 0.6;
                cursor: not-allowed;
              }
              .bb-input[aria-invalid="true"] {
                border-color: var(--bb-danger);
              }
              .bb-input[aria-invalid="true"]:focus {
                box-shadow: 0 0 0 3px rgba(255, 92, 92, 0.18);
              }
              select.bb-input {
                appearance: none;
                background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8' fill='none'%3E%3Cpath d='M1 1.5L6 6.5L11 1.5' stroke='%23A6A6AD' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
                background-repeat: no-repeat;
                background-position: right 0.875rem center;
                padding-right: 2.5rem;
              }
            `}</style>
          </>
        )}
      </form>
    </div>
  );
}

function Field({
  id,
  label,
  required,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col" style={{ gap: "0.4rem" }}>
      <label
        htmlFor={id}
        className="bb-text-small flex items-center"
        style={{ color: "var(--bb-text-secondary)", fontWeight: 500, gap: "0.25rem" }}
      >
        {label}
        {required && (
          <span style={{ color: "var(--bb-accent)" }} aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="bb-text-small flex items-center"
          style={{ color: "var(--bb-danger)", gap: "0.3rem" }}
        >
          <AlertCircle size={12} />
          {error}
        </p>
      )}
    </div>
  );
}

function SuccessState({ msg, onReset }: { msg: string; onReset: () => void }) {
  return (
    <div className="flex flex-col items-center text-center py-8" style={{ gap: "1rem" }}>
      <div
        className="flex items-center justify-center rounded-full"
        style={{
          width: 64,
          height: 64,
          background: "rgba(62, 207, 142, 0.12)",
          border: "1px solid var(--bb-success)",
        }}
      >
        <Check size={28} style={{ color: "var(--bb-success)" }} />
      </div>
      <h3 className="bb-text-h3" style={{ color: "var(--bb-text-primary)" }}>
        Message received
      </h3>
      <p className="bb-text-body" style={{ color: "var(--bb-text-secondary)", maxWidth: "40ch" }}>
        {msg}
      </p>
      <button
        type="button"
        onClick={onReset}
        className="bb-btn bb-btn--secondary bb-btn--md"
      >
        Send another message
      </button>
    </div>
  );
}
