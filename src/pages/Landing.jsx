
import React, { useEffect, useState } from "react";
import "./Landing.css";

const campusScenes = [
  {
    id: 1,
    name: "Campus Life",
    subtitle: "Welcome to your campus.",
    description:
      "Discover the people, places and experiences that make Saraswati College of Engineering special.",
    image: "/images/saraswati-campus.webp",
    number: "01",
  },
  {
    id: 2,
    name: "Academics",
    subtitle: "Learn beyond the classroom.",
    description:
      "Stay connected with your courses, academic updates, resources and learning journey.",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=2000&q=85",
    number: "02",
  },
  {
    id: 3,
    name: "Innovation",
    subtitle: "Ideas become possibilities.",
    description:
      "Explore projects, technical communities, workshops and opportunities to build something new.",
    image:
      "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=2000&q=85",
    number: "03",
  },
  {
    id: 4,
    name: "Events",
    subtitle: "Make every moment count.",
    description:
      "Find upcoming events, college activities, competitions and experiences worth being part of.",
    image:
      "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=2000&q=85",
    number: "04",
  },
  {
    id: 5,
    name: "Community",
    subtitle: "Better things happen together.",
    description:
      "Connect with students, discover communities and make your campus experience more meaningful.",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=2000&q=85",
    number: "05",
  },
];

