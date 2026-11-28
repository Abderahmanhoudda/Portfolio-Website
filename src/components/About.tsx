export default function About() {
  return (
    <section className="section section-anchor" id="about" aria-labelledby="about-title">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">01 / About</p>
          <h2 id="about-title">Building, testing, and learning in public.</h2>
        </div>
        <div className="about-grid">
          <div className="about-lead">
            <p>
              I am a full-stack developer who learns by finishing real projects. My work spans
              responsive React interfaces, Express and FastAPI services, SQLite-backed data,
              and practical machine-learning tools.
            </p>
            <p>
              I care about clear documentation, automated tests, and honest scope. Recently I have
              been expanding into Python data analysis and explainable NLP — building small,
              useful tools rather than claiming capabilities I have not configured.
            </p>
          </div>
          <ul className="about-points">
            <li>
              <span className="point-index">01</span>
              <div><strong>Full-stack development</strong><p>Interfaces, APIs, databases, and authentication in cohesive projects.</p></div>
            </li>
            <li>
              <span className="point-index">02</span>
              <div><strong>Python and machine learning</strong><p>pandas, NumPy, scikit-learn, and rule-based NLP applied to local tools.</p></div>
            </li>
            <li>
              <span className="point-index">03</span>
              <div><strong>Quality habits</strong><p>Tests, accessibility checks, production builds, and reproducible setup notes.</p></div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
