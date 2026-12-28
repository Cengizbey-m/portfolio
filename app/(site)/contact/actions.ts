"use server";

import { headers } from "next/headers";
import { Resend } from "resend";

type State =
  | { status: "idle" }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

type ResendApiError = {
  statusCode?: number;
  name?: string;
  message?: string;
};

function isValidEmail(input: string) {
  // intentionally simple (good enough for contact forms)
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input);
}

// The name goes into the email subject, so no control characters (line breaks
// included) and no more than a name's worth of text.
function cleanName(input: string) {
  return input.replace(/[\u0000-\u001f\u007f]+/g, " ").trim().slice(0, 100);
}

// Best effort rate limit, kept in this server instance's memory: a cold start
// resets it and separate instances count separately. It still stops a script
// from looping on the form and using up the Resend quota.
const WINDOW_MS = 10 * 60 * 1000;
const PER_SENDER = 3;
const PER_INSTANCE = 20;
const bySender = new Map<string, number[]>();
let allSends: number[] = [];

function allowSend(sender: string, now = Date.now()) {
  allSends = allSends.filter((t) => now - t < WINDOW_MS);
  const mine = (bySender.get(sender) ?? []).filter((t) => now - t < WINDOW_MS);
  if (mine.length >= PER_SENDER || allSends.length >= PER_INSTANCE) return false;
  if (bySender.size > 500) bySender.clear();
  bySender.set(sender, [...mine, now]);
  allSends.push(now);
  return true;
}

export async function sendContactEmail(
  _prev: State,
  formData: FormData
): Promise<State> {
  const name = cleanName(String(formData.get("name") ?? ""));
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  const website = String(formData.get("website") ?? "").trim();

  // Honeypot: if filled, pretend success (don’t help bots).
  if (website) return { status: "success", message: "Sent. Thanks!" };

  if (message.length < 10) {
    return { status: "error", message: "Please write a little more detail (10+ characters)." };
  }
  if (message.length > 4000) {
    return { status: "error", message: "Message is too long (max 4000 characters)." };
  }
  if (email && (email.length > 254 || !isValidEmail(email))) {
    return { status: "error", message: "Please enter a valid email address." };
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL ?? "onboarding@resend.dev";

  if (!key || !to) {
    return {
      status: "error",
      message:
        "The contact form is temporarily unavailable. Please email me directly (or reach out on LinkedIn).",
    };
  }

  // Vercel sets x-forwarded-for to the visitor's address and overwrites any
  // value the visitor sends, so it can't be faked to dodge the limit.
  const h = await headers();
  const sender = (h.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  if (!allowSend(sender)) {
    return {
      status: "error",
      message: "That's a few messages in a short time. Please wait a few minutes, or email me directly.",
    };
  }

  const resend = new Resend(key);

  try {
    const result = await resend.emails.send({
      from,
      to,
      subject: `Portfolio contact: ${name || "Someone"}${email ? ` <${email}>` : ""}`,
      text: `Name: ${name || "(not provided)"}\nEmail: ${email || "(not provided)"}\n\n${message}`,
      replyTo: email || undefined,
    });
    // Resend SDK often returns { data, error } and does NOT throw.
    // If we don't check this, the UI can show "Sent" even when delivery failed.
    if ((result as { error?: unknown }).error) {
      const err = (result as { error?: unknown }).error as ResendApiError;
      // The reason goes to the server log (Vercel Logs), never to the visitor:
      // Resend's messages name settings and addresses.
      console.error("Contact form: Resend refused the message", err?.statusCode, err?.name);
      if (process.env.NODE_ENV !== "production" && err?.message) {
        return { status: "error", message: `Resend: ${err.message}` };
      }

      return {
        status: "error",
        message:
          "Couldn’t send your message right now. Please try again or use email/LinkedIn.",
      };
    }
  } catch {
    return {
      status: "error",
      message: "Something went wrong sending your message. Please try email or LinkedIn instead.",
    };
  }

  return { status: "success", message: "Sent. I’ll reply as soon as I can." };
}


