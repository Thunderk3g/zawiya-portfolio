import type { Metadata } from "next";

import { Container } from "@/components/layout/Container";
import { Hairline } from "@/components/layout/Hairline";
import { Eyebrow } from "@/components/editorial/Eyebrow";
import { DisplayHeading } from "@/components/editorial/DisplayHeading";
import { Dek } from "@/components/editorial/Dek";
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

        <a
          href={`mailto:${siteConfig.social.email}`}
          className="font-mono underline underline-offset-4 decoration-sand"
        >
          {siteConfig.social.email}
        </a>
      </Container>
    </main>
  );
}
