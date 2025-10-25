export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Upskill Foundarly</h1>
          <p className="hero-subtitle">Transform Your Future, One Skill at a Time</p>
          <p className="hero-tagline">
            Master Technical Excellence • Build Interpersonal Power • Unlock Entrepreneurial Success
          </p>
          <a href="#contact" className="cta-button">Start Your Journey</a>
        </div>
      </section>

      {/* Three Pillars */}
      <section className="pillars">
        <h2 className="section-title">Three Pillars of Success</h2>
        <div className="pillars-grid">
          <div className="pillar-card">
            <div className="pillar-icon">💻</div>
            <h3>Technical Skills</h3>
            <p>
              Master cutting-edge technologies with hands-on projects. From coding to cloud computing,
              we build the technical foundation you need to excel in today's digital world.
            </p>
          </div>

          <div className="pillar-card">
            <div className="pillar-icon">🤝</div>
            <h3>Interpersonal Skills</h3>
            <p>
              Develop leadership, communication, and collaboration abilities that set you apart.
              Learn to influence, inspire, and build lasting professional relationships.
            </p>
          </div>

          <div className="pillar-card">
            <div className="pillar-icon">🚀</div>
            <h3>Entrepreneurship</h3>
            <p>
              Think like a founder. Build like an innovator. We teach you to identify opportunities,
              take calculated risks, and create value in any environment.
            </p>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="results">
        <h2 className="section-title">Results That Speak</h2>
        <div className="results-grid">
          <div className="stat-card">
            <span className="stat-number">95%</span>
            <span className="stat-label">Career Advancement Rate</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">3x</span>
            <span className="stat-label">Average Salary Increase</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">500+</span>
            <span className="stat-label">Success Stories</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">50+</span>
            <span className="stat-label">Industry Partnerships</span>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-choose">
        <h2 className="section-title">Why Upskill Foundarly?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <h4>🎯 Result-Oriented Approach</h4>
            <p>Every program is designed with measurable outcomes. We focus on skills that translate directly to career growth and real-world success.</p>
          </div>

          <div className="feature-card">
            <h4>👥 Industry Mentors</h4>
            <p>Learn from professionals who've been there. Our mentors bring real experience from top companies and successful startups.</p>
          </div>

          <div className="feature-card">
            <h4>🛠️ Hands-On Projects</h4>
            <p>Build your portfolio with real projects. Apply your learning immediately to create tangible results you can showcase.</p>
          </div>

          <div className="feature-card">
            <h4>🌐 Lifetime Community</h4>
            <p>Join a network of ambitious professionals. Collaborate, share opportunities, and grow together long after graduation.</p>
          </div>

          <div className="feature-card">
            <h4>📈 Personalized Learning</h4>
            <p>Your journey is unique. We adapt our curriculum to your goals, background, and learning pace for maximum impact.</p>
          </div>

          <div className="feature-card">
            <h4>💼 Career Support</h4>
            <p>From resume reviews to interview prep and job placement assistance, we're with you every step of your career journey.</p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="final-cta" id="contact">
        <div className="container">
          <h2>Ready to Transform Your Career?</h2>
          <p>Join thousands who've accelerated their success with Upskill Foundarly</p>
          <a href="mailto:hello@upskill-foundarly.com" className="cta-button">Get Started Today</a>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <p>&copy; 2025 Upskill Foundarly. Building Tomorrow's Leaders Today.</p>
          <p style={{ marginTop: '10px', fontSize: '0.9rem' }}>
            hello@upskill-foundarly.com
          </p>
        </div>
      </footer>
    </main>
  )
}
