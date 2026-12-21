import React from "react";
import { FaBriefcase, FaRocket, FaLaptopCode, FaFlagCheckered } from "react-icons/fa";
import useReveal from "../hooks/useReveal";
import "../styles/Pages.css";

/* Roadmap order: first step -> current step (last item = where I am now).
   Reorder the items if the timeline should be different. */
const experience = [
  {
    icon: FaBriefcase,
    role: "Full Stack Developer Intern",
    company: "Arcelor Pvt. Ltd., Nashik",
    type: "Internship",
    points: [
      "Worked on web development and frontend-related tasks.",
      "Gained practical experience in application development.",
      "Received the Excellent Intern Award.",
    ],
    stack: ["Web Development", "Frontend"],
  },
  {
    icon: FaRocket,
    role: "AI/ML and Web Development Virtual Internship",
    company: "Infosys Springboard",
    type: "Virtual Internship",
    points: [
      "Worked on the RideWise project.",
      "Explored AI/ML and web development concepts.",
    ],
    stack: ["AI/ML", "Web Development"],
  },
  {
    icon: FaLaptopCode,
    role: "Software Developer Intern",
    company: "Nationin",
    type: "Internship",
    current: true,
    points: [
      "Currently working as a Software Developer Intern.",
      "Building real-world software alongside the development team.",
    ],
    stack: ["Software Development"],
  },
];

function ExperiencePage() {
  const rootRef = useReveal();

  return (
    <section className="pg" ref={rootRef}>
      <div className="pg-grid-bg" />
      <div className="pg-glow" />

      <div className="pg-container">
        <header className="pg-head">
          <span className="pg-command reveal">yogyashri@portfolio:~$ cat experience.log</span>
          <h1 className="pg-heading reveal">
            My <span>Experience</span>
          </h1>
          <p className="pg-sub reveal">The roadmap so far – one stop at a time.</p>
        </header>

        <ol className="rm">
          <li className="rm-start reveal">
            <span className="rm-start-dot" />
            <span className="rm-start-label">START</span>
          </li>

          {experience.map((e, i) => (
            <li
              className={`rm-step ${e.current ? "current" : ""} reveal`}
              style={{ "--d": `${i * 0.1}s` }}
              key={e.role}
            >
              <div className="rm-station">
                <span className="rm-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="rm-node">{React.createElement(e.icon)}</span>
              </div>
              <article className="rm-card">
                <div className="rm-badges">
                  <span className="pg-tag">{e.type}</span>
                  {e.current && <span className="rm-now">● YOU ARE HERE</span>}
                </div>
                <h3>{e.role}</h3>
                <p className="pg-place">{e.company}</p>
                <ul>
                  {e.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <div className="xp-stack">
                  {e.stack.map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </div>
              </article>
            </li>
          ))}

          <li className="rm-end reveal">
            <span className="rm-end-icon">
              <FaFlagCheckered />
            </span>
            <span className="rm-start-label">NEXT: THE JOURNEY CONTINUES</span>
          </li>
        </ol>
      </div>
    </section>
  );
}

export default ExperiencePage;