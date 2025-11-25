import './About.css'
import { FaCode, FaLaptopCode, FaRocket } from 'react-icons/fa';

const About = () => {
  return (
    <section id="about" className="about-section">
      
      <div className="about-container">
        
        {/* LEFT SIDE: The Story */}
        <div className="about-content">
          <h2 className="section-title">Who I Am</h2>
          
          <p className="about-text">
            I am a creative <span className="highlight">Developer</span> based in the Philippines.
            My journey started with a curiosity for how websites work, which quickly turned into a passion for writing clean, efficient code.
          </p>

          <p className="about-text">
            I don't just write code; I solve problems. Whether it's optimizing performance or designing intuitive user interfaces, I focus on delivering the <span className="highlight">best user experience</span>.
          </p>

          <div className="tech-badge">
            <span>React</span>
            <span>Next.js</span>
            <span>UI/UX</span>
          </div>
        </div>

        {/* RIGHT SIDE: The Stats Grid (Bento Style) */}
        <div className="about-stats-grid">
          
          <div className="stat-card">
            <div className="stat-icon"><FaCode /></div>
            <h3 className="stat-number">2+</h3>
            <p className="stat-label">Years Exp</p>
          </div>

          <div className="stat-card">
            <div className="stat-icon"><FaLaptopCode /></div>
            <h3 className="stat-number">3</h3>
            <p className="stat-label">Projects</p>
          </div>

          <div className="stat-card full-width">
            <div className="stat-icon"><FaRocket /></div>
            <h3 className="stat-number">24/7</h3>
            <p className="stat-label">Dedication to Building Cool Stuff</p>
          </div>

        </div>

      </div>
    </section>
  )
}

export default About