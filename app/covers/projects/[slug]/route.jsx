import { renderCover } from "../../../../src/lib/cover";
import { slugify } from "../../../../src/lib/medium.server";
import projects from "../../../../src/content/projects.json";

/* Cover art for projects without a real screenshot, e.g. /covers/projects/rag-pipeline.
   Prerendered at build time. */
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.items.map((p) => ({ slug: slugify(p.name) }));
}

export async function GET(_req, { params }) {
  const { slug } = await params;
  const project = projects.items.find((p) => slugify(p.name) === slug);
  if (!project) return new Response("Not found", { status: 404 });

  return renderCover({
    key: slug,
    eyebrow: `${project.category} · ${project.year}`,
    title: project.name,
    chips: project.stack,
  });
}
