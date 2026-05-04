import { Resend } from "resend";

const TO = process.env.CONTACT_TO_EMAIL ?? "hello@zawiya.dev";
const FROM = process.env.CONTACT_FROM_EMAIL ?? "Zawiya Site <noreply@zawiya.dev>";
const apiKey = process.env.RESEND_API_KEY;

const resend = apiKey ? new Resend(apiKey) : null;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export type ContactEmailPayload = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export async function sendContactEmail({
  name,
  email,
  subject,
  message,
}: ContactEmailPayload): Promise<void> {
  if (!resend) {
    console.warn("[contact] RESEND_API_KEY not set — skipping email send");
    return;
  }

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const safeMessageHtml = escapeHtml(message).replace(/\n/g, "<br>");

  const html = `<p><strong>From:</strong> ${safeName} &lt;${safeEmail}&gt;</p><p><strong>Subject:</strong> ${safeSubject}</p><p><strong>Message:</strong></p><p>${safeMessageHtml}</p>`;
  const text = `From: ${name} <${email}>\nSubject: ${subject}\n\n${message}`;

  await resend.emails.send({
    from: FROM,
    to: TO,
    replyTo: email,
    subject: `New contact: ${subject}`,
    html,
    text,
  });
}
