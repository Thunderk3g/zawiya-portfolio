import type { Metadata } from "next";
import Link from "next/link";
import { talks } from "#site/content";

import { Container } from "@/components/layout/Container";
import { Hairline } from "@/components/layout/Hairline";
import { Eyebrow } from "@/components/editorial/Eyebrow";
import { DisplayHeading } from "@/components/editorial/DisplayHeading";
import { Dek } from "@/components/editorial/Dek";
import { TalkCard } from "@/components/cards/TalkCard";

export const metadata: Metadata = {
  title: "Talks",
  description: "Selected speaking engagements at security conferences.",
};

export default function TalksPage() {
  const sortedTalks = [...talks].sort(
    (a, b) => +new Date(b.date) - +new Date(a.date),
  );

  return (
    <main>
      <Container variant="reading" className="py-16 md:py-24">
        <Eyebrow>Talks</Eyebrow>

        <DisplayHeading as="h1" size="lg" className="mt-4">
          Selected speaking engagements.
        </DisplayHeading>

        <Dek className="mt-6">
          A short list of conference talks — research I cared enough about to
          rehearse, and rooms I was glad to be invited into.
        </Dek>

        <Hairline className="mt-12 mb-2" />

        <div>
          {sortedTalks.map((talk) => (
            <TalkCard key={talk.slug} talk={talk} />
          ))}
        </div>

        <Hairline className="mt-16 mb-8" />

        <p className="font-mono text-sm text-slate">
          Want me to speak at your event?{" "}
          <Link
            href="/contact"
            className="text-oxblood underline-offset-4 hover:underline"
          >
            Get in touch
          </Link>
          .
        </p>
      </Container>
    </main>
  );
}
