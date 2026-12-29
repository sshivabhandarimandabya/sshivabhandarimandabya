"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  CircleAlert,
  CircleCheck,
  Copy,
  Mail,
  MapPin,
  Phone,
  RefreshCw,
  Send,
} from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";
import SectionDivider from "@/components/ui/SectionDivider";
import { LinkedInIcon } from "@/components/ui/SocialIcons";
import { siteConfig } from "@/data/portfolio";
import {
  buildMailto,
  contactLimits,
  validateContact,
  type ContactErrors,
  type ContactField,
  type ContactPayload,
} from "@/lib/contact";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";

type Status = "idle" | "submitting" | "sent" | "draft" | "error";

const emptyValues: ContactPayload = {
  name: "",
  email: "",
  subject: "",
  message: "",
  company: "",
};

const fieldOrder: ContactField[] = ["name", "email", "subject", "message"];

const REQUEST_TIMEOUT_MS = 12000;

interface ContactProps {
  emailConfigured?: boolean;
}

export default function Contact({ emailConfigured = false }: ContactProps) {
  const [values, setValues] = useState<ContactPayload>(emptyValues);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<ContactField, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [mailtoHref, setMailtoHref] = useState("");
  const [copied, setCopied] = useState(false);
  const reduce = useSafeReducedMotion();

  const validateField = (field: ContactField, next: ContactPayload) => {
    const all = validateContact(next);
    setErrors((previous) => ({ ...previous, [field]: all[field] }));
  };

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const field = event.target.name as ContactField;
    const next = { ...values, [field]: event.target.value };
    setValues(next);

    if (touched[field]) validateField(field, next);
    if (status === "sent" || status === "draft" || status === "error") {
      setStatus("idle");
      setStatusMessage("");
    }
    if (status === "sent") setErrors({});
  };

  const handleBlur = (
    event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const field = event.target.name as ContactField;
    setTouched((previous) => ({ ...previous, [field]: true }));
    validateField(field, values);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;

    const validation = validateContact(values);
    setTouched({ name: true, email: true, subject: true, message: true });

    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      setStatus("idle");
      const firstInvalid = fieldOrder.find((field) => validation[field]);
      if (firstInvalid) {
        document.getElementById(`contact-${firstInvalid}`)?.focus();
      }
      return;
    }

    setErrors({});
    setStatus("submitting");
    setStatusMessage("");

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
        signal: controller.signal,
      });
      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; code?: string; message?: string }
        | null;

      if (response.ok && data?.ok) {
        setStatus("sent");
        setStatusMessage(
          "Your message was delivered to Shiva's inbox. Thank you for reaching out.",
        );
        setValues(emptyValues);
        setTouched({});
        setMailtoHref("");
        setCopied(false);
        return;
      }

      if (data?.code === "not_configured") {
        const href = buildMailto(values);
        setMailtoHref(href);
        setStatus("draft");
        setStatusMessage(
          "Online sending is not connected yet, so nothing was sent from this page. Your email app should now open with the message filled in — review it and press send there.",
        );
        window.location.href = href;
        return;
      }

      setStatus("error");
      setStatusMessage(
        data?.message ||
          "The message could not be sent right now. Please email Shiva directly instead.",
      );
    } catch (error) {
      const timedOut =
        error instanceof DOMException && error.name === "AbortError";
      setStatus("error");
      setStatusMessage(
        timedOut
          ? "The request took too long. Check your connection and try again, or email Shiva directly."
          : "A network error stopped the message. Check your connection and try again, or email Shiva directly.",
      );
    } finally {
      window.clearTimeout(timeout);
    }
  };

  const copyDraft = async () => {
    const text = [
      `Subject: ${values.subject}`,
      "",
      values.message,
      "",
      `From: ${values.name} <${values.email}>`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const submitting = status === "submitting";
  const submitLabel = emailConfigured
    ? submitting
      ? "Sending message"
      : "Send message"
    : submitting
      ? "Preparing draft"
      : "Prepare email draft";

  const errorFor = (field: ContactField) => errors[field];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section overflow-hidden border-t border-[var(--line)]"
    >
      <SectionDivider />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 h-[520px] w-[520px] rounded-full bg-lime/[0.06] blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 bottom-0 h-[440px] w-[440px] rounded-full bg-cyan/[0.05] blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="tech-grid pointer-events-none absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_75%_75%_at_50%_50%,black,transparent_85%)]"
      />

      <div className="wrap relative">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14 xl:gap-20">
          <div>
            <SectionHeader
              className="!mb-0"
              id="contact-heading"
              index="07"
              label="Contact"
              title={
                <>
                  Let&apos;s solve
                  <br />
                  something<span className="text-lime">.</span>
                </>
              }
            />
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-muted md:text-lg">
                Have a technical opportunity, a collaboration in mind, or
                simply want to connect? Let&apos;s talk.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-9 border-b border-[var(--line)]">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="contact-row group"
                >
                  <span className="contact-row-icon">
                    <Mail className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-[9px] font-medium uppercase tracking-[0.18em] text-muted">
                      Email
                    </span>
                    <span className="mt-0.5 block break-all text-[0.95rem] font-semibold text-ink sm:text-base">
                      {siteConfig.email}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 flex-none text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lime"
                    aria-hidden="true"
                  />
                </a>

                <a href={siteConfig.phoneHref} className="contact-row group">
                  <span className="contact-row-icon">
                    <Phone className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-[9px] font-medium uppercase tracking-[0.18em] text-muted">
                      Phone
                    </span>
                    <span className="mt-0.5 block text-[0.95rem] font-semibold tracking-wide text-ink sm:text-base">
                      {siteConfig.phone}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 flex-none text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lime"
                    aria-hidden="true"
                  />
                </a>

                <div className="contact-row">
                  <span className="contact-row-icon !text-lime">
                    <MapPin className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-[9px] font-medium uppercase tracking-[0.18em] text-muted">
                      Location
                    </span>
                    <span className="mt-0.5 block text-[0.95rem] font-semibold text-ink sm:text-base">
                      {siteConfig.location}
                    </span>
                  </span>
                </div>

                {siteConfig.linkedinUrl ? (
                  <a
                    href={siteConfig.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-row group"
                  >
                    <span className="contact-row-icon">
                      <LinkedInIcon className="h-5 w-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-mono text-[9px] font-medium uppercase tracking-[0.18em] text-muted">
                        LinkedIn
                      </span>
                      <span className="mt-0.5 block text-[0.95rem] font-semibold text-ink sm:text-base">
                        Connect on LinkedIn
                      </span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 flex-none text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lime"
                      aria-hidden="true"
                    />
                  </a>
                ) : (
                  <div className="contact-row">
                    <span className="contact-row-icon">
                      <LinkedInIcon className="h-5 w-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-mono text-[9px] font-medium uppercase tracking-[0.18em] text-muted">
                        LinkedIn
                      </span>
                      <span className="mt-0.5 block text-[0.95rem] font-semibold text-ink/80 sm:text-base">
                        Profile link coming soon
                      </span>
                    </span>
                    <span className="flex-none rounded-full border border-[var(--line)] bg-white/[0.025] px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.12em] text-muted">
                      Pending
                    </span>
                  </div>
                )}
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="mt-6 max-w-md text-xs leading-relaxed text-muted">
                Prefer email? Write directly to{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-ink/85 underline decoration-[var(--line-strong)] underline-offset-4 transition-colors hover:text-lime"
                >
                  {siteConfig.email}
                </a>{" "}
                with a short note about the role, project, or question.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.12}>
            <div className="panel noise relative overflow-hidden p-5 sm:p-7 lg:p-8">
              <div className="relative flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-[9px] font-medium uppercase tracking-[0.18em] text-lime">
                    Direct message
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-extrabold uppercase tracking-[-0.03em] text-ink sm:text-[1.7rem]">
                    Start a conversation
                  </h3>
                </div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-white/[0.025] px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{
                      backgroundColor: emailConfigured
                        ? "var(--lime)"
                        : "var(--cyan)",
                    }}
                    aria-hidden="true"
                  />
                  {emailConfigured ? "Direct delivery on" : "Draft mode"}
                </span>
              </div>

              <p className="relative mt-4 rounded-xl border border-[var(--line)] bg-black/20 px-3.5 py-3 text-xs leading-relaxed text-muted">
                {emailConfigured
                  ? "This form sends your message through a secure email service to Shiva's inbox."
                  : "Online sending is not connected yet. This form checks your message, then opens a pre-filled email draft in your mail app. Nothing is sent from this page until you press send there."}
              </p>

              <form
                noValidate
                onSubmit={handleSubmit}
                className="relative mt-6 space-y-5"
                aria-busy={submitting}
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="form-label">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your name"
                      className="form-input"
                      value={values.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errorFor("name"))}
                      aria-describedby={
                        errorFor("name") ? "contact-name-error" : undefined
                      }
                      required
                    />
                    {errorFor("name") ? (
                      <p id="contact-name-error" className="form-error">
                        <CircleAlert className="h-3.5 w-3.5 flex-none" aria-hidden="true" />
                        {errorFor("name")}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="form-label">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      className="form-input"
                      value={values.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errorFor("email"))}
                      aria-describedby={
                        errorFor("email") ? "contact-email-error" : undefined
                      }
                      required
                    />
                    {errorFor("email") ? (
                      <p id="contact-email-error" className="form-error">
                        <CircleAlert className="h-3.5 w-3.5 flex-none" aria-hidden="true" />
                        {errorFor("email")}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="form-label">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="What would you like to discuss?"
                    className="form-input"
                    value={values.subject}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errorFor("subject"))}
                    aria-describedby={
                      errorFor("subject") ? "contact-subject-error" : undefined
                    }
                    required
                  />
                  {errorFor("subject") ? (
                    <p id="contact-subject-error" className="form-error">
                      <CircleAlert className="h-3.5 w-3.5 flex-none" aria-hidden="true" />
                      {errorFor("subject")}
                    </p>
                  ) : null}
                </div>

                <div>
                  <div className="flex items-center justify-between gap-4">
                    <label htmlFor="contact-message" className="form-label">
                      Message
                    </label>
                    <span className="mb-2 font-mono text-[9px] uppercase tracking-[0.1em] text-muted">
                      {values.message.length} / {contactLimits.message.max}
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    placeholder="Tell me a little about the opportunity, question, or idea."
                    className="form-input resize-y"
                    value={values.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errorFor("message"))}
                    aria-describedby={
                      errorFor("message") ? "contact-message-error" : undefined
                    }
                    required
                  />
                  {errorFor("message") ? (
                    <p id="contact-message-error" className="form-error">
                      <CircleAlert className="h-3.5 w-3.5 flex-none" aria-hidden="true" />
                      {errorFor("message")}
                    </p>
                  ) : null}
                </div>

                {/* Honeypot for bots */}
                <div
                  className="pointer-events-none absolute -left-[9999px] top-auto h-px w-px overflow-hidden"
                  aria-hidden="true"
                >
                  <label htmlFor="contact-company">Company</label>
                  <input
                    id="contact-company"
                    name="company"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.company}
                    onChange={(event) =>
                      setValues((previous) => ({
                        ...previous,
                        company: event.target.value,
                      }))
                    }
                  />
                </div>

                <AnimatePresence mode="wait" initial={false}>
                  {status === "sent" || status === "draft" || status === "error" ? (
                    <motion.div
                      key={status}
                      initial={reduce ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
                      transition={{ duration: reduce ? 0 : 0.28, ease: "easeOut" }}
                      role={status === "error" ? "alert" : "status"}
                      className={`rounded-2xl border px-4 py-3.5 text-sm leading-relaxed ${
                        status === "error"
                          ? "border-[rgba(255,133,133,0.35)] bg-[rgba(255,133,133,0.07)] text-[#ffb4b4]"
                          : status === "draft"
                            ? "border-cyan/30 bg-cyan/[0.06] text-ink/85"
                            : "border-lime/35 bg-lime/[0.07] text-ink/90"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        {status === "error" ? (
                          <CircleAlert className="mt-0.5 h-4 w-4 flex-none text-[#ff9a9a]" aria-hidden="true" />
                        ) : status === "draft" ? (
                          <Send className="mt-0.5 h-4 w-4 flex-none text-cyan" aria-hidden="true" />
                        ) : (
                          <CircleCheck className="mt-0.5 h-4 w-4 flex-none text-lime" aria-hidden="true" />
                        )}
                        <div className="min-w-0">
                          <p className="font-display text-base font-bold tracking-[-0.01em]">
                            {status === "error"
                              ? "Message not sent"
                              : status === "draft"
                                ? "Email draft ready"
                                : "Message sent"}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed opacity-85">
                            {statusMessage}
                          </p>

                          {status === "draft" ? (
                            <div className="mt-3 flex flex-wrap gap-2">
                              <a
                                href={mailtoHref || buildMailto(values)}
                                className="btn btn-primary !min-h-10 !px-4 !text-[10px]"
                              >
                                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                                Open draft again
                              </a>
                              <button
                                type="button"
                                onClick={copyDraft}
                                className="btn btn-ghost !min-h-10 !px-4 !text-[10px]"
                              >
                                {copied ? (
                                  <Check className="h-3.5 w-3.5 text-lime" aria-hidden="true" />
                                ) : (
                                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                                )}
                                {copied ? "Copied" : "Copy message"}
                              </button>
                            </div>
                          ) : null}

                          {status === "error" ? (
                            <a
                              href={`mailto:${siteConfig.email}`}
                              className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-ink underline decoration-[var(--line-strong)] underline-offset-4 transition-colors hover:text-lime"
                            >
                              Email {siteConfig.email}
                            </a>
                          ) : null}
                        </div>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>

                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn btn-primary w-full sm:w-auto"
                  >
                    {submitting ? (
                      <RefreshCw className="h-4 w-4 animate-spin" aria-hidden="true" />
                    ) : (
                      <Send className="h-4 w-4" aria-hidden="true" />
                    )}
                    {submitLabel}
                  </button>
                  <p className="text-[11px] leading-relaxed text-muted">
                    {emailConfigured
                      ? "Your details are used only to reply to this message."
                      : "No account or sign-in needed. Your message stays in your own mail app."}
                  </p>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
