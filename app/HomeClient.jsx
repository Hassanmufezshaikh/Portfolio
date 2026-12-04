"use client";

import Navbar from "../src/components/Navbar/Navbar";
import Hero from "../src/components/Hero/Hero";
import About from "../src/components/About/About";
import Projects from "../src/components/Projects/Projects";
import Writing from "../src/components/Writing/Writing";
import Contact from "../src/components/Contact/Contact";

export default function HomeClient({ posts, podcasts }) {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects podcasts={podcasts} />
        <Writing posts={posts} />
        <Contact />
      </main>
    </>
  );
}
