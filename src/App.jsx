import React, { useCallback, useEffect, useRef, useState } from "react";
import BootScreen from "./components/BootScreen";
import Sidebar from "./components/Sidebar";
import Hero from "./components/Hero";
import AboutMe from "./components/AboutMe";
import EducationPage from "./components/EducationPage";
import ExperiencePage from "./components/ExperiencePage";
import ProjectsPage from "./components/ProjectsPage";
import Skills from "./components/Skills";
import Github from "./components/Github";
import Certifications from "./components/Certifications";

// Sections that live on the long "rest" page and are scrolled to.
const SECTION_SELECTORS = {
  skills: "#skills",
};

// Sidebar items that open as their own page.
const PAGES = ["home", "about", "education", "experience", "projects"];

function App() {
  const [booted, setBooted] = useState(
    sessionStorage.getItem("portfolioBooted") === "true"
  );
  // "home" | "about" | "education" | "experience" | "projects" = own pages, "rest" = other sections
  const [view, setView] = useState("home");
  const [active, setActive] = useState("home");
  const pendingTarget = useRef(null);

  const handleBootComplete = () => {
    sessionStorage.setItem("portfolioBooted", "true");
    setBooted(true);
  };

  const scrollToTarget = (id) => {
    document
      .querySelector(SECTION_SELECTORS[id])
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleNavigate = useCallback(
    (id) => {
      setActive(id);
      if (PAGES.includes(id)) {
        pendingTarget.current = null;
        setView(id);
        window.scrollTo({ top: 0, behavior: "instant" });
        return;
      }
      if (view === "rest") {
        scrollToTarget(id);
      } else {
        pendingTarget.current = id;
        setView("rest");
      }
    },
    [view]
  );

  // After the sections mount, jump to the requested one
  useEffect(() => {
    if (view === "rest" && pendingTarget.current) {
      const id = pendingTarget.current;
      pendingTarget.current = null;
      requestAnimationFrame(() => scrollToTarget(id));
    }
  }, [view]);

  // Highlight the matching sidebar icon while scrolling the other sections
  useEffect(() => {
    if (view !== "rest") return;
    const ids = Object.keys(SECTION_SELECTORS);

    const onScroll = () => {
      const current = ids.findLast((id) => {
        const el = document.querySelector(SECTION_SELECTORS[id]);
        return el && el.getBoundingClientRect().top <= 160;
      });
      if (current) setActive(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [view]);

  return (
    <>
      {!booted && <BootScreen onComplete={handleBootComplete} />}
      <Sidebar active={active} onNavigate={handleNavigate} />
      <main>
        {view === "home" ? (
          <Hero onNavigate={handleNavigate} />
        ) : view === "about" ? (
          <AboutMe />
        ) : view === "education" ? (
          <EducationPage />
        ) : view === "experience" ? (
          <ExperiencePage />
        ) : view === "projects" ? (
          <ProjectsPage />
        ) : (
          <>
            <Skills />
            <Certifications />
            <Github />
            <div className="container" style={{ paddingTop: "100px" }}>
              <h1 className="section-heading">
                Welcome to <span>Yogyashri's Portfolio</span>
              </h1>
            </div>
          </>
        )}
      </main>
    </>
  );
}

export default App;