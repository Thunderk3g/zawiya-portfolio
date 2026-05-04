import type { Metadata } from "next";
import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { Hairline } from "@/components/layout/Hairline";
import { Eyebrow } from "@/components/editorial/Eyebrow";
import { DisplayHeading } from "@/components/editorial/DisplayHeading";
import { Dek } from "@/components/editorial/Dek";

export const metadata: Metadata = {
  title: "Not Found",
};

export default function NotFound() {
  return (
    <Container variant="reading" as="section" className="py-24 md:py-32">
      <Eyebrow>404 · Not Found</Eyebrow>
      <DisplayHeading as="h1" size="lg" className="mt-6">
        This route returned no signal.
      </DisplayHeading>
      <Dek className="mt-6">
        The path you tried isn&apos;t in the index. It may have moved, or it
        may have never existed — either way, nothing here is listening.
      </Dek>
      <div className="mt-10">
        <Hairline />
      </div>
      <p className="mt-10 font-mono text-sm">
        <Link
          href="/"
          className="text-oxblood hover:text-ink underline underline-offset-4 transition-colors"
        >
          ← Return to the index
        </Link>
      </p>
    </Container>
  );
}
