import SiteHeader from './SiteHeader'

const interests = [
  'ROBOTICS',
  'SOFTWARE ENGINEERING',
  'QUANT',
  'COMPUTER VISION',
  'MACHINE LEARNING',
  'FINTECH',
  'ARTIFICIAL INTELLIGENCE',
  'ECONOMICS',
  'MEDICAL IMAGING',
  'SPACE TECH',
]

function App() {
  return (
    <main>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader />

      <div className="ticker" aria-label="Areas of interest">
        <div className="ticker-track" aria-hidden="true">
          {[0, 1, 2, 3].map((set) => (
            <span className="ticker-set" key={set}>
              {interests.map((interest) => (
                <span className="ticker-item" key={`${set}-${interest}`}>
                  <span className="ticker-dot" />
                  {interest}
                </span>
              ))}
            </span>
          ))}
        </div>
        <span className="sr-only">Robotics, software engineering, quant, computer vision, machine learning, fintech, artificial intelligence, economics, medical imaging, and space technology</span>
      </div>

      <div className="hero-wrap" id="top">
        <div className="hero-art" aria-hidden="true" />
        <section className="hero" id="main-content">
          <div className="hero-copy">
            <h1><span>Hi, I'm Anna!</span></h1>
            <p className="hero-intro">
              A computer scientist, economist and engineer
              drawn to the places where thoughtful technology can make a difference.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="/work.html">Explore my projects <span aria-hidden="true">↗</span></a>
            </div>
            <div className="education">
              <span className="education-copy">
                <span className="education-title">Education</span>
                <strong>University of Illinois Urbana-Champaign</strong>
                <span className="education-row">
                  <span className="education-degree">Master's in Computer Science</span>
                  <span className="education-date">Present</span>
                </span>
                <span className="education-row">
                  <span className="education-degree">B.S. Computer Science + Economics</span>
                  <span className="education-date">August 2024 – December 2026</span>
                </span>
              </span>
            </div>
          </div>
          <div className="portrait-frame">
            <div className="portrait-glow" />
            <img src="/assets/profile-photo.png" alt="Portrait of Anna Koziol" />
          </div>
        </section>
      </div>

      <section className="about-section section-shell" id="about">
        <div className="about-content">
          <h2>About</h2>
          <div className="about-copy">
            <p>I'm a Computer Scientist, Economist and Engineer drawn to where thoughtful technology can make a difference.</p>
            <p>I'm driven by curiosity about how technology can solve complex, real-world problems. I enjoy building software, exploring emerging technologies, and discovering connections across disciplines from intelligent robotic systems and medical imaging to quantitative finance and space exploration.</p>
            <p>I'm always looking for opportunities to learn, experiment, collaborate, and build something meaningful.</p>
          </div>
        </div>
      </section>

      <footer className="contact-section" id="contact">
        <div className="footer-art" aria-hidden="true" />
        <div className="footer-inner">
          <h2>Let's build<br /><span>something.</span></h2>
          <h3>Have an opportunity, interesting project, or just want to talk about technology?<br /><span>I'd love to hear from you.</span></h3>
          <div className="footer-bottom">
            <div className="social-links">
              <a href="https://www.linkedin.com/in/anna-h-koziol/" target="_blank" rel="noreferrer">LINKEDIN <span aria-hidden="true">↗</span></a>
              <a href="https://github.com/a-kozi" target="_blank" rel="noreferrer">GITHUB <span aria-hidden="true">↗</span></a>
            </div>
            <span className="copyright">Designed and developed by me. © {new Date().getFullYear()}</span>
          </div>
        </div>
      </footer>
    </main>
  )
}

export default App
