import React from "react";
import { FaCarSide, FaCode } from "react-icons/fa";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import useReveal from "../hooks/useReveal";
import "../styles/Pages.css";

/* Add more projects by copying an object. Leave github/live as "" to hide the button. */
const projects = [
  {
    icon: FaCarSide,
    title: "RideWise",
    kind: "Infosys Springboard Internship Project",
    desc: "Built during the AI/ML and Web Development virtual internship, combining web development with AI/ML concepts.",
    stack: ["React", "AI/ML", "Web"],
    github: "",
    live: "",
  },
  {
    icon: FaCode,
    title: "Your Next Project",
    kind: "Personal Project",
    desc: "Replace this with your own project description.",
    stack: ["MERN", "Java"],
    github: "",
    live: "",
  },
];

function ProjectsPage() {
  const rootRef = useReveal();

  return (
    <section className="pg" ref={rootRef}>
      <div className="pg-grid-bg" />
      <div className="pg-glow" />

      <div className="pg-container">
        <header className="pg-head">
          <span className="pg-command reveal">yogyashri@portfolio:~$ ls ~/projects</span>
          <h1 className="pg-heading reveal">
            My <span>Projects</span>
          </h1>
          <p className="pg-sub reveal">Things I have built while learning by building.</p>
        </header>

        <div className="pj-grid">
          {projects.map((p, i) => (
            <article className="pj-card reveal" style={{ "--d": `${i * 0.1}s` }} key={p.title}>
              <span className="pj-icon">{React.createElement(p.icon)}</span>
              <span className="pg-tag">{p.kind}</span>
              <h3>{p.title}</h3>
              <p className="pj-desc">{p.desc}</p>
              <div className="xp-stack">
                {p.stack.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
              {(p.github || p.live) && (
                <div className="pj-links">
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noreferrer">
                      <FiGithub /> Code
                    </a>
                  )}
                  {p.live && (
                    <a href={p.live} target="_blank" rel="noreferrer">
                      <FiExternalLink /> Live
                    </a>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProjectsPage;
