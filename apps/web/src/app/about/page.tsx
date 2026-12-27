import type { Metadata } from "next";
import Link from "next/link";
import { serverEnv } from "@/lib/env/server";

const description =
  "Stylus is an open-source workspace for early-stage teams. Trace a product decision back to the customer feedback that prompted it.";

export const metadata: Metadata = {
  title: "From evidence to execution",
  description,
  alternates: {
    canonical: new URL("/about", serverEnv.NEXT_PUBLIC_SITE_URL).href,
  },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Stylus — From evidence to execution",
    description,
    url: new URL("/about", serverEnv.NEXT_PUBLIC_SITE_URL).href,
    type: "website",
    images: [{ url: "/brand/stylus-icon-512.png", alt: "Stylus" }],
  },
};

export default function AboutPage() {
  return (
    <main className="bg-background text-foreground min-h-dvh px-6 py-12">
      <article className="mx-auto max-w-4xl space-y-8">
        <header className="space-y-4">
          <Link className="text-primary font-semibold underline" href="/">
            Stylus home
          </Link>
          <h1 className="text-3xl font-semibold">
            From evidence to execution.
          </h1>
          <p className="max-w-prose text-lg">{description}</p>
          <p>
            Keep interview notes alongside the tasks they inform. Your team can
            run Stylus on its own infrastructure.
          </p>
          <nav
            aria-label="Product links"
            className="flex flex-wrap gap-6 underline"
          >
            <Link href="/signup">Create an account</Link>
            <Link href="/login">Sign in</Link>
            <a href="https://github.com/AwesomeWiz/stylus">
              Source and self-hosting guide
            </a>
          </nav>
        </header>
        <section className="space-y-3" aria-labelledby="loop-heading">
          <h2 id="loop-heading" className="text-xl font-semibold">
            How evidence informs the work
          </h2>
          <p>
            With Marketing enabled, turn an observation into a hypothesis and
            plan an experiment. Link the tasks needed to run it, then record
            what you learned.
          </p>
          <p>
            Boards link to the records themselves. Working Notes stay separate
            from Company Memory until someone reviews and approves them.
          </p>
          <p>
            AI and integrations are optional. Link a GitHub issue, a Drive file
            or a Calendar event. You choose when to create calendar events.
          </p>
        </section>
        <figure>
          {/* Existing project asset; no authenticated or tenant data is fetched. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/stylus-icon-512.png"
            alt="Stylus mark"
            width="128"
            height="128"
          />
        </figure>
        <footer className="border-t pt-6 text-sm">
          Original Stylus code is AGPL-3.0-only. Dependencies and fonts retain
          their own terms. The public source repository is separate from any
          hosted service.
        </footer>
      </article>
    </main>
  );
}