export default function Landing({ onLogin }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  const activeScene = campusScenes[activeIndex];

  const goToScene = (index) => {
    const nextIndex =
      (index + campusScenes.length) % campusScenes.length;

    setActiveIndex(nextIndex);
  };

  const nextScene = () => goToScene(activeIndex + 1);
  const previousScene = () => goToScene(activeIndex - 1);

  const scrollToSection = (sectionId) => {
    setMenuOpen(false);

    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleLogin = () => {
    setMenuOpen(false);

    if (typeof onLogin === "function") {
      onLogin();
    } else {
      console.warn("onLogin callback was not provided.");
    }
  };

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "ArrowRight") nextScene();
      if (event.key === "ArrowLeft") previousScene();
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex]);

  return (
    <main className="campus-landing">

      {/* HERO SECTION */}

      <section className="cinematic-hero" id="home">

        <div
          className="hero-background"
          key={activeScene.id}
          style={{
            backgroundImage: `url("${activeScene.image}")`,
            transform: `scale(1.08) translateY(${scrollY * 0.12}px)`,
          }}
        />

        <div className="hero-overlay" />

        {/* NAVIGATION */}

        <header className="landing-nav">

          <button
            className="brand"
            onClick={() => scrollToSection("home")}
          >
            <span className="brand-symbol">C</span>
            <span>
              CAMPUS<span className="brand-light">OS</span>
            </span>
          </button>

          <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`}>

            <button onClick={() => scrollToSection("home")}>
              Home
            </button>

            <button onClick={() => scrollToSection("experience")}>
              Experience
            </button>

            <button onClick={() => scrollToSection("about")}>
              About
            </button>

            <button onClick={handleLogin} className="mobile-login">
              Get Started ↗
            </button>

          </nav>

          <button className="nav-cta" onClick={handleLogin}>
            Get Started <span>↗</span>
          </button>

          <button
            className={`menu-toggle ${menuOpen ? "menu-active" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            <span />
            <span />
          </button>

        </header>

        {/* MAIN HERO CONTENT */}

        <div className="hero-content" key={activeScene.id}>

          <div className="hero-copy">

            <div className="eyebrow">
              <span className="eyebrow-line" />
              YOUR CAMPUS. ONE PLATFORM.
            </div>

            <div className="hero-counter">
              {activeScene.number} <span>/ 05</span>
            </div>

            <h1>{activeScene.name}</h1>

            <h2>{activeScene.subtitle}</h2>

            <p>{activeScene.description}</p>

            <div className="hero-actions">

              <button
                className="primary-button"
                onClick={handleLogin}
              >
                Enter CampusOS <span>↗</span>
              </button>

              <button
                className="text-button"
                onClick={() => scrollToSection("experience")}
              >
                Discover more <span>↓</span>
              </button>

            </div>

          </div>

          {/* CAMPUS SCENE CARDS */}

          <div className="hero-gallery">

            <div className="gallery-heading">
              <span>EXPLORE YOUR CAMPUS</span>
              <span>0{activeIndex + 1} / 05</span>
            </div>

            <div className="scene-cards">

              {campusScenes.map((scene, index) => (

                <button
                  className={`scene-card ${
                    activeIndex === index
                      ? "scene-card-active"
                      : ""
                  }`}
                  key={scene.id}
                  onClick={() => goToScene(index)}
                  aria-label={`Explore ${scene.name}`}
                  aria-pressed={activeIndex === index}
                >

                  <img
                    src={scene.image}
                    alt={scene.name}
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />

                  <span className="scene-card-shade" />

                  <span className="scene-card-number">
                    {scene.number}
                  </span>

                  <span className="scene-card-name">
                    {scene.name}
                  </span>

                  {activeIndex === index && (
                    <span className="scene-card-arrow">↗</span>
                  )}

                </button>

              ))}

            </div>

            <div className="gallery-controls">

              <span>SELECT A SPACE TO EXPLORE</span>

              <div className="arrow-controls">

                <button
                  onClick={previousScene}
                  aria-label="Previous campus scene"
                >
                  ←
                </button>

                <button
                  onClick={nextScene}
                  aria-label="Next campus scene"
                >
                  →
                </button>

              </div>

            </div>

          </div>

        </div>

        <div className="hero-bottom">
          <span>DESIGNED FOR THE CAMPUS GENERATION</span>
          <span>SCROLL TO EXPLORE ↓</span>
          <span>INDIA · CAMPUSOS</span>
        </div>

      </section>

      {/* ABOUT SECTION */}

      <section className="intro-section" id="about">

        <div className="section-label">
          <span>01</span> / A NEW CAMPUS EXPERIENCE
        </div>

        <div className="intro-content">

          <h2>
            Your entire campus,
            <br />
            <span>in one place.</span>
          </h2>

          <div className="intro-description">

            <p>
              College life moves fast. CampusOS brings your academic
              journey, campus updates, events and student community
              together in one connected experience.
            </p>

            <button
              className="dark-text-button"
              onClick={() => scrollToSection("experience")}
            >
              Explore the experience <span>↗</span>
            </button>

          </div>

        </div>

        <div className="intro-image-wrap">

          <img
            src="/images/saraswati-campus.webp"
            alt="Saraswati College of Engineering campus"
          />

          <div className="intro-image-caption">
            <span>SARASWATI COLLEGE.</span>
            <span>ENDLESS POSSIBILITIES.</span>
          </div>

        </div>

      </section>

      {/* EXPERIENCE SECTION */}

      <section className="experience-section" id="experience">

        <div className="section-label">
          <span>02</span> / THE CAMPUSOS EXPERIENCE
        </div>

        <div className="experience-heading">

          <h2>
            Everything you need.
            <br />
            <span>Nothing you don't.</span>
          </h2>

          <p>
            Less searching. More discovering.
            <br />
            A smarter way to experience college.
          </p>

        </div>

        <div className="feature-grid">

          <article className="feature-card feature-large">

            <img
              src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1200&q=85"
              alt="Academic resources"
            />

            <div className="feature-card-overlay" />

            <div className="feature-card-content">
              <span>01 / LEARN</span>
              <h3>Academic<br />Resources</h3>
              <p>Keep your learning journey organised.</p>
              <button onClick={handleLogin}>
                Explore <span>↗</span>
              </button>
            </div>

          </article>

          <article className="feature-card">

            <img
              src="https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1000&q=85"
              alt="Campus events"
            />

            <div className="feature-card-overlay" />

            <div className="feature-card-content">
              <span>02 / EXPERIENCE</span>
              <h3>Events &<br />Activities</h3>
              <p>Never miss what's happening.</p>
              <button onClick={handleLogin}>
                Explore <span>↗</span>
              </button>
            </div>

          </article>

          <article className="feature-card">

            <img
              src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1000&q=85"
              alt="Student community"
            />

            <div className="feature-card-overlay" />

            <div className="feature-card-content">
              <span>03 / CONNECT</span>
              <h3>Student<br />Community</h3>
              <p>Find your people and your place.</p>
              <button onClick={handleLogin}>
                Explore <span>↗</span>
              </button>
            </div>

          </article>

        </div>

      </section>

      {/* FINAL CALL TO ACTION */}

      <section className="final-cta">

        <div className="cta-image" />
        <div className="cta-overlay" />

        <div className="cta-content">

          <span>03 / YOUR CAMPUS STARTS HERE</span>

          <h2>
            Make college
            <br />
            <em>more connected.</em>
          </h2>

          <p>
            One platform. Your campus. A whole lot of possibilities.
          </p>

          <button
            className="primary-button"
            onClick={handleLogin}
          >
            Get Started with CampusOS <span>↗</span>
          </button>

        </div>

      </section>

      {/* FOOTER */}

      <footer className="landing-footer">

        <button
          className="brand footer-brand"
          onClick={() => scrollToSection("home")}
        >
          <span className="brand-symbol">C</span>
          <span>
            CAMPUS<span className="brand-light">OS</span>
          </span>
        </button>

        <span>YOUR CAMPUS, CONNECTED.</span>

        <button
          className="back-top"
          onClick={() => scrollToSection("home")}
        >
          BACK TO TOP ↑
        </button>

        <span className="copyright">© 2026 CAMPUSOS</span>

      </footer>

    </main>
  );
}
