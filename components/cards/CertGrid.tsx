import type { Certs } from "#site/content";

import { cn } from "@/lib/utils";

export type Cert = Certs["items"][number];

export interface CertGridProps {
  certs: Cert[];
  className?: string;
}

export function CertGrid({ certs, className }: CertGridProps) {
  return (
    <ul
      className={cn(
        "grid grid-cols-2 md:grid-cols-4 gap-px bg-mist border border-mist",
        className,
      )}
    >
      {certs.map((cert) => {
        const cellInner = (
          <>
            <span className="font-display text-lg text-ink">{cert.name}</span>
            <span className="font-sans text-sm text-slate">{cert.issuer}</span>
            <span className="font-mono text-xs text-slate mt-auto">
              {cert.year}
            </span>
          </>
        );

        const key = `${cert.name}-${cert.year}`;

        if (cert.link) {
          return (
            <li
              key={key}
              className="bg-paper flex flex-col gap-1 min-h-[140px]"
            >
              <a
                href={cert.link}
                target="_blank"
                rel="noreferrer"
                className="flex flex-col gap-1 p-6 h-full hover:text-oxblood transition-colors"
              >
                {cellInner}
              </a>
            </li>
          );
        }

        return (
          <li
            key={key}
            className="bg-paper p-6 flex flex-col gap-1 min-h-[140px]"
          >
            {cellInner}
          </li>
        );
      })}
    </ul>
  );
}

export default CertGrid;
