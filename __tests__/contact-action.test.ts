import { describe, it, expect, vi, beforeEach } from "vitest";

vi.mock("@/lib/email", () => ({
  sendContactEmail: vi.fn().mockResolvedValue(undefined),
}));

const limit = vi.fn().mockResolvedValue({
  success: true,
  limit: 5,
  remaining: 4,
  reset: 0,
});

vi.mock("@/lib/rate-limit", () => ({
  ratelimit: {
    limit: (...args: unknown[]) => limit(...args),
  },
}));

vi.mock("next/headers", () => ({
  headers: () =>
    Promise.resolve(new Headers({ "x-forwarded-for": "127.0.0.1" })),
}));

import { submitContact, type ContactState } from "@/app/contact/actions";
import { sendContactEmail } from "@/lib/email";

const initial: ContactState = { status: "idle" };

function makeFormData(values: Record<string, string>): FormData {
  const fd = new FormData();
  for (const [key, value] of Object.entries(values)) {
    fd.set(key, value);
  }
  return fd;
}

describe("submitContact", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    limit.mockResolvedValue({
      success: true,
      limit: 5,
      remaining: 4,
      reset: 0,
    });
  });

  it("returns fieldErrors for an empty form", async () => {
    const result = await submitContact(initial, makeFormData({}));
    expect(result.status).toBe("error");
    if (result.status !== "error") return;
    expect(result.fieldErrors).toBeDefined();
    expect(result.fieldErrors?.name).toBeDefined();
    expect(result.fieldErrors?.email).toBeDefined();
    expect(result.fieldErrors?.message).toBeDefined();
    expect(sendContactEmail).not.toHaveBeenCalled();
  });

  it("silently succeeds and skips email when honeypot is filled", async () => {
    const result = await submitContact(
      initial,
      makeFormData({
        name: "Spam Bot",
        email: "spam@example.com",
        subject: "Hi",
        message: "This is a spammy message that is long enough.",
        website: "http://spam.example.com",
      }),
    );
    expect(result).toEqual({ status: "success" });
    expect(sendContactEmail).not.toHaveBeenCalled();
  });

  it("sends email and returns success on valid input", async () => {
    const result = await submitContact(
      initial,
      makeFormData({
        name: "Ada Lovelace",
        email: "ada@example.com",
        subject: "Speaking opportunity",
        message: "Would you be interested in keynoting our conference?",
      }),
    );
    expect(result).toEqual({ status: "success" });
    expect(sendContactEmail).toHaveBeenCalledTimes(1);
    expect(sendContactEmail).toHaveBeenCalledWith({
      name: "Ada Lovelace",
      email: "ada@example.com",
      subject: "Speaking opportunity",
      message: "Would you be interested in keynoting our conference?",
    });
  });

  it("returns a rate-limit error when the limiter blocks the request", async () => {
    limit.mockResolvedValueOnce({
      success: false,
      limit: 5,
      remaining: 0,
      reset: 0,
    });
    const result = await submitContact(
      initial,
      makeFormData({
        name: "Ada Lovelace",
        email: "ada@example.com",
        subject: "Hello",
        message: "Trying to send too many messages right now.",
      }),
    );
    expect(result.status).toBe("error");
    if (result.status !== "error") return;
    expect(result.message).toMatch(/try again/i);
    expect(sendContactEmail).not.toHaveBeenCalled();
  });

  it("returns a generic error when sendContactEmail throws", async () => {
    vi.mocked(sendContactEmail).mockRejectedValueOnce(
      new Error("Resend exploded"),
    );
    const result = await submitContact(
      initial,
      makeFormData({
        name: "Ada Lovelace",
        email: "ada@example.com",
        subject: "Hello",
        message: "Just a friendly hello message that is long enough.",
      }),
    );
    expect(result.status).toBe("error");
    if (result.status !== "error") return;
    expect(result.message).toMatch(/email directly/i);
    expect(result.fieldErrors).toBeUndefined();
  });
});
