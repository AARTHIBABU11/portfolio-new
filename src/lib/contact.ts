import { siteConfig } from "@/config/site";

export interface ContactPayload {
  name: string;
  email: string;
  message: string;
  website?: string;
}

export type ContactResult =
  | { mode: "sent"; message: string }
  | { mode: "fallback"; message: string; mailtoUrl: string; plainText: string }
  | { mode: "error"; message: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function buildContactMailto(payload: Omit<ContactPayload, "website">): string {
  const subject = encodeURIComponent(`Portfolio inquiry from ${payload.name}`);
  const body = encodeURIComponent(
    `Hi Aarthi,\n\n${payload.message}\n\nBest regards,\n${payload.name}\nEmail: ${payload.email}`,
  );
  return `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
}

export function formatContactPlainText(payload: Omit<ContactPayload, "website">): string {
  return `Name: ${payload.name}\nEmail: ${payload.email}\n\nMessage:\n${payload.message}`;
}

export async function submitContactMessage(payload: ContactPayload): Promise<ContactResult> {
  const cleanName = payload.name.trim();
  const cleanEmail = payload.email.trim();
  const cleanMessage = payload.message.trim();

  // Honeypot check: quietly succeed for automated bots without sending anything
  if (payload.website && payload.website.trim().length > 0) {
    return {
      mode: "sent",
      message: "Thanks — your message has been received.",
    };
  }

  if (!cleanName || cleanName.length > 100) {
    return { mode: "error", message: "Please enter your name (1–100 characters)." };
  }

  if (!cleanEmail || !EMAIL_PATTERN.test(cleanEmail) || cleanEmail.length > 255) {
    return { mode: "error", message: "Please enter a valid email address." };
  }

  if (!cleanMessage || cleanMessage.length > 2000) {
    return { mode: "error", message: "Please enter a message (1–2000 characters)." };
  }

  const normalized = { name: cleanName, email: cleanEmail, message: cleanMessage };
  const mailtoUrl = buildContactMailto(normalized);
  const plainText = formatContactPlainText(normalized);

  // If a backend or form provider endpoint is configured via VITE_CONTACT_ENDPOINT, submit to it.
  if (siteConfig.contactEndpoint) {
    try {
      const response = await fetch(siteConfig.contactEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(normalized),
      });

      if (response.ok) {
        return {
          mode: "sent",
          message: "Thanks — your message has been received. I'll get back to you soon.",
        };
      }

      return {
        mode: "fallback",
        message:
          "The configured form service couldn't accept this message right now. You can send it directly with your email app or copy it below.",
        mailtoUrl,
        plainText,
      };
    } catch {
      return {
        mode: "fallback",
        message:
          "Couldn't reach the form service right now. You can send this message directly with your email app or copy it below.",
        mailtoUrl,
        plainText,
      };
    }
  }

  // Default frontend-only fallback when no backend endpoint is configured
  return {
    mode: "fallback",
    message:
      "This static preview isn't connected to a mail server yet. Your message is ready — open it in your email app or copy it below to send directly.",
    mailtoUrl,
    plainText,
  };
}
