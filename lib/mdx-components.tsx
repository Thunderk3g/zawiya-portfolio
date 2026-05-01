import * as React from "react";

import { Aside } from "@/components/mdx/Aside";
import { Callout } from "@/components/mdx/Callout";
import { CodeBlock } from "@/components/mdx/CodeBlock";
import { Findings, FindingsItem } from "@/components/mdx/Findings";
import { Terminal } from "@/components/mdx/Terminal";

export type MDXComponents = Record<
  string,
  React.ComponentType<React.PropsWithChildren<Record<string, unknown>>>
>;

/**
 * MDX from `content/*.mdx` is parsed by velite and rendered against this
 * component registry. The seeded content uses these tags:
 *
 *   <Findings> ... markdown bullet list ... </Findings>
 *   <Callout type="..."> ... </Callout>
 *   <Aside> ... </Aside>
 *   inline `code`
 *   fenced code blocks (```ts ... ```)
 *
 * `Findings` accepts either compound `<FindingsItem>` children for direct JSX
 * use OR a markdown `<ul>`/`<li>` shape from MDX where each `<li>` begins
 * with `severity: <level> —`. Both are normalised inside the component.
 *
 * Fenced code blocks (`pre`) are mapped to `CodeBlock` so they pick up the
 * filename / copy-button chrome on top of shiki's pre-highlighted markup.
 */
export function getMDXComponents(overrides: MDXComponents = {}): MDXComponents {
  return {
    Findings: Findings as unknown as MDXComponents[string],
    FindingsItem: FindingsItem as unknown as MDXComponents[string],
    Callout: Callout as unknown as MDXComponents[string],
    CodeBlock: CodeBlock as unknown as MDXComponents[string],
    Terminal: Terminal as unknown as MDXComponents[string],
    Aside: Aside as unknown as MDXComponents[string],
    pre: CodeBlock as unknown as MDXComponents[string],
    ...overrides,
  };
}

export { Aside, Callout, CodeBlock, Findings, FindingsItem, Terminal };
