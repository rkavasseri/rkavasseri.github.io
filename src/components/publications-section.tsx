import { ChevronDown } from "lucide-react";

import { socialLinks } from "@/lib/constants";
import {
  publicationArchiveSource,
  publicationCount,
  publicationYears,
} from "@/lib/publications";

export function PublicationsSection() {
  return (
    <section className="container max-w-4xl py-12 md:py-16" aria-labelledby="publications">
      <h1
        id="publications"
        className="text-3xl font-bold tracking-tight sm:text-4xl"
      >
        Publications
      </h1>
      <p className="mt-4 text-lg leading-8 text-muted-foreground">
        Journal articles, conference papers, posters, and invited contributions
        on power systems, renewable energy, nonlinear dynamics, cybersecurity,
        and remote sensing. Browse {publicationCount} entries, including recent
        work from 2026 and the 1997–2018 publication archive.
      </p>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
        {[
          { label: "Google Scholar", href: socialLinks.scholar },
          { label: "ORCID", href: socialLinks.orcid },
          { label: "1997–2018 archive", href: publicationArchiveSource },
        ].map(({ label, href }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noreferrer noopener"
            className="rounded text-primary underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {label}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ))}
      </div>
      <p className="mt-4 text-sm leading-6 text-muted-foreground">
        PDF links open available full-text copies; DOI links lead to publisher
        records. See Google Scholar for additional work.
      </p>

      <div className="mt-6 border-b border-border">
        {publicationYears.map(({ year, publications }, yearIndex) => (
          <details
            key={year}
            className="group border-t border-border"
            open={yearIndex === 0}
          >
            <summary className="flex cursor-pointer list-none items-center gap-4 rounded py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background [&::-webkit-details-marker]:hidden">
              <h2 className="flex-1 text-base font-semibold">
                {year === "< 2001" ? "2001 and earlier" : year}
              </h2>
              <span className="text-sm text-muted-foreground">
                {publications.length}{" "}
                {publications.length === 1 ? "entry" : "entries"}
              </span>
              <ChevronDown
                className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180 motion-reduce:transition-none"
                aria-hidden
              />
            </summary>
            <ul className="list-disc space-y-5 pb-6 pl-5 marker:text-muted-foreground">
              {publications.map((citation, citationIndex) => (
                <li
                  key={`${year}-${citationIndex}`}
                  className="pl-1 text-base leading-7 text-muted-foreground [overflow-wrap:anywhere]"
                >
                  {citation.map((segment, segmentIndex) =>
                    typeof segment === "string" ? (
                      segment
                    ) : (
                      <a
                        key={segmentIndex}
                        href={segment.href}
                        aria-label={
                          segment.ariaLabel
                            ? `${segment.ariaLabel} (opens in a new tab)`
                            : undefined
                        }
                        target="_blank"
                        rel="noreferrer noopener"
                        className="rounded text-primary underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                      >
                        {segment.text}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ),
                  )}
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </section>
  );
}
