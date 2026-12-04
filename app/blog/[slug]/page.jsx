import { notFound } from "next/navigation";
import { getPosts, getPost } from "../../../src/content/loader.server";
import BlogPostClient from "./BlogPostClient";

export function generateStaticParams() {
  const posts = getPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      type: "article",
      title: `${post.title} | Mohammed Khan`,
      description: post.excerpt,
      url: `https://www.mohdkhan.com/blog/${post.slug}`,
      images: [{ url: post.image }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} | Mohammed Khan`,
      description: post.excerpt,
      images: [post.image],
    },
    alternates: {
      canonical: `https://www.mohdkhan.com/blog/${post.slug}`,
    },
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const posts = getPosts();
  const post = getPost(slug);

  if (!post) notFound();

  const currentIndex = posts.findIndex((p) => p.slug === slug);
  const nextPost = posts[(currentIndex + 1) % posts.length];

  const sameTopic = posts.filter(
    (p) => p.slug !== slug && p.tag === post.tag,
  );
  const others = posts.filter(
    (p) => p.slug !== slug && p.tag !== post.tag,
  );
  const relatedPosts = [...sameTopic, ...others].slice(0, 2);

  const blogPostSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: post.title,
        description: post.excerpt,
        image: post.image,
        author: {
          "@type": "Person",
          name: "Mohammed Khan",
          url: "https://www.mohdkhan.com/",
        },
        publisher: {
          "@type": "Person",
          name: "Mohammed Khan",
          url: "https://www.mohdkhan.com/",
        },
        datePublished: post.date,
        url: `https://www.mohdkhan.com/blog/${post.slug}`,
        mainEntityOfPage: `https://www.mohdkhan.com/blog/${post.slug}`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://www.mohdkhan.com/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: "https://www.mohdkhan.com/#writing",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: post.title,
            item: `https://www.mohdkhan.com/blog/${post.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostSchema) }}
      />
      <BlogPostClient
        post={post}
        nextPost={nextPost}
        relatedPosts={relatedPosts}
      />
    </>
  );
}
