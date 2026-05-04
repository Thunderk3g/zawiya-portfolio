"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";

import { submitContact, type ContactState } from "@/app/contact/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const initialState: ContactState = { status: "idle" };

function FieldError({ errors }: { errors?: string[] }) {
  if (!errors || errors.length === 0) return null;
  return (
    <p className="text-oxblood mt-1 font-mono text-xs">{errors[0]}</p>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? "Sending…" : "Send message"}
    </Button>
  );
}

export function ContactForm() {
  const [state, formAction] = useActionState(submitContact, initialState);

  if (state.status === "success") {
    return (
      <div className="bg-cream border-mist rounded-sm border p-6">
        <p className="text-slate font-mono text-xs tracking-[0.2em] uppercase">
          Sent
        </p>
        <p className="text-ink mt-3 font-serif text-xl">
          Thanks — your message is on its way. I&apos;ll reply within a few days.
        </p>
      </div>
    );
  }

  const fieldErrors =
    state.status === "error" ? state.fieldErrors : undefined;
  const formError =
    state.status === "error" && !state.fieldErrors ? state.message : null;

  return (
    <form action={formAction} className="flex flex-col gap-6" noValidate>
      {formError ? (
        <div
          role="alert"
          className="border-oxblood/40 bg-oxblood/5 text-oxblood rounded-sm border p-4 font-mono text-sm"
        >
          {formError}
        </div>
      ) : null}

      <div>
        <label
          htmlFor="contact-name"
          className="text-slate mb-2 block font-mono text-xs tracking-[0.2em] uppercase"
        >
          Name
        </label>
        <Input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          aria-invalid={fieldErrors?.name ? true : undefined}
          aria-describedby={fieldErrors?.name ? "contact-name-error" : undefined}
        />
        <span id="contact-name-error">
          <FieldError errors={fieldErrors?.name} />
        </span>
      </div>

      <div>
        <label
          htmlFor="contact-email"
          className="text-slate mb-2 block font-mono text-xs tracking-[0.2em] uppercase"
        >
          Email
        </label>
        <Input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          aria-invalid={fieldErrors?.email ? true : undefined}
          aria-describedby={
            fieldErrors?.email ? "contact-email-error" : undefined
          }
        />
        <span id="contact-email-error">
          <FieldError errors={fieldErrors?.email} />
        </span>
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="text-slate mb-2 block font-mono text-xs tracking-[0.2em] uppercase"
        >
          Subject
        </label>
        <Input
          id="contact-subject"
          name="subject"
          type="text"
          required
          aria-invalid={fieldErrors?.subject ? true : undefined}
          aria-describedby={
            fieldErrors?.subject ? "contact-subject-error" : undefined
          }
        />
        <span id="contact-subject-error">
          <FieldError errors={fieldErrors?.subject} />
        </span>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="text-slate mb-2 block font-mono text-xs tracking-[0.2em] uppercase"
        >
          Message
        </label>
        <Textarea
          id="contact-message"
          name="message"
          rows={6}
          required
          aria-invalid={fieldErrors?.message ? true : undefined}
          aria-describedby={
            fieldErrors?.message ? "contact-message-error" : undefined
          }
        />
        <span id="contact-message-error">
          <FieldError errors={fieldErrors?.message} />
        </span>
      </div>

      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="sr-only"
        defaultValue=""
      />

      <div>
        <SubmitButton />
      </div>
    </form>
  );
}

export default ContactForm;
