import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/format";
import type { RadarWork } from "@/lib/radar";

export function RadarProjectCard({ work }: { work: RadarWork }) {
  return (
    <article
      id={work.id}
      aria-labelledby={`${work.id}-heading`}
      className="grid scroll-mt-24 gap-6 border-t border-border py-10 lg:grid-cols-12 lg:gap-12"
    >
      <header className="lg:col-span-4">
        <p className="text-sm font-medium text-muted-foreground">{work.focus}</p>
        <h3
          id={`${work.id}-heading`}
          className="mt-3 text-3xl font-semibold tracking-tight"
        >
          {work.title}
        </h3>
        <Badge variant="secondary" className="mt-4 text-sm font-medium">
          {work.status}
        </Badge>
        {work.updated ? (
          <p className="mt-4 text-sm text-muted-foreground">
            Updated <time dateTime={work.updated}>{formatDate(work.updated)}</time>
          </p>
        ) : null}
      </header>

      <div className="min-w-0 lg:col-span-8">
        <p className="text-lg leading-8">{work.summary}</p>
        <dl className="mt-6 space-y-5 text-base leading-7">
          <div>
            <dt className="font-semibold">Current results</dt>
            <dd className="mt-1 text-muted-foreground">{work.latestResult}</dd>
          </div>
          {work.next ? (
            <div>
              <dt className="font-semibold">Next steps</dt>
              <dd className="mt-1 text-muted-foreground">{work.next}</dd>
            </div>
          ) : null}
        </dl>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
          {work.links.map(({ label, href }) => {
            const external = href.startsWith("https://");

            return (
              <Link
                key={href}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noreferrer noopener" : undefined}
                className="text-sm font-medium underline underline-offset-4"
              >
                {label}
                {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
              </Link>
            );
          })}
        </div>
      </div>
    </article>
  );
}
