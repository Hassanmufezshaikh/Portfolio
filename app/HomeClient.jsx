"use client";

import Navbar from "../src/components/Navbar/Navbar";
import Hero from "../src/components/Hero/Hero";
import About from "../src/components/About/About";
import Experience from "../src/components/Experience/Experience";
import Projects from "../src/components/Projects/Projects";
import Contact from "../src/components/Contact/Contact";

export default function HomeClient({ hasResume }) {
  return (
    <>
      <Navbar />
      <main>
        <Hero hasResume={hasResume} />
        <About />
        <Experience />
        <Projects />
        <Contact hasResume={hasResume} />
      </main>
    </>
  );
}
