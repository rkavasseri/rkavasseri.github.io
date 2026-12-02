import type { Metadata } from "next";
import Link from "next/link";

import { RadarProjectCard } from "@/components/radar-project-card";
import { getRadarWork } from "@/lib/radar";

export const metadata: Metadata = {
  title: "Radar",
  description:
    "Radar research by Rajesh Kavasseri: GPU radar and InSAR kernels, Sentinel-1 data systems, and physics-informed maritime sensing with Seahound.",
};

export default function RadarPage() {
  const work = getRadarWork();

  return (
    <>
      <div className="technical-grid border-b border-foreground">
        <header className="mx-auto max-w-6xl border-x border-foreground bg-background/95 px-5 py-16 sm:px-10 md:py-24">
          <p className="font-mono text-sm uppercase tracking-[.16em] text-muted-foreground">
            My current focus
          </p>
          <h1 className="mt-6 text-[clamp(4rem,12vw,9rem)] font-semibold leading-none tracking-[-.065em]">
            Radar.
          </h1>
          <p className="mt-7 max-w-3xl text-xl leading-8">
            I’m working on the computing behind radar images, the data systems
            needed to study them, and physics-informed sensing at sea.
          </p>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-muted-foreground">
            This brings together synthetic aperture radar (SAR), GPU kernels,
            Sentinel-1 archives, and Seahound’s maritime applications.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#radar-work" className="tech-button bg-foreground text-background">
              Explore the projects
            </a>
            <Link href="/publications" className="tech-button border border-foreground bg-background">
              Publications
            </Link>
          </div>
        </header>
      </div>

      <section
        id="radar-work"
        aria-labelledby="radar-work-heading"
        className="container max-w-6xl py-12 md:py-16"
      >
        <h2 id="radar-work-heading" className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Projects and experiments
        </h2>
        <p className="mt-3 max-w-3xl text-lg leading-8 text-muted-foreground">
          Current work, measured results, and earlier experiments that shaped the next steps.
        </p>
        <nav aria-label="Radar projects" className="my-8 flex flex-wrap gap-x-6 gap-y-3">
          {work.map((project) => (
            <a key={project.id} href={`#${project.id}`} className="text-sm font-medium underline underline-offset-4">
              {project.title}
            </a>
          ))}
        </nav>

        <div className="border-b border-border">
          {work.map((project) => <RadarProjectCard key={project.id} work={project} />)}
        </div>

        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 text-base font-medium">
          <Link href="/livebench" className="underline underline-offset-4">All ongoing research</Link>
          <Link href="/contact" className="underline underline-offset-4">Discuss a collaboration</Link>
        </div>
      </section>
    </>
  );
}
