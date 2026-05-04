import Link from "next/link";
import { work, writing, talks } from "#site/content";

import { Container } from "@/components/layout/Container";
import { Hairline } from "@/components/layout/Hairline";
import { Eyebrow } from "@/components/editorial/Eyebrow";
import { DisplayHeading } from "@/components/editorial/DisplayHeading";
import { Dek } from "@/components/editorial/Dek";
import { WorkCard } from "@/components/cards/WorkCard";
import { WritingCard } from "@/components/cards/WritingCard";
import { TalkCard } from "@/components/cards/TalkCard";
import { JsonLd } from "@/components/JsonLd";
import { personSchema, websiteSchema } from "@/lib/structured-data";

export default function HomePage() {
  const featuredWork = work.filter((w) => w.featured);
  const workToShow = (featuredWork.length > 0 ? featuredWork : work).slice(0, 3);

  const recentWriting = [...writing]
    .sort((a, b) => +new Date(b.date) - +new Date(a.date))
    .slice(0, 3);

  const selectedTalks = [...talks]
    .sort((a, b) => +new Date(b.date) - +new Date(a.date))
    .slice(0, 2);

  return (
    <>
      <JsonLd data={personSchema()} />
      <JsonLd data={websiteSchema()} />
      <Container variant="default" as="section" className="pt-20 pb-24 md:pt-32 md:pb-32">
        <div className="max-w-3xl">
          <Eyebrow>Cybersecurity · Practitioner · Researcher</Eyebrow>
          <DisplayHeading as="h1" size="hero" className="mt-6">
            Security work, written down.
          </DisplayHeading>
          <Dek className="mt-8">
            Pentests, audits, and tools for teams who want a real assessment
            instead of a checklist. Field notes from a decade of breaking and
            building production systems.
          </Dek>
          <p className="text-slate font-mono text-xs tracking-[0.15em] uppercase mt-10">
            Currently — independent engagements and selected research
          </p>
        </div>
      </Container>

      <Container variant="default" as="section" className="pb-20 md:pb-28">
        <Hairline label="Featured Work" />
        <div className="mt-2">
          {workToShow.map((item) => (
            <WorkCard key={item.slug} item={item} />
          ))}
        </div>
        <div className="mt-8">
          <Link
            href="/work"
            className="text-oxblood hover:text-ink font-mono text-sm underline-offset-4 hover:underline transition-colors"
          >
            All work →
          </Link>
        </div>
      </Container>

      <Container variant="default" as="section" className="pb-20 md:pb-28">
        <Hairline label="Recent Writing" />
        <div className="mt-2">
          {recentWriting.map((post) => (
            <WritingCard key={post.slug} post={post} />
          ))}
        </div>
        <div className="mt-8">
          <Link
            href="/writing"
            className="text-oxblood hover:text-ink font-mono text-sm underline-offset-4 hover:underline transition-colors"
          >
            All writing →
          </Link>
        </div>
      </Container>

      {selectedTalks.length > 0 && (
        <Container variant="default" as="section" className="pb-20 md:pb-28">
          <Hairline label="Selected Talks" />
          <div className="mt-2">
            {selectedTalks.map((talk) => (
              <TalkCard key={talk.slug} talk={talk} />
            ))}
          </div>
          <div className="mt-8">
            <Link
              href="/talks"
              className="text-oxblood hover:text-ink font-mono text-sm underline-offset-4 hover:underline transition-colors"
            >
              All talks →
            </Link>
          </div>
        </Container>
      )}

      <Container variant="reading" as="section" className="pb-28 md:pb-36">
        <Hairline />
        <div className="mt-12 flex flex-col items-start gap-6">
          <Eyebrow>Working together</Eyebrow>
          <DisplayHeading as="h2" size="md">
            If a finding would change how you sleep, I want to hear about it.
          </DisplayHeading>
          <div className="flex flex-wrap items-center gap-6 mt-2 font-mono text-sm">
            <Link
              href="/contact"
              className="text-oxblood hover:text-ink underline underline-offset-4 transition-colors"
            >
              Get in touch
            </Link>
            <span aria-hidden="true" className="text-mist">
              /
            </span>
            <Link
              href="/resume"
              className="text-ink hover:text-oxblood underline-offset-4 hover:underline transition-colors"
            >
              Read the résumé
            </Link>
          </div>
        </div>
      </Container>
    </>
  );
}
