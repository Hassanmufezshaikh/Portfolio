"use client";

import dynamic from "next/dynamic";
import Navbar from "../src/components/Navbar/Navbar";
import Hero from "../src/components/Hero/Hero";
import About from "../src/components/About/About";
import Experience from "../src/components/Experience/Experience";
import Projects from "../src/components/Projects/Projects";
import Writing from "../src/components/Writing/Writing";
import LearnTeaser from "../src/components/Learn/LearnTeaser";
import Life from "../src/components/Life/Life";
import Contact from "../src/components/Contact/Contact";

// React Flow measures the DOM, so the diagram renders on the client only.
// Its section reserves the same height while loading, so nothing jumps.
const Architecture = dynamic(() => import("../src/components/Architecture/Architecture"), {
  ssr: false,
  loading: () => <div style={{ minHeight: 1000 }} aria-hidden="true" />,
});

export default function HomeClient({ hasResume, latestPosts, latestArticles }) {
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero hasResume={hasResume} />
        <Architecture />
        <About />
        <Experience />
        <Projects />
        <LearnTeaser articles={latestArticles} />
        <Writing posts={latestPosts} />
        <Life />
        <Contact hasResume={hasResume} />
      </main>
    </>
  );
}
