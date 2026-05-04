import type { Metadata } from "next";
import { certs } from "#site/content";

import { Container } from "@/components/layout/Container";
import { Hairline } from "@/components/layout/Hairline";
import { DisplayHeading } from "@/components/editorial/DisplayHeading";
import { CertGrid } from "@/components/cards/CertGrid";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Résumé",
};

interface Role {
  company: string;
  dates: string;
  title: string;
  bullets: ReadonlyArray<string>;
}

const ROLES: ReadonlyArray<Role> = [
  {
    company: "Independent Practice",
    dates: "2019 — present",
    title: "Principal Security Consultant",
    bullets: [
      "Lead red team simulations and application security reviews for fintech, healthtech, and industrial clients, typically two to three engagements in flight at any time.",
      "Authored a firmware-review methodology now used as the engagement standard by two enterprise clients; presented a generalised version of it at DEF CON 32.",
      "Run a small subcontractor bench (3 senior engineers) for engagements that require a wider surface than a solo review can responsibly cover.",
    ],
  },
  {
    company: "Northgate Financial Group",
    dates: "2015 — 2019",
    title: "Senior Red Team Engineer",
    bullets: [
      "Internal red team for a top-25 US bank; ran quarterly full-scope simulations against retail, commercial, and treasury infrastructure.",
      "Built and maintained a long-lived implant framework used across the team; transitioned ownership and documentation to the platform team on departure.",
      "Worked closely with detection engineering to convert findings into durable telemetry rather than one-off remediations.",
    ],
  },
  {
    company: "Halberd Security",
    dates: "2013 — 2015",
    title: "Application Security Consultant",
    bullets: [
      "Led pre-launch security reviews for product teams at a mix of late-stage startups and established SaaS vendors.",
      "Specialised in authentication and authorisation reviews; co-wrote the firm&rsquo;s OAuth/OIDC review checklist.",
    ],
  },
  {
    company: "Banc Corp",
    dates: "2011 — 2013",
    title: "SOC Analyst, Tier 2",
    bullets: [
      "Tier-2 incident response on a 24/7 SOC; primary on phishing-driven intrusion investigations.",
      "Developed the malware triage runbook that replaced a vendor-supplied playbook for the bank&rsquo;s detection workflow.",
    ],
  },
];

interface Engagement {
  summary: string;
  year: string;
}

const ENGAGEMENTS: ReadonlyArray<Engagement> = [
  {
    year: "2024",
    summary:
      "Red team simulation for a Fortune-500 fintech: discovered an identity-pivot path through an OAuth scope misconfiguration that produced production-equivalent privilege from a low-trust developer account. Reported, remediated, and post-mortemed jointly with the client&rsquo;s detection team.",
  },
  {
    year: "2024",
    summary:
      "Firmware review of a commercial building-automation gateway deployed across roughly forty thousand sites. Identified a signature-scope flaw in the update manifest that allowed persistent, vendor-signed firmware modification. Disclosure coordinated with the vendor over a six-month window.",
  },
  {
    year: "2023",
    summary:
      "Application security review of a pre-launch consumer banking product. Surfaced a class of authorisation bugs in the account-linking flow that would have permitted limited cross-account access; engagement extended for a second round following the rewrite.",
  },
];

interface Education {
  school: string;
  dates: string;
  degree: string;
}

const EDUCATION: ReadonlyArray<Education> = [
  {
    school: "Carnegie Mellon University",
    dates: "2009 — 2011",
    degree: "M.S., Information Security",
  },
  {
    school: "University of Illinois Urbana-Champaign",
    dates: "2005 — 2009",
    degree: "B.S., Computer Science",
  },
];

interface Talk {
  conference: string;
  date: string;
  title: string;
}

