import React, { useEffect, useRef, useState } from 'react';
import './About.css';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const aboutRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (aboutRef.current) {
      observer.observe(aboutRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const stats = [
    { number: '15+', label: 'Projects Completed' },
    { number: '3+', label: 'Years Learning' },
    { number: '10+', label: 'Technologies' },
    { number: '100%', label: 'Obession' }
  ];

  return (
    <section id="about" className="about" ref={aboutRef}>
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">Get to know me better</p>
        </div>

        <div className="about-content">
          <div className="about-text">
            <div className={`about-description ${isVisible ? 'fade-in-up' : ''}`}>
              <h3 className="about-title">
                I'm Bharath Kumar S, a passionate 
                <span className="highlight"> Full Stack Developer</span>
              </h3>
              
              <p>
                Completed my Bachelor's in Computer Science and Engineering at 
                Builders Engineering College, Tiruppur. I specialize in building modern, 
                scalable web applications using the MERN stack and cloud technologies.
              </p>
              
              <p>
                My journey in technology started with a curiosity about how websites work, 
                and it has evolved into a passion for creating exceptional digital experiences. 
                I enjoy solving complex problems and turning ideas into reality through code.
              </p>
              
              <p>
                When I'm not coding, you'll find me exploring new technologies, contributing 
                to open-source projects, or learning about the latest trends in web development 
                and cloud computing.
              </p>

              <div className="about-highlights">
                <div className="highlight-item">
                  <i className="fas fa-graduation-cap"></i>
                  <div>
                    <h4>Education</h4>
                    <p>B.E. Computer Science (2025)</p>
                  </div>
                </div>
                
                <div className="highlight-item">
                  <i className="fas fa-map-marker-alt"></i>
                  <div>
                    <h4>Location</h4>
                    <p>Tiruppur, Tamil Nadu</p>
                  </div>
                </div>
                
                <div className="highlight-item">
                  <i className="fas fa-code"></i>
                  <div>
                    <h4>Specialty</h4>
                    <p>MERN Stack ,Cloud & Tools</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="about-visual">
            <div className="profile-card glass">
              <div className="profile-image">
                <div className="image-placeholder">
                  <i className="fas fa-user"></i>
                </div>
                <div className="profile-status">
                  <span className="status-dot"></span>
                  Available for work
                </div>
              </div>
              
              <div className="profile-info">
                <h3>Bharath Kumar S</h3>
                <p>Full Stack Developer</p>
                
                <div className="profile-links">
                  <a href="mailto:bharathkumar21cse@gmail.com" className="profile-link">
                    <i className="fas fa-envelope"></i>
                  </a>
                  <a href="https://www.linkedin.com/in/bharathkumar-s-1ab60829b" target="_blank" rel="noopener noreferrer" className="profile-link">
                    <i className="fab fa-linkedin"></i>
                  </a>
                  <a href="https://github.com/bharath-ii" target="_blank" rel="noopener noreferrer" className="profile-link">
                    <i className="fab fa-github"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="about-stats">
          {stats.map((stat, index) => (
            <div key={index} className={`stat-item ${isVisible ? 'fade-in-up' : ''}`} style={{animationDelay: `${index * 0.1}s`}}>
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
