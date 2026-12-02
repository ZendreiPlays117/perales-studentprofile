import Link from "next/link";
import About from "../about";

export default function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-12 sm:px-8 sm:py-20">
      <Link
        href="/"
        className="inline-flex items-center justify-center rounded-lg border border-accent-border bg-accent px-4 py-2.5 font-medium text-accent-foreground transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none"
      >
        Back to profile
      </Link>
      <About />
    </main>
  );
}
