import Link from "next/link";

import { getRadarWork } from "@/lib/radar";

export function RadarSection() {
  const work = getRadarWork();

  return (
    <section
      id="radar"
      aria-labelledby="radar-heading"
      className="border-b border-foreground bg-muted/40"
    >
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-12 md:py-16 lg:grid-cols-12 lg:gap-16 lg:px-10">
        <div className="lg:col-span-5">
          <p className="font-mono text-sm uppercase tracking-[.16em] text-muted-foreground">
            My current focus
          </p>
          <h2
            id="radar-heading"
            className="mt-4 text-6xl font-semibold leading-none tracking-[-.055em] sm:text-7xl"
          >
            Radar.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-8 text-muted-foreground">
            GPU algorithms, satellite radar archives, and maritime sensing.
            Current work and the experiments behind it.
          </p>
          <Link
            href="/radar"
            className="tech-button mt-7 border border-foreground bg-foreground text-background"
          >
            Explore radar research
          </Link>
        </div>
        <div className="grid border-l border-t border-border sm:grid-cols-2 lg:col-span-7">
          {work.map((project) => (
            <Link
              key={project.id}
              href={`/radar#${project.id}`}
              className="group flex flex-col justify-center border-b border-r border-border p-6 transition-colors hover:bg-accent/50"
            >
              <span className="text-sm text-muted-foreground">{project.focus}</span>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight group-hover:underline group-hover:underline-offset-4">
                {project.title}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
