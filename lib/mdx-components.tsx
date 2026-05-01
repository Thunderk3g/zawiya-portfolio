import * as React from "react";

/**
 * MDX component stubs. Wave 2+ agents replace these with the real editorial
 * components — keep the export names (`Findings`, `Callout`, `CodeBlock`,
 * `Terminal`, `Aside`) stable so MDX content does not need to be rewritten.
 *
 * Each stub renders children inside a `<div data-mdx-stub="<name>">` so it
 * is visually inert but present in the DOM for testing.
 */

type StubProps = React.PropsWithChildren<Record<string, unknown>>;

function makeStub(name: string) {
  const Stub: React.FC<StubProps> = ({ children }) => (
    <div data-mdx-stub={name}>{children}</div>
  );
  Stub.displayName = `MdxStub(${name})`;
  return Stub;
}

export const Findings = makeStub("findings");
export const Callout = makeStub("callout");
export const CodeBlock = makeStub("code-block");
export const Terminal = makeStub("terminal");
export const Aside = makeStub("aside");

export type MDXComponents = Record<string, React.ComponentType<StubProps>>;

export function getMDXComponents(overrides: MDXComponents = {}): MDXComponents {
  return {
    Findings,
    Callout,
    CodeBlock,
    Terminal,
    Aside,
    ...overrides,
  };
}
