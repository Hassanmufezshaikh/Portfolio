"use client";

import Navbar from "../src/components/Navbar/Navbar";
import Hero from "../src/components/Hero/Hero";
import About from "../src/components/About/About";
import Experience from "../src/components/Experience/Experience";
import Projects from "../src/components/Projects/Projects";
import Writing from "../src/components/Writing/Writing";
import Life from "../src/components/Life/Life";
import Contact from "../src/components/Contact/Contact";

export default function HomeClient({ hasResume, latestPosts }) {
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero hasResume={hasResume} />
        <About />
        <Experience />
        <Projects />
        <Writing posts={latestPosts} />
        <Life />
        <Contact hasResume={hasResume} />
      </main>
    </>
  );
}
