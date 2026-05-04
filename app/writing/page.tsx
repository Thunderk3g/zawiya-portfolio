import type { Metadata } from "next";
import Link from "next/link";
import { writing } from "#site/content";

import { Container } from "@/components/layout/Container";
import { Hairline } from "@/components/layout/Hairline";
import { Eyebrow } from "@/components/editorial/Eyebrow";
import { DisplayHeading } from "@/components/editorial/DisplayHeading";
import { Dek } from "@/components/editorial/Dek";
import { WritingList } from "@/components/cards/WritingList";

export const metadata: Metadata = {
  title: "Writing",
  description: "Essays and field notes on cybersecurity.",
};

export default function WritingIndexPage() {
  return (
    <Container variant="reading" as="section" className="py-16 md:py-24">
      <Eyebrow>Writing</Eyebrow>
      <DisplayHeading as="h1" size="lg" className="mt-6">
        Notes from the field.
      </DisplayHeading>
      <Dek className="mt-8">
        Essays, post-mortems, and field notes from a decade of breaking and
        building production systems. Long-form writing on what high-functioning
        security programs actually do — and where the obvious moves quietly
        fail.
      </Dek>

      <div className="mt-12">
        <Hairline />
      </div>

      <div className="mt-2">
        <WritingList posts={writing} />
      </div>

      <div className="mt-16">
        <Hairline />
        <p className="text-slate font-mono text-xs tracking-[0.2em] uppercase mt-8">
          Updated as the work warrants —{" "}
          <Link
            href="/contact"
            className="text-oxblood hover:text-ink underline underline-offset-4 transition-colors"
          >
            get in touch
          </Link>
          .
        </p>
      </div>
    </Container>
  );
}