const TALKS: ReadonlyArray<Talk> = [
  {
    conference: "DEF CON 32",
    date: "Aug 2024",
    title:
      "Forty thousand front doors: signature scope bugs in industrial gateways",
  },
  {
    conference: "Black Hat Europe 2024",
    date: "Dec 2024",
    title: "The build pipeline is the new perimeter",
  },
  {
    conference: "BSides Lisbon 2023",
    date: "Oct 2023",
    title: "Reading firmware slowly: a methodology talk",
  },
];

export default function ResumePage() {
  return (
    <main>
      <Container
        variant="reading"
        className="py-12 md:py-16 print:py-0"
      >
        <header className="space-y-3">
          <DisplayHeading as="h1" size="lg">
            {siteConfig.name}
          </DisplayHeading>
          <p className="text-slate font-sans text-lg">
            Cybersecurity Practitioner &middot; Red Team &middot;
            Application Security
          </p>
          <ul className="text-slate flex flex-wrap gap-x-6 gap-y-1 font-mono text-sm">
            <li>
              <a
                href={`mailto:${siteConfig.social.email}`}
                className="hover:text-oxblood transition-colors"
              >
                {siteConfig.social.email}
              </a>
            </li>
            <li>
              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noreferrer"
                className="hover:text-oxblood transition-colors"
              >
                github
              </a>
            </li>
            <li>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hover:text-oxblood transition-colors"
              >
                linkedin
              </a>
            </li>
          </ul>
          <p className="font-mono text-sm print:hidden">
            <a
              href="/resume.pdf"
              className="text-oxblood underline-offset-4 hover:underline"
            >
              Download PDF &rarr;
            </a>
          </p>
        </header>

        <Hairline label="Experience" className="mt-12 mb-8" />

        <ol className="space-y-10">
          {ROLES.map((role) => (
            <li key={`${role.company}-${role.dates}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <p className="font-display text-ink text-xl leading-snug">
                  {role.company}
                </p>
                <p className="text-slate font-mono text-sm">{role.dates}</p>
              </div>
              <p className="text-slate mt-1 text-base">{role.title}</p>
              <ul className="text-ink/90 mt-3 list-disc space-y-1 pl-5 text-base leading-relaxed">
                {role.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <Hairline label="Selected Engagements" className="mt-12 mb-8" />

        <ol className="space-y-6">
          {ENGAGEMENTS.map((e, i) => (
            <li key={i} className="flex gap-4">
              <span className="text-slate font-mono text-sm leading-7 shrink-0 w-12">
                {e.year}
              </span>
              <p className="text-ink/90 text-base leading-relaxed">
                {e.summary}
              </p>
            </li>
          ))}
        </ol>

        <Hairline label="Education" className="mt-12 mb-8" />

        <ol className="space-y-6">
          {EDUCATION.map((edu) => (
            <li key={`${edu.school}-${edu.dates}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <p className="font-display text-ink text-xl leading-snug">
                  {edu.school}
                </p>
                <p className="text-slate font-mono text-sm">{edu.dates}</p>
              </div>
              <p className="text-slate mt-1 text-base">{edu.degree}</p>
            </li>
          ))}
        </ol>

        <Hairline label="Certifications" className="mt-12 mb-8" />

        <CertGrid certs={certs.items} />

        <Hairline label="Speaking" className="mt-12 mb-8" />

        <ol className="space-y-6">
          {TALKS.map((talk) => (
            <li key={`${talk.conference}-${talk.date}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <p className="font-display text-ink text-xl leading-snug">
                  {talk.conference}
                </p>
                <p className="text-slate font-mono text-sm">{talk.date}</p>
              </div>
              <p className="text-ink/90 mt-1 text-base leading-relaxed">
                {talk.title}
              </p>
            </li>
          ))}
        </ol>

        <Hairline className="mt-12 mb-8" />

        <p className="text-ink/90 text-base leading-relaxed">
          References on request. Direct enquiries to{" "}
          <a
            href={`mailto:${siteConfig.social.email}`}
            className="text-oxblood underline-offset-4 hover:underline"
          >
            {siteConfig.social.email}
          </a>
          .
        </p>
      </Container>
    </main>
  );
}
