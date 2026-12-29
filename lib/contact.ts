import { siteConfig } from "@/data/portfolio";

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  /** Honeypot field. Must stay empty for real submissions. */
  company?: string;
}

export type ContactField = "name" | "email" | "subject" | "message";

export type ContactErrors = Partial<Record<ContactField, string>>;

export const contactLimits = {
  name: { min: 2, max: 80 },
  email: { max: 160 },
  subject: { min: 3, max: 120 },
  message: { min: 20, max: 5000 },
} as const;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(data: ContactPayload): ContactErrors {
  const errors: ContactErrors = {};
  const name = data.name.trim();
  const email = data.email.trim();
  const subject = data.subject.trim();
  const message = data.message.trim();

  if (!name) {
    errors.name = "Enter your name.";
  } else if (name.length < contactLimits.name.min) {
    errors.name = "Your name must be at least 2 characters.";
  } else if (name.length > contactLimits.name.max) {
    errors.name = "Your name must be 80 characters or fewer.";
  }

  if (!email) {
    errors.email = "Enter your email address.";
  } else if (email.length > contactLimits.email.max || !emailPattern.test(email)) {
    errors.email = "Enter a valid email address, such as name@example.com.";
  }

  if (!subject) {
    errors.subject = "Add a subject.";
  } else if (subject.length < contactLimits.subject.min) {
    errors.subject = "The subject must be at least 3 characters.";
  } else if (subject.length > contactLimits.subject.max) {
    errors.subject = "The subject must be 120 characters or fewer.";
  }

  if (!message) {
    errors.message = "Write a message.";
  } else if (message.length < contactLimits.message.min) {
    errors.message = "Your message must be at least 20 characters.";
  } else if (message.length > contactLimits.message.max) {
    errors.message = "Your message must be 5,000 characters or fewer.";
  }

  return errors;
}

export function buildMailto(data: ContactPayload) {
  const body = [
    data.message.trim(),
    "",
    "—",
    `From: ${data.name.trim()}`,
    `Email: ${data.email.trim()}`,
  ].join("\n");

  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    data.subject.trim(),
  )}&body=${encodeURIComponent(body)}`;
}
