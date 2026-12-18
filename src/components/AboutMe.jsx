import React, { useEffect, useRef } from "react";
import {
  FiMapPin,
} from "react-icons/fi";
import {
  FaLayerGroup,
  FaJava,
  FaBrain,
  FaCloud,
  FaProjectDiagram,
  FaGraduationCap,
  FaLaptopCode,
  FaBriefcase,
  FaRocket,
  FaTrophy,
  FaMedal,
  FaAward,
  FaCertificate,
  FaQuoteLeft,
} from "react-icons/fa";
import "../styles/AboutMe.css";
import profileImage from "../assets/profile.jpg";

const interests = [
  { icon: FaLayerGroup, title: "Full Stack Development", note: "MERN Stack" },
  { icon: FaJava, title: "Java & Backend Development", note: "Server-side logic" },
  { icon: FaBrain, title: "AI & Machine Learning", note: "Learning by building" },
  { icon: FaCloud, title: "Cloud Computing & DevOps", note: "Deploy & operate" },
  { icon: FaProjectDiagram, title: "Data Structures & Problem Solving", note: "Think before coding" },
];

const education = [
  {
    icon: FaGraduationCap,
    title: "B.Tech in Computer Engineering",
    place: "SVKM's Institute of Technology, Dhule",
    tag: "CURRENT",
  },
  {
    icon: FaLaptopCode,
    title: "Diploma in Computer Engineering",
    place: "Nikam Institute of Technology, Gondur",
    tag: "COMPLETED",
  },
];

const experience = [
  {
    icon: FaBriefcase,
    title: "Full Stack Developer Intern",
    place: "Arcelor Pvt. Ltd., Nashik",
    points: [
      "Worked on web development and frontend-related tasks.",
      "Gained practical experience in application development.",
      "Received the Excellent Intern Award.",
    ],
  },
  {
    icon: FaRocket,
    title: "AI/ML and Web Development Virtual Internship",
    place: "Infosys Springboard",
    points: [
      "Worked on the RideWise project.",
      "Explored AI/ML and web development concepts.",
    ],
  },
];

const achievements = [
  { icon: FaTrophy, title: "State-Level Blind Coding Champion" },
  { icon: FaMedal, title: "National Hackathon – Top 40 Team" },
  { icon: FaAward, title: "Excellent Intern Award", sub: "Arcelor Pvt. Ltd." },
  { icon: FaAward, title: "Best Student Award", sub: ".NET MAUI Program" },
  { icon: FaCertificate, title: "NPTEL Introduction to Machine Learning", sub: "Certification" },
];

/* Adds the "in" class to .reveal elements when they scroll into view */
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const els = ref.current.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return ref;
}

function TimelineGroup({ label, command, items, renderBody }) {
  return (
    <div className="am-timeline-group reveal">
      <div className="am-group-label">
        <span>$</span> {command}
        <em>{label}</em>
      </div>
      <ol className="am-timeline">
        {items.map((item, i) => (
          <li className="am-timeline-item reveal" style={{ "--d": `${i * 0.1}s` }} key={item.title}>
            <span className="am-timeline-dot">
              {React.createElement(item.icon)}
            </span>
            <div className="am-timeline-card">
              <h4>{item.title}</h4>
              <p className="am-place">{item.place}</p>
              {renderBody(item)}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function AboutMe() {
  const rootRef = useReveal();

  return (
    <section className="aboutme" ref={rootRef}>
      <div className="am-grid-bg" />
      <div className="am-glow" />

      <div className="am-container">
        {/* ===== PROFILE + ABOUT ===== */}
        <div className="am-top">
          <aside className="am-profile reveal">
            <div className="am-profile-card">
              <div className="am-photo">
                <div className="am-orbit am-orbit-one" />
                <div className="am-orbit am-orbit-two" />
                <div className="am-photo-frame">
                  <img src={profileImage} alt="Yogyashri Patil" />
                </div>
              </div>

              <h2 className="am-name">Yogyashri Patil</h2>
              <p className="am-designation">
                <span className="am-part">Computer Engineering Student</span>
                <span className="am-sep">|</span>
                <span className="am-part">Full Stack Developer</span>
              </p>
              <span className="am-location">
                <FiMapPin /> Dhule, Maharashtra, India
              </span>
            </div>
          </aside>

          <div className="am-about">
            <span className="am-command reveal">yogyashri@portfolio:~$ cat about.txt</span>
            <h1 className="am-heading reveal">
              More About <span>Me</span>
            </h1>

            <div className="am-intro reveal">
              <p>
                Hi, I'm Yogyashri Patil, a Computer Engineering student and
                aspiring Full Stack Developer. I enjoy building practical
                applications, exploring new technologies, and solving
                real-world problems through code.
              </p>
              <p>
                My journey in technology started with Computer Engineering, and
                since then, I've been continuously exploring web development,
                Java, Artificial Intelligence, and Cloud technologies.
              </p>
              <p>
                I believe in learning by building. I enjoy experimenting with
                new ideas, working on projects, collaborating with others, and
                improving my technical skills every day.
              </p>
            </div>

            <h3 className="am-subheading reveal">
              <span>~/</span>Technical Interests
            </h3>
            <div className="am-interests">
              {interests.map(({ icon, title, note }, i) => (
                <div className="am-interest reveal" style={{ "--d": `${i * 0.07}s` }} key={title}>
                  <span className="am-interest-icon">{React.createElement(icon)}</span>
                  <div>
                    <strong>{title}</strong>
                    <small>{note}</small>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ===== EDUCATION & EXPERIENCE ===== */}
        <div className="am-block">
          <h3 className="am-subheading reveal">
            <span>~/</span>Education &amp; Experience
          </h3>
          <div className="am-timelines">
            <TimelineGroup
              command="cat education.log"
              label=""
              items={education}
              renderBody={(item) => <span className="am-tag">{item.tag}</span>}
            />
            <TimelineGroup
              command="cat experience.log"
              label=""
              items={experience}
              renderBody={(item) => (
                <ul>
                  {item.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              )}
            />
          </div>
        </div>

        {/* ===== ACHIEVEMENTS ===== */}
        <div className="am-block">
          <h3 className="am-subheading reveal">
            <span>~/</span>Achievements
          </h3>
          <div className="am-achievements">
            {achievements.map(({ icon, title, sub }, i) => (
              <div className="am-achievement reveal" style={{ "--d": `${i * 0.07}s` }} key={title}>
                <span className="am-achievement-icon">{React.createElement(icon)}</span>
                <h4>{title}</h4>
                {sub && <p>{sub}</p>}
              </div>
            ))}
          </div>
        </div>

        {/* ===== PHILOSOPHY ===== */}
        <div className="am-block">
          <figure className="am-quote reveal">
            <FaQuoteLeft className="am-quote-mark" />
            <span className="am-quote-label">Personal Philosophy</span>
            <blockquote>
              Learning never stops. Every line of code, every challenge, and
              every project brings me one step closer to becoming a better
              developer.
            </blockquote>
            <figcaption>— Yogyashri Patil</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

export default AboutMe;
