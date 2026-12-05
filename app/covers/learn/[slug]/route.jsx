import { renderCover } from "../../../../src/lib/cover";
import { getArticles } from "../../../../src/lib/articles.server";

/* Cover art for /learn articles, e.g. /covers/learn/event-loop-explained.
   Prerendered at build time. */
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return getArticles().map((a) => ({ slug: a.slug }));
}

export async function GET(_req, { params }) {
  const { slug } = await params;
  const a = getArticles().find((x) => x.slug === slug);
  if (!a) return new Response("Not found", { status: 404 });

  return renderCover({
    key: slug,
    eyebrow: `Learn · ${a.categoryLabel}`,
    title: a.title,
    chips: a.tags,
  });
}
