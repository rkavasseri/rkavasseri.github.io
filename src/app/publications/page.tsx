import type { Metadata } from "next";

import { PublicationsSection } from "@/components/publications-section";
import { siteConfig } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Publications",
  description: `Publications and presentations by ${siteConfig.name} — journal articles, conference papers, and posters on power systems, nonlinear dynamics, cybersecurity, and remote sensing.`,
};

export default function PublicationsPage() {
  return <PublicationsSection />;
}
