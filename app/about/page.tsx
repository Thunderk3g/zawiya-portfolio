import type { Metadata } from "next";
import Link from "next/link";
import { certs } from "#site/content";

import { Container } from "@/components/layout/Container";
import { Hairline } from "@/components/layout/Hairline";
import { Eyebrow } from "@/components/editorial/Eyebrow";
import { DisplayHeading } from "@/components/editorial/DisplayHeading";
import { Dek } from "@/components/editorial/Dek";
import { PullQuote } from "@/components/editorial/PullQuote";
import { CertGrid } from "@/components/cards/CertGrid";

export const metadata: Metadata = {
  title: "About",
  description:
    "A cybersecurity practitioner working in red team, application security, and firmware research — written for recruiters, hiring managers, and the occasional curious client.",
};

const PRINCIPLES: ReadonlyArray<{ title: string; body: string }> = [
  {
    title: "Threat-model first.",
    body: "Every engagement begins with a written model of what is worth protecting and from whom. Tools come later.",
  },
  {
    title: "Test in production-shaped environments.",
    body: "A finding is only useful if it survives contact with the real deployment. Lab-only proofs don't ship.",
  },
  {
    title: "Document for the team that inherits it.",
    body: "Reports are written for the engineer who will read them in eighteen months, not for the executive who signs the invoice.",
  },
];

export default function AboutPage() {
  return (
    <main>
      <Container variant="reading" className="py-16 md:py-24">
        <Eyebrow>About</Eyebrow>

        <DisplayHeading as="h1" size="lg" className="mt-4">
          I find the bugs your roadmap can&rsquo;t afford.
        </DisplayHeading>

        <Dek className="mt-6">
          Twelve years in offensive security, split between red team
          engagements, firmware research, and application security reviews
          for organisations that cannot accept the next class of incident.
        </Dek>

        <div className="mt-12 space-y-6">
          <p className="text-ink/90 text-lg leading-relaxed">
            I started in defensive operations — a SOC analyst seat at a
            mid-sized bank, watching the same five alert types repeat
            themselves for three years. The work taught me that the
            interesting questions in security are almost never about the
            alerts. They are about the assumptions that produced the
            alerts: which surfaces were considered when the system was
            designed, and which were quietly written off.
          </p>

          <p className="text-ink/90 text-lg leading-relaxed">
            That observation pushed me toward offensive work. I spent four
            years on an internal red team for a Fortune-500 financial
            services firm, then six in independent consulting. Most of my
            engagements now sit in three categories: pre-launch
            application reviews for product teams that want a hostile pair
            of eyes before ship, firmware and embedded research for
            industrial vendors, and full-scope simulations for security
            teams that want to test their detection rather than their
            documentation.
          </p>

          <p className="text-ink/90 text-lg leading-relaxed">
            The work has changed. The interesting problems used to live in
            the application; they now live in the seams between
            applications, in the build pipeline, in the identity
            substrate, in the firmware nobody wants to read. I write about
            that shift, I speak about it when invited, and I try to do
            engagements that move the field forward by a measurable
            amount, not just by a report length.
          </p>
        </div>

        <PullQuote className="my-12">
          Most security failures are not technical surprises. They are
          documented assumptions that turned out to be wrong, found by
          someone who was paid to read carefully.
        </PullQuote>

        <div className="space-y-6">
          <p className="text-ink/90 text-lg leading-relaxed">
            I keep a small practice on purpose. Two or three engagements
            in flight at any time, a calendar that allows for the slow
            reading that this work actually requires, and a strong
            preference for clients who want findings rather than
            theatre. Recruiters who reach out should know that I take
            full-time roles seriously when the team is one I would
            actually want to inherit work from.
          </p>

          <p className="text-ink/90 text-lg leading-relaxed">
            Outside the engagements I write — long-form, on this site —
            and I speak when the talk is one I would want to attend.
            DEF CON, Black Hat EU, a couple of regional conferences. The
            writing list and the talks list are both kept short on
            purpose.
          </p>
        </div>

        <Hairline label="Approach" className="mt-16 mb-8" />

        <ol className="space-y-6">
          {PRINCIPLES.map((p, i) => (
            <li key={p.title} className="flex gap-4">
              <span
                aria-hidden="true"
                className="text-oxblood font-mono text-sm leading-7 shrink-0"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <p className="font-display text-ink text-xl leading-snug">
                  {p.title}
                </p>
                <p className="text-slate mt-1 text-base leading-relaxed">
                  {p.body}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <Hairline label="Selected Certifications" className="mt-16 mb-8" />

        <CertGrid certs={certs.items} />

        <Hairline className="mt-16 mb-8" />

        <p className="text-ink/90 text-lg leading-relaxed">
          If you&rsquo;re hiring, the{" "}
          <Link
            href="/resume"
            className="text-oxblood underline-offset-4 hover:underline"
          >
            résumé
          </Link>{" "}
          is the document you want. If you have an engagement in mind,{" "}
          <Link
            href="/contact"
            className="text-oxblood underline-offset-4 hover:underline"
          >
            send a note
          </Link>{" "}
          and we can talk through whether it&rsquo;s a fit.
        </p>
      </Container>
    </main>
  );
}
