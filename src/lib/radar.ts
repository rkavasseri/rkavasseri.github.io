import { getBenchProject } from "@/lib/livebench";
import { projects } from "@/lib/projects";

export interface RadarLink {
  label: string;
  href: string;
}

interface RadarWorkDefinition {
  id: string;
  title: string;
  focus: string;
  summary: string;
  source:
    | { kind: "notes"; slug: string }
    | { kind: "project"; title: string };
  resources?: RadarLink[];
}

export interface RadarWork {
  id: string;
  title: string;
  focus: string;
  summary: string;
  status: string;
  updated?: string;
  latestResult: string;
  next?: string;
  links: RadarLink[];
}

const work: RadarWorkDefinition[] = [
  {
    id: "tcsar",
    title: "tcsar",
    focus: "GPU radar computing",
    summary:
      "Fused radar and InSAR kernels for AMD GPUs, with numerical accuracy checks and comparisons against vendor libraries.",
    source: { kind: "notes", slug: "tcsar" },
    resources: [
      { label: "Code", href: "https://github.com/rkavasseri/tcsar" },
      {
        label: "Software DOI",
        href: "https://doi.org/10.5281/zenodo.24686297",
      },
      {
        label: "Paper draft and reproducibility",
        href: "https://github.com/rkavasseri/tcsar/tree/main/paper/pasc27",
      },
    ],
  },
  {
    id: "seahound",
    title: "Seahound",
    focus: "Maritime sensing",
    summary:
      "Using satellite radar, ocean backscatter models, and uncertainty estimates to detect vessels when AIS data is unavailable.",
    source: { kind: "project", title: "Seahound" },
    resources: [
      {
        label: "2026 conference abstract",
        href: "https://events.techconnect.org/DTCFall/partner/abstract/poster.php?i=147",
      },
    ],
  },
  {
    id: "sentinel-1-icechunk",
    title: "Sentinel-1 × Icechunk",
    focus: "Scientific radar data",
    summary:
      "Testing how Sentinel-1 wave-mode radar data should be stored and read for repeated scientific analysis.",
    source: { kind: "notes", slug: "s1-wave-icechunk" },
  },
  {
    id: "tensar",
    title: "tenSAR",
    focus: "SAR image formation",
    summary:
      "Earlier CUDA experiments in SAR image formation, kernel fusion, and setup cost that led to tcsar.",
    source: { kind: "notes", slug: "tensar" },
  },
];

export function isRadarStudy(slug: string): boolean {
  return work.some(
    (item) => item.source.kind === "notes" && item.source.slug === slug,
  );
}

/** Read status, results, and next steps from the existing project records. */
export function getRadarWork(): RadarWork[] {
  return work.flatMap((item): RadarWork[] => {
    if (item.source.kind === "notes") {
      const project = getBenchProject(item.source.slug);
      if (!project) return [];

      return [{
        id: item.id,
        title: item.title,
        focus: item.focus,
        summary: item.summary,
        status: project.status,
        updated: project.updated,
        latestResult: project.lastGate.result,
        next: project.next,
        links: [
          { label: "Research notes", href: `/livebench/${project.slug}` },
          ...(item.resources ?? []),
        ],
      }];
    }

    const projectTitle = item.source.title;
    const project = projects.find((candidate) => candidate.title === projectTitle);
    if (!project) return [];

    const links: RadarLink[] = [
      { label: "Project details", href: project.anchor ? `/projects#${project.anchor}` : "/projects" },
      ...(item.resources ?? []),
    ];
    if (project.links?.maritime) {
      links.push({ label: "Maritime app", href: project.links.maritime });
    }
    if (project.links?.paper) {
      links.push({ label: "Hormuz case study", href: project.links.paper });
    }

    return [{
      id: item.id,
      title: item.title,
      focus: item.focus,
      summary: item.summary,
      status: project.status ?? "Prototype",
      latestResult: project.description,
      links,
    }];
  });
}
