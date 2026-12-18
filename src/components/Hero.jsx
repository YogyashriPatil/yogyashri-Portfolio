import React from "react";
import "../styles/Hero.css";
import profileImage from "../assets/profile.jpg";

function Hero({ onNavigate }) {
  return (
    <section className="hero-section" id="home">
      {/* Background effects (same grid + glow as before) */}
      <div className="hero-grid" />
      <div className="hero-glow" />

      <div className="hero-container">
        {/* CENTER: introduction card */}
        <div className="hero-card">
          <div className="hero-card-bar">
            <span className="dot dot-red" />
            <span className="dot dot-yellow" />
            <span className="dot dot-green" />
            <span className="hero-card-path">yogyashri@portfolio:~$ whoami</span>
          </div>

          <div className="hero-card-body">
            <h1 className="hero-title">
              Hi, I'm <span>Yogyashri Patil.</span>
            </h1>

            <p className="hero-role">
              <span className="role-prefix">~/</span>
              <span className="role-part">Computer Engineering Student</span>
              <span className="role-sep">|</span>
              <span className="role-part">Full Stack Developer</span>
            </p>

            <p className="hero-description">
              I turn ideas into clean, useful web applications. I enjoy
              solving real problems, building full stack projects and
              exploring Cloud and DevOps, and I'm always learning
              something new along the way.
            </p>

            <div className="hero-tags">
              <span>✦ Hackathon Top 40</span>
              <span>✦ Blind Coding Runner-up</span>
              <span>✦ Best Student Award</span>
            </div>

            <div className="hero-buttons">
              <button
                type="button"
                className="hero-btn primary-btn"
                onClick={() => onNavigate?.("projects")}
              >
                Explore Projects <span>↗</span>
              </button>
              <a
                className="hero-btn secondary-btn"
                href="https://github.com/YogyashriPatil"
                target="_blank"
                rel="noreferrer"
              >
                GitHub <span>→</span>
              </a>
            </div>
          </div>
        </div>

        {/* RIGHT: profile */}
        <div className="hero-visual">
          <div className="hero-image-container">
            <div className="profile-orbit orbit-one" />
            <div className="profile-orbit orbit-two" />

            <div className="profile-image-wrapper">
              <img
                src={profileImage}
                alt="Yogyashri Patil"
                className="hero-profile-image"
              />
            </div>

            <div className="floating-card card-top">
              <span className="card-icon">{"</>"}</span>
              <div>
                <strong>Developer</strong>
                <small>Building &amp; Creating</small>
              </div>
            </div>

            <div className="floating-card card-bottom">
              <span className="card-icon">⌘</span>
              <div>
                <strong>Always Learning</strong>
                <small>Code, Learn, Repeat</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
