import React, { useState, useEffect, useRef } from "react";
import "../styles/Skills.css";

const skillCategories = [
  "All",
  "Languages",
  "Frontend",
  "Backend",
  "Database",
  "Cloud & DevOps",
  "Tools",
];

const skills = [
  // Languages
  { name: "Java", category: "Languages", icon: "☕", description: "Programming & DSA" },
  { name: "Python", category: "Languages", icon: "🐍", description: "ML & Backend" },
  { name: "JavaScript", category: "Languages", icon: "JS", description: "Web Development" },

  // Frontend
  { name: "React.js", category: "Frontend", icon: "⚛", description: "Component-based UI" },
  { name: "Next.js", category: "Frontend", icon: "▲", description: "Full Stack React" },
  { name: "HTML5", category: "Frontend", icon: "🌐", description: "Web Structure" },
  { name: "CSS3", category: "Frontend", icon: "🎨", description: "Responsive Styling" },

  // Backend
  { name: "Node.js", category: "Backend", icon: "🟢", description: "Server-side JavaScript" },
  { name: "Express.js", category: "Backend", icon: "🚀", description: "REST APIs" },
  { name: "Flask", category: "Backend", icon: "🐍", description: "Python Backend" },

  // Database
  { name: "MongoDB", category: "Database", icon: "🍃", description: "NoSQL Database" },
  { name: "PostgreSQL", category: "Database", icon: "🐘", description: "Relational Database" },
  { name: "MySQL", category: "Database", icon: "🗄️", description: "SQL Database" },

  // Cloud and DevOps
  { name: "AWS", category: "Cloud & DevOps", icon: "☁️", description: "Cloud Fundamentals" },
  { name: "Docker", category: "Cloud & DevOps", icon: "🐳", description: "Containerization" },
  { name: "Linux", category: "Cloud & DevOps", icon: "🐧", description: "Command Line" },

  // Tools
  { name: "Git", category: "Tools", icon: "🔀", description: "Version Control" },
  { name: "GitHub", category: "Tools", icon: "🐙", description: "Code Collaboration" },
  { name: "VS Code", category: "Tools", icon: "💻", description: "Code Editor" },
];

// Evenly distribute points on a sphere (Fibonacci sphere)
function getSpherePoints(count) {
  const points = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = count === 1 ? 0 : 1 - (i / (count - 1)) * 2;
    const radius = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    points.push({
      x: Math.cos(theta) * radius,
      y,
      z: Math.sin(theta) * radius,
    });
  }
  return points;
}

