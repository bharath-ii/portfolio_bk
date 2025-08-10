import React, { useEffect, useState, useRef } from 'react';
import './Skills.css';

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);
  const skillsRef = useRef();

  const skillsData = [
    { name: 'React.js', level: 90, category: 'Frontend' },
    { name: 'Node.js', level: 85, category: 'Backend' },
    { name: 'JavaScript', level: 88, category: 'Programming' },
    { name: 'MongoDB', level: 80, category: 'Database' },
    { name: 'AWS', level: 75, category: 'Cloud' },
    { name: 'Express.js', level: 85, category: 'Backend' },
    { name: 'HTML/CSS', level: 95, category: 'Frontend' },
    { name: 'Python', level: 70, category: 'Programming' },
    { name: 'MySQL', level: 78, category: 'Database' },
    { name: 'Azure', level: 72, category: 'Cloud' },
    { name: 'Git/GitHub', level: 88, category: 'Tools' },
    { name: 'Firebase', level: 82, category: 'Cloud' },
    { name: 'Java', level: 70, category: 'Programming' }
  ];

  const categories = ['All', 'Frontend', 'Backend', 'Programming', 'Database', 'Cloud', 'Tools'];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredSkills = activeCategory === 'All' 
    ? skillsData 
    : skillsData.filter(skill => skill.category === activeCategory);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (skillsRef.current) {
      observer.observe(skillsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="skills" ref={skillsRef}>
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Technical Skills</h2>
          <p className="section-subtitle">Technologies I work with</p>
        </div>

        <div className="skills-filter">
          {categories.map(category => (
            <button
              key={category}
              className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="skills-grid">
          {filteredSkills.map((skill, index) => (
            <div 
              key={skill.name} 
              className={`skill-card glass ${isVisible ? 'fade-in-up' : ''}`} 
              style={{animationDelay: `${index * 0.1}s`}}
            >
              <div className="skill-icon">
                <div className="skill-circle">
                  <svg className="progress-ring" width="80" height="80">
                    <circle
                      className="progress-ring-circle-bg"
                      stroke="rgba(255,255,255,0.1)"
                      strokeWidth="4"
                      fill="transparent"
                      r="36"
                      cx="40"
                      cy="40"
                    />
                    <circle
                      className="progress-ring-circle"
                      stroke="url(#gradient)"
                      strokeWidth="4"
                      fill="transparent"
                      r="36"
                      cx="40"
                      cy="40"
                      style={{
                        strokeDasharray: `${2 * Math.PI * 36}`,
                        strokeDashoffset: isVisible 
                          ? `${2 * Math.PI * 36 * (1 - skill.level / 100)}` 
                          : `${2 * Math.PI * 36}`,
                        transition: 'stroke-dashoffset 2s ease-in-out'
                      }}
                    />
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#00d4ff" />
                        <stop offset="100%" stopColor="#4ecdc4" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="skill-percentage">{skill.level}%</div>
                </div>
              </div>
              <h3 className="skill-name">{skill.name}</h3>
              <span className="skill-category">{skill.category}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
