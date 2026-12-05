import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode from "rehype-pretty-code";

import CodeFigure from "../components/Learn/CodeFigure";
import Callout from "../components/Learn/Callout";
import Playground from "../components/Learn/Playground";
import PythonRunner from "../components/Learn/PythonRunner";
import FlexGridDemo from "../components/Learn/demos/FlexGridDemo";
import EventLoopDemo from "../components/Learn/demos/EventLoopDemo";
import DebounceDemo from "../components/Learn/demos/DebounceDemo";

/* Server-side MDX pipeline for /learn articles.
   - remark-gfm: tables, task lists, strikethrough
   - rehype-slug + autolink-headings: ids + "link to this heading" anchors
   - rehype-pretty-code (Shiki): build-time syntax highlighting, both themes
     emitted as CSS variables so the theme toggle needs no re-render.
     Fence meta supports title="file.js", {2-4} line highlights and showLineNumbers. */
const prettyCodeOptions = {
  theme: { light: "github-light", dark: "github-dark-dimmed" },
  keepBackground: false,
  defaultLang: "plaintext",
};

const components = {
  // rehype-pretty-code wraps every code block in <figure data-rehype-pretty-code-figure>.
  figure: (props) =>
    props["data-rehype-pretty-code-figure"] !== undefined ? <CodeFigure {...props} /> : <figure {...props} />,
  a: ({ href = "", ...props }) =>
    /^https?:\/\//.test(href) ? (
      <a href={href} target="_blank" rel="noopener noreferrer" {...props} />
    ) : (
      <a href={href} {...props} />
    ),
  Callout,
  Playground,
  PythonRunner,
  FlexGridDemo,
  EventLoopDemo,
  DebounceDemo,
};

export function ArticleBody({ source }) {
  return (
    <MDXRemote
      source={source}
      components={components}
      options={{
        // Articles are our own files in the repo, so allow JS expressions in
        // props (e.g. files={{…}} for <Playground>) but keep the guard that
        // strips dangerous ones (eval, Function, import()...).
        blockJS: false,
        blockDangerousJS: true,
        mdxOptions: {
          remarkPlugins: [remarkGfm],
          rehypePlugins: [
            rehypeSlug,
            [rehypeAutolinkHeadings, {
              behavior: "append",
              properties: { className: ["heading-anchor"], ariaLabel: "Link to this heading" },
              content: { type: "text", value: "#" },
            }],
            [rehypePrettyCode, prettyCodeOptions],
          ],
        },
      }}
    />
  );
}
