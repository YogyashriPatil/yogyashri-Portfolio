import React from "react";
import { FaBriefcase, FaRocket } from "react-icons/fa";
import useReveal from "../hooks/useReveal";
import "../styles/Pages.css";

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
          <p className="pg-sub reveal">Where I have worked, built and learned on the job.</p>
        </header>

        <div className="xp-list">
          {experience.map((e, i) => (
            <article className="xp-card reveal" style={{ "--d": `${i * 0.1}s` }} key={e.role}>
              <div className="xp-side">
                <span className="xp-icon">{React.createElement(e.icon)}</span>
                <span className="xp-index">0{i + 1}</span>
              </div>
              <div className="xp-body">
                <span className="pg-tag">{e.type}</span>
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
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ExperiencePage;
