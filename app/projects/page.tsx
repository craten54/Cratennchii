import React from "react";
import PageShell from "@/components/PageShell";
import ProjectSection from "@/components/ProjectSection";

export default function ProjectsPage() {
  return (
    <PageShell label="PROJECTS" accent="emerald">
      <ProjectSection />
    </PageShell>
  );
}
