import './Skills.css'

// 👇 REPLACE THESE WITH YOUR ACTUAL IMAGE PATHS
// If your image is named "figma.png", write: import figmaLogo from '../assets/figma.png'
import figmaLogo from '../assets/figmal.png'   
import flutterLogo from '../assets/flutter.png'
import godotLogo from '../assets/godot.png'
import netbeansLogo from '../assets/netbeans.png'
import pycharmLogo from '../assets/pycharm.png'
import vsLogo from '../assets/vslogo.png'

const skills = [
  {
    name: "Figma",
    img: figmaLogo, // Uses the variable you imported above
    desc: "A collaborative design tool for creating wireframes, prototypes, and UI designs.",
  },
  {
    name: "Flutter",
    img: flutterLogo,
    desc: "A framework by Google for building cross-platform apps with a single codebase.",
  },
  {
    name: "Godot",
    img: godotLogo,
    desc: "An open-source game engine for 2D and 3D game development.",
  },
  {
    name: "NetBeans",
    img: netbeansLogo,
    desc: "An IDE for Java development, offering built-in tools for debugging and testing.",
  },
  {
    name: "PyCharm",
    img: pycharmLogo,
    desc: "A powerful IDE for Python that supports AI, web, and data science projects.",
  },
  {
    name: "Visual Studio",
    img: vsLogo,
    desc: "A full-featured IDE for .NET, C++, and web development by Microsoft.",
  },
];

const Skills = () => {
  return (
    <section id="skills" className="skills-section">
      <h2 className="skills-title">My Toolbox</h2>
      <p className="skills-subtitle">The software and frameworks I use to bring ideas to life.</p>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div key={index} className="skill-card">
            {/* Image Container */}
            <div className="skill-img-box">
              <img src={skill.img} alt={skill.name} className="skill-img" />
            </div>
            
            {/* Text Content */}
            <div className="skill-content">
              <h3>{skill.name}</h3>
              <p>{skill.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills