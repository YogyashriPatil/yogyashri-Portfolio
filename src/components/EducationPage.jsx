import React from "react";
import { FaSchool, FaLaptopCode, FaGraduationCap } from "react-icons/fa";
import useReveal from "../hooks/useReveal";
import "../styles/Pages.css";

/* Cycle-wise education, latest -> oldest (B.Tech to SSC).
   Items alternate left / right automatically (zigzag).
   Replace the placeholder values with your real details. */
const cycles = [
  {
    cycle: "Cycle 01",
    icon: FaGraduationCap,
    title: "B.Tech in Computer Engineering",
    place: "SVKM's Institute of Technology, Dhule",
    year: "2024 – Present",
    score: "7.9 CGPA",
    note: "Full stack, Java, AI/ML and cloud – learning by building real projects.",
    tag: "CURRENT",
  },
  {
    cycle: "Cycle 02",
    icon: FaLaptopCode,
    title: "Diploma in Computer Engineering",
    place: "Nikam Institute of Technology, Gondur",
    year: "2021 – 2024",
    score: "90%",
    note: "First hands-on programming, databases and web development.",
    tag: "COMPLETED",
  },
  {
    cycle: "Cycle 03",
    icon: FaSchool,
    title: "Secondary School (SSC)",
    place: "Your School Name, Dhule",
    year: "2021",
    score: "94%",
    note: "Where the foundation was built – mathematics, logic and first curiosity about computers.",
    tag: "COMPLETED",
  },
];

function EducationPage() {
  const rootRef = useReveal();

  return (
    <section className="pg" ref={rootRef}>
      <div className="pg-grid-bg" />
      <div className="pg-glow" />

      <div className="pg-container">
        <header className="pg-head">
          <span className="pg-command reveal">yogyashri@portfolio:~$ cat education.log</span>
          <h1 className="pg-heading reveal">
            My <span>Education</span>
          </h1>
          <p className="pg-sub reveal">Cycle by cycle – how the journey has unfolded.</p>
        </header>

        <ol className="zz">
          {cycles.map((c, i) => (
            <li
              className={`zz-item ${i % 2 === 0 ? "left" : "right"} reveal`}
              style={{ "--d": `${i * 0.1}s` }}
              key={c.title}
            >
              <span className="zz-dot">{React.createElement(c.icon)}</span>
              <div className="zz-card">
                <span className="zz-cycle">{c.cycle}</span>
                <h3>{c.title}</h3>
                <p className="pg-place">{c.place}</p>
                <div className="zz-meta">
                  <span>{c.year}</span>
                  <span>{c.score}</span>
                </div>
                <p className="zz-note">{c.note}</p>
                <span className="pg-tag">{c.tag}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default EducationPage;