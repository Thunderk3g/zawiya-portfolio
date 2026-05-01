import * as React from "react";
import Link from "next/link";

import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site-config";
import { Container } from "@/components/layout/Container";

export interface SiteFooterProps {
  className?: string;
}

export function SiteFooter({ className }: SiteFooterProps) {
  const currentYear = new Date().getFullYear();
  const buildDate = process.env.NEXT_PUBLIC_BUILD_DATE ?? "dev";
  const buildShaRaw = process.env.NEXT_PUBLIC_BUILD_SHA;
  const buildSha = buildShaRaw ? buildShaRaw.slice(0, 7) : "local";

  const emailHref = siteConfig.social.email.startsWith("mailto:")
    ? siteConfig.social.email
    : `mailto:${siteConfig.social.email}`;

  return (
    <footer
      className={cn("border-mist text-slate border-t py-12 text-sm", className)}
    >
      <Container variant="default">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="font-mono">
            {`© ${currentYear} ${siteConfig.name}`}
          </div>

          <nav
            aria-label="Footer"
            className="flex flex-col gap-2 font-mono md:flex-row md:gap-6"
          >
            <Link
              href={emailHref}
              className="hover:text-oxblood transition-colors"
            >
              email
            </Link>
            <Link
              href={siteConfig.social.github}
              className="hover:text-oxblood transition-colors"
              target="_blank"
              rel="noreferrer noopener"
            >
              github
            </Link>
            <Link
              href={siteConfig.social.linkedin}
              className="hover:text-oxblood transition-colors"
              target="_blank"
              rel="noreferrer noopener"
            >
              linkedin
            </Link>
          </nav>

          <div className="text-slate font-mono text-xs">
            <div>{`last build: ${buildDate}`}</div>
            <div>{`commit: ${buildSha}`}</div>
          </div>
        </div>
      </Container>
    </footer>
  );
}

export default SiteFooter;
