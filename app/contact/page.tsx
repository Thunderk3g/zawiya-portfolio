import type { Metadata } from "next";

import { ContactForm } from "@/components/forms/ContactForm";
import { Dek } from "@/components/editorial/Dek";
import { DisplayHeading } from "@/components/editorial/DisplayHeading";
import { Eyebrow } from "@/components/editorial/Eyebrow";
import { Container } from "@/components/layout/Container";
import { Hairline } from "@/components/layout/Hairline";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <main>
      <Container variant="reading" className="py-16 md:py-24">
        <Eyebrow>Contact</Eyebrow>

        <DisplayHeading as="h1" size="lg" className="mt-4">
          Get in touch.
        </DisplayHeading>

        <Dek className="mt-6">
          Reach out for engagements, speaking, or research collaborations.
        </Dek>

        <Hairline className="mt-12 mb-8" />

        <ContactForm />

        <p className="text-slate mt-12 font-mono text-xs">
          Or email directly:{" "}
          <a
            href={`mailto:${siteConfig.social.email}`}
            className="decoration-sand underline underline-offset-4"
          >
            {siteConfig.social.email}
          </a>
        </p>
      </Container>
    </main>
  );
}
