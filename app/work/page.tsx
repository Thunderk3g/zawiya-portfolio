import type { Metadata } from "next";
import { work } from "#site/content";

import { Container } from "@/components/layout/Container";
import { Hairline } from "@/components/layout/Hairline";
import { Eyebrow } from "@/components/editorial/Eyebrow";
import { DisplayHeading } from "@/components/editorial/DisplayHeading";
import { Dek } from "@/components/editorial/Dek";
import { WorkCard } from "@/components/cards/WorkCard";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected cybersecurity engagements and case studies.",
};

export default function WorkIndexPage() {
  const items = [...work].sort((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    return b.year - a.year;
  });

  return (
    <main>
      <Container variant="reading" as="section" className="py-16 md:py-24">
        <Eyebrow>Work</Eyebrow>
        <DisplayHeading as="h1" size="lg" className="mt-4">
          Selected engagements.
        </DisplayHeading>
        <Dek className="mt-6">
          A small, curated set of recent cybersecurity work — red team
          engagements, firmware research, and architecture reviews. Each entry
          links to a written case study.
        </Dek>
        <div className="mt-10">
          <Hairline />
        </div>
        <ul className="mt-4 flex flex-col">
          {items.map((item) => (
            <li key={item.slug}>
              <WorkCard item={item} />
            </li>
          ))}
        </ul>
      </Container>
    </main>
  );
}
