import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container mx-auto flex min-h-[60vh] flex-col justify-center p-12">
      <p className="text-slate font-mono text-xs tracking-widest uppercase">404</p>
      <h1 className="font-display text-oxblood mt-4 text-4xl md:text-5xl">
        This page is not in the index.
      </h1>
      <p className="text-slate mt-6">
        <Link href="/" className="text-oxblood underline-offset-4 hover:underline">
          Back home
        </Link>
      </p>
    </main>
  );
}
