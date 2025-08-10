import React, { useEffect, useRef, useState } from 'react';
import './Education.css';

const Education = () => {
  const [isVisible, setIsVisible] = useState(false);
  const educationRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (educationRef.current) {
      observer.observe(educationRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const education = [
    {
      degree: "Bachelor of Engineering",
      field: "Computer Science and Engineering",
      institution: "Builders Engineering College, Tiruppur",
      period: "2021 - 2025",
      cgpa: "7.5/10",
      status: "Completed",
      type: "degree",
      subjects: [
        "Data Structures & Algorithms",
        "Database Management Systems",
        "Computer Networks",
        "Software Engineering",
        "Web Technologies",
        "Cloud Computing",
        "Machine Learning",
        "Operating Systems"
      ],
      achievements: [
        "Consistent academic performance with 7.5 CGPA",
        "Active participation in technical workshops",
        "Completed multiple real-world projects",
        "Paper presentation at technical symposiums"
      ]
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      field: "Science Stream",
      institution: "Government Model Higher Secondary School",
      period: "2020 - 2021",
      cgpa: "89.04%",
      status: "Completed",
      type: "secondary",
      subjects: [
        "Mathematics",
        "Physics",
        "Chemistry",
        "Computer Science",
        "English",
        "Tamil"
      ],
      achievements: [
        "Secured 89.04% in HSC examinations",
        "Strong foundation in Mathematics and Science",
        "Early exposure to Computer Science concepts",
        "Developed analytical and problem-solving skills"
      ]
    },
    {
      degree: "Secondary School Leaving Certificate (SSLC)",
      field: "General Education",
      institution: "Government Model Higher Secondary School",
      period: "2018 - 2019",
      cgpa: "89%",
      status: "Completed",
      type: "secondary",
      subjects: [
        "Mathematics",
        "Science",
        "Social Science",
        "English",
        "Tamil"
      ],
      achievements: [
        "Achieved 89% in SSLC examinations",
        "Consistent academic excellence",
        "Built strong fundamentals in core subjects",
        "Developed interest in technology and science"
      ]
    }
  ];

  const certifications = [
    {
      title: "Paper Presentation - Dhruva 2023",
      issuer: "Karpagam College of Engineering, Coimbatore",
      date: "2023",
      type: "presentation",
      description: "Presented technical paper at inter-collegiate symposium focusing on emerging technologies"
    }
  ];

  return (
    <section id="education" className="education" ref={educationRef}>
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Education</h2>
          <p className="section-subtitle">My academic journey and achievements</p>
        </div>

        <div className="education-content">
          {/* Academic Qualifications */}
          <div className="education-timeline">
            {education.map((edu, index) => (
              <div key={index} className={`education-item ${isVisible ? 'fade-in-up' : ''}`} style={{animationDelay: `${index * 0.2}s`}}>
                <div className="education-marker">
                  <div className={`education-dot ${edu.type}`}></div>
                </div>
                
                <div className="education-content-card glass">
                  <div className="education-header">
                    <div className="education-main">
                      <h3 className="education-degree">{edu.degree}</h3>
                      <h4 className="education-field">{edu.field}</h4>
                      <p className="education-institution">
                        <i className="fas fa-university"></i>
                        {edu.institution}
                      </p>
                      <div className="education-meta">
                        <span className="education-period">
                          <i className="fas fa-calendar"></i>
                          {edu.period}
                        </span>
                        <span className="education-grade">
                          <i className="fas fa-graduation-cap"></i>
                          {edu.cgpa}
                        </span>
                        <span className={`education-status ${edu.status.toLowerCase().replace(' ', '-')}`}>
                          {edu.status}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="education-details">
                    <div className="education-subjects">
                      <h5>Key Subjects:</h5>
                      <div className="subjects-grid">
                        {edu.subjects.map((subject, idx) => (
                          <span key={idx} className="subject-tag">{subject}</span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="education-achievements">
                      <h5>Key Achievements:</h5>
                      <ul>
                        {edu.achievements.map((achievement, idx) => (
                          <li key={idx}>{achievement}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Certifications & Presentations */}
          <div className="certifications-section">
            <div className="section-title-small">
              <i className="fas fa-award"></i>
              Certifications & Presentations
            </div>
            
            <div className="certifications-grid">
              {certifications.map((cert, index) => (
                <div key={index} className={`certification-card glass ${isVisible ? 'fade-in-up' : ''}`} style={{animationDelay: `${(education.length + index) * 0.1}s`}}>
                  <div className="certification-icon">
                    <i className={cert.type === 'presentation' ? 'fas fa-presentation' : 'fas fa-certificate'}></i>
                  </div>
                  <div className="certification-info">
                    <h4 className="certification-title">{cert.title}</h4>
                    <p className="certification-issuer">{cert.issuer}</p>
                    <span className="certification-date">{cert.date}</span>
                    <p className="certification-description">{cert.description}</p>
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

export default Education;
