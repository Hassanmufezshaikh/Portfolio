import { renderCover } from "../../../../src/lib/cover";
import { getNotes, SOURCE_LABELS } from "../../../../src/lib/posts.server";

/* Cover art for LinkedIn / X notes that have no image of their own,
   e.g. /covers/notes/learning-agentic-ai-by-building-projects. Prerendered at build time. */
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return getNotes().map((n) => ({ slug: n.slug }));
}

export async function GET(_req, { params }) {
  const { slug } = await params;
  const note = getNotes().find((n) => n.slug === slug);
  if (!note) return new Response("Not found", { status: 404 });

  const date = new Date(note.date).toLocaleDateString("en-GB", { month: "short", year: "numeric" });
  return renderCover({
    key: slug,
    eyebrow: `${SOURCE_LABELS[note.source] ?? "Note"} · ${date}`,
    title: note.title,
    chips: note.tags,
  });
}
