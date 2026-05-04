"use server";

import { headers } from "next/headers";

import { sendContactEmail } from "@/lib/email";
import { ratelimit } from "@/lib/rate-limit";
import { contactFormSchema } from "@/lib/validators";

export type ContactState =
  | { status: "idle" }
  | { status: "success" }
  | {
      status: "error";
      message: string;
      fieldErrors?: Record<string, string[]>;
    };

export async function submitContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const raw = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    subject: String(formData.get("subject") ?? ""),
    message: String(formData.get("message") ?? ""),
    website: String(formData.get("website") ?? ""),
  };

  if (raw.website.length > 0) {
    return { status: "success" };
  }

  const parsed = contactFormSchema.safeParse(raw);

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please fix the errors below.",
      fieldErrors: parsed.error.flatten().fieldErrors as Record<
        string,
        string[]
      >,
    };
  }

  const headerList = await headers();
  const forwarded = headerList.get("x-forwarded-for") ?? "anon";
  const ip = forwarded.split(",")[0]?.trim() || "anon";

  const result = await ratelimit.limit(ip);
  if (!result.success) {
    return {
      status: "error",
      message: "Too many submissions — please try again in a few minutes.",
    };
  }

  try {
    await sendContactEmail({
      name: parsed.data.name,
      email: parsed.data.email,
      subject: parsed.data.subject,
      message: parsed.data.message,
    });
  } catch {
    return {
      status: "error",
      message: "Couldn't send right now — please email directly.",
    };
  }

  return { status: "success" };
}
