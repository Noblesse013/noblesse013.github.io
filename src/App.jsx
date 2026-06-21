import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { sfx } from "./utils/soundEffects";
import CustomCursor from "./components/CustomCursor";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Achievements from "./components/Achievements";
import Projects from "./components/Projects";
import Research from "./components/Research";
import LearningHighlights from "./components/LearningHighlights";
import Testimonials from "./components/Testimonials";
import Blog from "./components/Blog";
import Videos from "./components/Videos";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { Divider } from "./components/TermUI";

export default function App() {
  const [loading, setLoading] = useState(true);

  // Lock scroll + start at top while the boot loader is on screen.
  useEffect(() => {
    if (loading) {
      window.scrollTo(0, 0);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [loading]);

  return (
    <>
      <CustomCursor />

      <AnimatePresence>
        {loading && <Loader key="loader" onDone={() => setLoading(false)} />}
      </AnimatePresence>

      {/* CRT atmosphere */}
      <div className="crt-vignette" aria-hidden="true" />
      <div className="crt-overlay" aria-hidden="true" />

      <Navbar />
      <main>
        <Hero />
        <About />
        <Divider label="skills" />
        <Skills />
        <Divider label="experience" />
        <Experience />
        <Divider label="achievements" />
        <Achievements />
        <Divider label="projects" />
        <Projects />
        <Divider label="research" />
        <Research />
        <Divider label="learning" />
        <LearningHighlights />
        <Divider label="reviews" />
        <Testimonials />
        <Divider label="blog" />
        <Blog />
        <Divider label="videos" />
        <Videos />
        <Divider label="contact" />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
