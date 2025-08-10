import React, { useEffect, useRef, useState } from 'react';
import './Experience.css';

const Experience = () => {
  const [isVisible, setIsVisible] = useState(false);
  const experienceRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (experienceRef.current) {
      observer.observe(experienceRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const experiences = [
    {
      title: "Freelance Developer",
      company: "Exceptionz",
      period: "2023 - Present",
      location: "Remote",
      type: "Freelance",
      description: "Developing custom web solutions for various clients, focusing on modern React applications with responsive design and optimal user experience.",
      achievements: [
        "Built 5+ custom websites using React.js and modern web technologies",
        "Delivered mobile-friendly applications with 100% client satisfaction",
        "Implemented fast loading times and user-friendly navigation",
        "Created e-commerce solutions with integrated payment systems"
      ],
      technologies: ["React.js", "Node.js", "MongoDB", "Express.js", "CSS3", "JavaScript"],
      projects: [
        {
          name: "Sri Mahalakshmi Garments Website",
          description: "Mobile-friendly React site with product showcase and company information",
          demo: "https://garments-f.vercel.app/"
        },
        {
          name: "Ganesh Malligai Grocery Website",
          description: "React website with categorized products and contact integration",
          demo: "https://frontend-one-eta-56.vercel.app/"
        }
      ]
    }
  ];

  const trainings = [
    {
      title: "MERN Stack Bootcamp",
      provider: "Skill Bridge, Bangalore",
      year: "2023",
      type: "Certification",
      skills: ["MongoDB", "Express.js", "React.js", "Node.js", "Full Stack Development"]
    },
    {
      title: "Flutter App Development",
      provider: "N-School Academy, Coimbatore",
      year: "2023",
      type: "Training",
      skills: ["Flutter", "Dart", "Mobile Development", "Cross-platform"]
    },
    {
      title: "Data Visualization Using R",
      provider: "Gateway Software Solutions, Coimbatore",
      year: "2022",
      type: "Training",
      skills: ["R Programming", "Data Analysis", "Visualization", "Statistics"]
    },
    {
      title: "MERN Stack Development",
      provider: "Builders Engineering College, Tiruppur",
      year: "2024",
      type: "Course",
      skills: ["Advanced React", "Backend Development", "Database Design", "API Development"]
    }
  ];

  return (
    <section id="experience" className="experience" ref={experienceRef}>
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Experience & Training</h2>
          <p className="section-subtitle">My professional journey and learning path</p>
        </div>

        <div className="experience-content">
          {/* Work Experience */}
          <div className="experience-section">
            <div className="section-title-small">
              <i className="fas fa-briefcase"></i>
              Work Experience
            </div>
            
            <div className="timeline">
              {experiences.map((exp, index) => (
                <div key={index} className={`timeline-item ${isVisible ? 'fade-in-up' : ''}`} style={{animationDelay: `${index * 0.2}s`}}>
                  <div className="timeline-marker">
                    <div className="timeline-dot"></div>
                  </div>
                  
                  <div className="timeline-content glass">
                    <div className="timeline-header">
                      <div>
                        <h3 className="job-title">{exp.title}</h3>
                        <h4 className="company-name">{exp.company}</h4>
                        <div className="job-meta">
                          <span className="job-period">
                            <i className="fas fa-calendar"></i>
                            {exp.period}
                          </span>
                          <span className="job-location">
                            <i className="fas fa-map-marker-alt"></i>
                            {exp.location}
                          </span>
                          <span className={`job-type ${exp.type.toLowerCase()}`}>
                            {exp.type}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <p className="job-description">{exp.description}</p>
                    
                    <div className="achievements">
                      <h5>Key Achievements:</h5>
                      <ul>
                        {exp.achievements.map((achievement, idx) => (
                          <li key={idx}>{achievement}</li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="job-technologies">
                      {exp.technologies.map((tech, idx) => (
                        <span key={idx} className="tech-tag">{tech}</span>
                      ))}
                    </div>
                    
                    {exp.projects && (
                      <div className="job-projects">
                        <h5>Notable Projects:</h5>
                        {exp.projects.map((project, idx) => (
                          <div key={idx} className="project-item">
                            <h6>{project.name}</h6>
                            <p>{project.description}</p>
                            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="project-link">
                              <i className="fas fa-external-link-alt"></i>
                              View Project
                            </a>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Training & Certifications */}
          <div className="training-section">
            <div className="section-title-small">
              <i className="fas fa-certificate"></i>
              Training & Certifications
            </div>
            
            <div className="training-grid">
              {trainings.map((training, index) => (
                <div key={index} className={`training-card glass ${isVisible ? 'fade-in-up' : ''}`} style={{animationDelay: `${index * 0.1}s`}}>
                  <div className="training-header">
                    <div className="training-icon">
                      <i className={training.type === 'Certification' ? 'fas fa-certificate' : 'fas fa-graduation-cap'}></i>
                    </div>
                    <div className="training-info">
                      <h4 className="training-title">{training.title}</h4>
                      <p className="training-provider">{training.provider}</p>
                      <span className="training-year">{training.year}</span>
                    </div>
                    <span className={`training-type ${training.type.toLowerCase()}`}>
                      {training.type}
                    </span>
                  </div>
                  
                  <div className="training-skills">
                    {training.skills.map((skill, idx) => (
                      <span key={idx} className="skill-tag">{skill}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
