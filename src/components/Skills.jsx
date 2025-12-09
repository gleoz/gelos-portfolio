import React, { useEffect, useState } from 'react';
import './Skills.css';
import { supabase } from "../supabaseClient";

const Skills = () => {
  const [skills, setSkills] = useState([]);

  useEffect(() => {
    fetchSkills();
  }, []);

  const fetchSkills = async () => {
    const { data, error } = await supabase
      .from('skills')
      .select('*')
      .order('id', { ascending: true });

    if (error) console.error('Error fetching skills:', error);
    else setSkills(data);
  };

  return (
    <section id="skills" className="skills-section">
      <h2 className="skills-title">My Toolbox</h2>
      <p className="skills-subtitle">The software and frameworks I use to bring ideas to life.</p>

      <div className="skills-grid">
        {skills.map((skill) => (
          <div key={skill.id} className="skill-card">
            {/* Image Container */}
            <div className="skill-img-box">
              <img src={skill.image_url} alt={skill.name} className="skill-img" />
            </div>
            
            {/* Text Content */}
            <div className="skill-content">
              <h3>{skill.name}</h3>
              <p>{skill.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;