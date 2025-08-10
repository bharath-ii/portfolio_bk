import React, { useEffect, useState } from 'react';
import './Hero.css';

const Hero = () => {
  const [text, setText] = useState('');
  const roles = ['Full Stack Developer', 'Cloud Engineer', 'MERN Stack Expert', 'UI/UX Enthusiast'];
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const typeSpeed = isDeleting ? 50 : 100;
    const currentRole = roles[roleIndex];

    if (!isDeleting && charIndex < currentRole.length) {
      setTimeout(() => {
        setText(currentRole.substring(0, charIndex + 1));
        setCharIndex(charIndex + 1);
      }, typeSpeed);
    } else if (isDeleting && charIndex > 0) {
      setTimeout(() => {
        setText(currentRole.substring(0, charIndex - 1));
        setCharIndex(charIndex - 1);
      }, typeSpeed);
    } else if (!isDeleting && charIndex === currentRole.length) {
      setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setRoleIndex((roleIndex + 1) % roles.length);
    }
  }, [charIndex, isDeleting, roleIndex, roles]);

  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <div className="hero-content fade-in-up">
          <h1 className="hero-title">
            Hi, I'm <span className="name-highlight">Bharath Kumar S</span>
          </h1>
          <h2 className="hero-subtitle">
            I'm a <span className="typing-text">{text}</span>
            <span className="cursor">|</span>
          </h2>
          <p className="hero-description">
            Aspiring Cloud Engineer & Full Stack Developer skilled in AWS, Azure, GCP, and modern web/mobile development.
Built 10+ projects, including Play Store apps Motivational Quotes Hub and AWS Exam Partner.
Proficient in React.js, Node.js, MongoDB, and serverless architectures.
Actively seeking opportunities to apply technical expertise and deliver impactful solutions.
          </p>
          
          <div className="hero-buttons">
            <button className="btn btn-primary" onClick={() => document.getElementById('projects').scrollIntoView({behavior: 'smooth'})}>
              View My Work
            </button>
            <button className="btn btn-secondary" onClick={() => document.getElementById('contact').scrollIntoView({behavior: 'smooth'})}>
              Get In Touch
            </button>
          </div>

          <div className="social-links">
            <a href="https://www.linkedin.com/in/bharathkumar-s-1ab60829b" target="_blank" rel="noopener noreferrer" className="social-link">
              <i className="fab fa-linkedin"></i>
            </a>
            <a href="https://github.com/bharath-ii" target="_blank" rel="noopener noreferrer" className="social-link">
              <i className="fab fa-github"></i>
            </a>
            <a href="mailto:bharathkumar21cse@gmail.com" className="social-link">
              <i className="fas fa-envelope"></i>
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="floating-card glass">
            <div className="card-content">
              <div className="code-snippet">
                <div className="code-line">
                  <span className="code-keyword">const</span>
                  <span className="code-variable"> developer</span>
                  <span className="code-operator"> = </span>
                  <span className="code-string">"Bharath Kumar"</span>
                </div>
                <div className="code-line">
                  <span className="code-keyword">let</span>
                  <span className="code-variable"> skills</span>
                  <span className="code-operator"> = </span>
                  <span className="code-bracket">[</span>
                </div>
                <div className="code-line code-indent">
                  <span className="code-string">"React.js"</span>
                  <span className="code-operator">,</span>
                </div>
                <div className="code-line code-indent">
                  <span className="code-string">"Node.js"</span>
                  <span className="code-operator">,</span>
                </div>
                <div className="code-line code-indent">
                  <span className="code-string">"AWS"</span>
                  <span className="code-operator">,</span>
                </div>
                <div className="code-line code-indent">
                  <span className="code-string">"Azure"</span>
                  <span className="code-operator">,</span>
                </div>
                 <div className="code-line code-indent">
                  <span className="code-string">"GCP"</span>
                   <span className="code-operator">,</span>
                </div>
                 <div className="code-line code-indent">
                  <span className="code-string">"Google developer Console"</span>
                  <span className="code-operator">,</span>
                </div>
                 <div className="code-line code-indent">
                  <span className="code-string">"MONGO DB"</span>
                  <span className="code-operator">,</span>
                </div>
                 <div className="code-line code-indent">
                  <span className="code-string">"JavaScript"</span>
                  <span className="code-operator">,</span>
                </div>
                  <div className="code-line code-indent">
                  <span className="code-string">"Java(basics)"</span>
                  <span className="code-operator">,</span>
                </div>
                  <div className="code-line code-indent">
                  <span className="code-string">"MYSQL"</span>
                  <span className="code-operator">,</span>
                </div>
                  <div className="code-line code-indent">
                  <span className="code-string">"Python(Basics)"</span>
                  <span className="code-operator">,</span>
                </div>
                  <div className="code-line code-indent">
                  <span className="code-string">"HTML"</span>
                  <span className="code-operator">,</span>
                </div>
                  <div className="code-line code-indent">
                  <span className="code-string">"CSS"</span>
                  <span className="code-operator">,</span>
                </div>
                  <div className="code-line code-indent">
                  <span className="code-string">"Express.js"</span>
                  <span className="code-operator">,</span>
                </div>
                  <div className="code-line code-indent">
                  <span className="code-string">"Firebase"</span>
                  <span className="code-operator">,</span>
                </div>
                  <div className="code-line code-indent">
                  <span className="code-string">"AI Tools"</span>
                  <span className="code-operator">,</span>
                </div>
                  <div className="code-line code-indent">
                  <span className="code-string">"Postman"</span>
                  <span className="code-operator">.</span>
                </div>
                <div className="code-line">
                  <span className="code-bracket">]</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