function Skills() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedSkill, setSelectedSkill] = useState(skills[0]);
  const [rotation, setRotation] = useState({ x: 0.2, y: 0 });
  const isDraggingRef = useRef(false);
  const lastPosRef = useRef({ x: 0, y: 0 });
  const velocityRef = useRef({ x: 0, y: 0.004 });

  const filteredSkills =
    activeCategory === "All"
      ? skills
      : skills.filter((skill) => skill.category === activeCategory);

  const spherePoints = getSpherePoints(filteredSkills.length);

  useEffect(() => {
    let animationFrameId;
    const animate = () => {
      if (!isDraggingRef.current) {
        setRotation((prev) => ({
          x: prev.x + velocityRef.current.x,
          y: prev.y + velocityRef.current.y,
        }));
        velocityRef.current.x *= 0.95;
        velocityRef.current.y += (0.004 - velocityRef.current.y) * 0.04;
      }
      animationFrameId = requestAnimationFrame(animate);
    };
    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  const handlePointerDown = (e) => {
    isDraggingRef.current = true;
    lastPosRef.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - lastPosRef.current.x;
    const dy = e.clientY - lastPosRef.current.y;
    lastPosRef.current = { x: e.clientX, y: e.clientY };

    const rotY = dx * 0.007;
    const rotX = -dy * 0.007;
    velocityRef.current = { x: rotX, y: rotY };
    setRotation((prev) => ({
      x: Math.max(-1.2, Math.min(1.2, prev.x + rotX)),
      y: prev.y + rotY,
    }));
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  const globeRadius = 155;
  const cosX = Math.cos(rotation.x);
  const sinX = Math.sin(rotation.x);
  const cosY = Math.cos(rotation.y);
  const sinY = Math.sin(rotation.y);

  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">

        {/* HEADING */}
        <div className="skills-heading">
          <span className="skills-command">
            yogyashri@portfolio:~$ ls ~/skills
          </span>
          <h2>
            Technical <span>Skills.</span>
          </h2>
          <p>
            Technologies and tools I use to turn ideas into applications.
          </p>
        </div>

        {/* TERMINAL INFO BAR */}
        <div className="skills-terminal-bar">
          <div className="skills-terminal-dots">
            <span></span>
            <span></span>
            <span></span>
          </div>
          <span>~/portfolio/technical-skills</span>
          <span className="skills-terminal-status">
            {filteredSkills.length} ITEMS
          </span>
        </div>

        {/* MAIN 2-COLUMN LAYOUT: CENTER GLOBE + RIGHT TABS PANEL */}
        <div className="skills-main-layout">

          {/* CENTER: MOVABLE 4D EARTH */}
          <div className="earth-column">
            <div
              className="earth-stage"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
            >
              <div className="earth-core">
                <div className="earth-grid" />
                <div className="earth-ring earth-ring-1" />
                <div className="earth-ring earth-ring-2" />
                <div className="earth-atmosphere" />
              </div>

              {filteredSkills.map((skill, index) => {
                const p = spherePoints[index];
                const x1 = p.x * cosY - p.z * sinY;
                const z1 = p.x * sinY + p.z * cosY;
                const y2 = p.y * cosX - z1 * sinX;
                const z2 = p.y * sinX + z1 * cosX;

                const scale = (z2 + 2.2) / 3.2;
                const opacity = Math.max(0.28, (z2 + 1.4) / 2.4);
                const x = x1 * globeRadius;
                const y = y2 * globeRadius;
                const isSelected = selectedSkill?.name === skill.name;

                return (
                  <button
                    key={skill.name}
                    type="button"
                    className={`earth-node ${isSelected ? "earth-node-active" : ""}`}
                    style={{
                      transform: `translate(-50%, -50%) translate3d(${x}px, ${y}px, 0) scale(${
                        isSelected ? scale * 1.18 : scale
                      })`,
                      opacity: isSelected ? 1 : opacity,
                      zIndex: isSelected ? 100 : Math.round((z2 + 1) * 50),
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedSkill(skill);
                    }}
                    title={`${skill.name} - ${skill.description}`}
                  >
                    <span className="earth-node-icon">{skill.icon}</span>
                    <span className="earth-node-label">{skill.name}</span>
                  </button>
                );
              })}
            </div>

            <div className="earth-info-hint">
              <span className="earth-hint-dot" />
              Drag the globe with your mouse to rotate
            </div>
          </div>

          {/* RIGHT: SELECTED SKILL CARD + CATEGORY TABS */}
          <aside className="skills-side-panel">
            {selectedSkill && (
              <div className="side-active-card">
                <div className="skill-card-top">
                  <span className="skill-icon">{selectedSkill.icon}</span>
                  <span className="skill-extension">.dev</span>
                </div>
                <h3>{selectedSkill.name}</h3>
                <p>{selectedSkill.description}</p>
                <div className="skill-card-bottom">
                  <span>{selectedSkill.category}</span>
                  <span className="skill-arrow">↗</span>
                </div>
              </div>
            )}

            <div className="side-list-header">
              <span>CATEGORIES</span>
              <span>{skillCategories.length}</span>
            </div>

            <div className="side-filters">
              {skillCategories.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={`skill-filter ${
                    activeCategory === category ? "filter-active" : ""
                  }`}
                  onClick={() => {
                    setActiveCategory(category);
                    const nextList =
                      category === "All"
                        ? skills
                        : skills.filter((s) => s.category === category);
                    setSelectedSkill(nextList[0] || null);
                  }}
                >
                  {category === "All" ? "ls -all" : category}
                </button>
              ))}
            </div>
          </aside>

        </div>

        {/* TERMINAL FOOTER */}
        <div className="skills-footer">
          <span className="skills-prompt">
            yogyashri@portfolio:~$
          </span>
          <span> echo "Always learning new technologies"</span>
          <span className="skills-cursor">▋</span>
        </div>

      </div>
    </section>
  );
}

export default Skills;