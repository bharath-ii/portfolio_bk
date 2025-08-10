import React, { useState } from 'react';
import './Projects.css';

const Projects = () => {
  const [activeProject, setActiveProject] = useState(0);

  const projects = [
    {
      title: "Scoops Dreamz",
      description: "3D animated React SPA with secure authentication, geolocation-based order logic, and interactive UI features",
      tech: ["React.js", "Three.js", "Node.js", "MongoDB", "Geolocation API"],
      demo: "https://scoopsdreamz.netlify.app/",
      features: ["3D Animations", "Secure Authentication", "Geolocation Orders", "Interactive Reviews"],
      category: "Full Stack"
    },
    {
      title: "Smart Recipe Assistant",
      description: "AI-powered React app that suggests recipes based on available ingredients with rich visual content",
      tech: ["React.js", "AI/ML", "Node.js", "Express.js", "MongoDB"],
      demo: "https://smart-kitchen-teal.vercel.app/",
      features: ["AI Suggestions", "Ingredient Filtering", "Category Sorting", "Rich Visual Content"],
      category: "AI/ML"
    },
    {
      title: "Inventory Management Dashboard",
      description: "Terminal-style React dashboard with secure admin authentication and RESTful Express/SQLite backend",
      tech: ["React.js", "Express.js", "SQLite", "JWT", "RESTful API"],
      demo: "https://mysql-try-frontend.vercel.app/",
      features: ["Terminal UI", "Admin Authentication", "Real-time Updates", "CRUD Operations"],
      category: "Full Stack"
    },
    {
      title: "To-Do Web App with AI",
      description: "Feature-rich React To-Do app with AI task suggestions, Firebase OAuth, and Firestore integration",
      tech: ["React.js", "Firebase", "Firestore", "OAuth", "AI Integration"],
      demo: "https://todo-frontend-nu-weld.vercel.app/",
      features: ["AI Task Suggestions", "Firebase OAuth", "Real-time Storage", "Daily Reset"],
      category: "Full Stack"
    },
    {
      title: "Cloud Static Website",
      description: "Static web app deployed using AWS Amplify with serverless backend and secure access",
      tech: ["AWS Amplify", "Lambda", "DynamoDB", "IAM", "Serverless"],
      demo: "https://staging.dnkrjfo8htz4f.amplifyapp.com/",
      features: ["AWS Deployment", "Serverless Logic", "Secure Access", "Cloud Database"],
      category: "Cloud"
    },
    {
      title: "Cyberbullying Detection",
      description: "Real-time NLP-based cyberbullying detection system with LSTM+Softmax model and analytics dashboard",
      tech: ["Python", "LSTM", "NLP", "TensorFlow", "React.js", "Machine Learning"],
      demo: "# Final year Project (4 Members)",
      features: ["Real-time Detection", "LSTM Model", "Analytics Dashboard", "User-level Granularity"],
      category: "AI/ML"
    },
    {
  "title": "Motivational Quotes Hub",
  "description": "Offline React Native (Expo) mobile app delivering personalized motivational quotes with a clean, lightweight UI and seamless offline support. Packaged and published to Google Play with store-optimized listing and assets.",
  "tech": ["React Native", "Expo", "JavaScript", "AsyncStorage", "Redux (optional)", "Play Store Publishing"],
  "demo": "https://play.google.com/store/apps/details?id=com.motivationalquoteshubexceptionz.app",
  "features": [
    "Offline storage of quotes (works without internet)",
    "Personalized daily quote suggestions",
    "Favorites and share-to-social functionality",
    "Lightweight, responsive UI optimized for phones",
    "App store listing with optimized play store assets"
  ],
  "category": "Mobile"
},{
  "title": "AWS Exam Partner",
  "description": "Multi-platform exam-prep application for AWS certifications providing topic-wise practice, timed quizzes, and live scoring. Built for fast, responsive learning and packaged for Play Store distribution (early access).",
  "tech": ["React Native", "Expo", "Node.js (optional backend)", "Firestore (optional)", "Animations", "Play Store Publishing"],
  "demo":"https://play.google.com/store/apps/details?id=com.awsquizexceptionz.app",
  "features": [
    "Topic-wise practice quizzes with configurable time limits",
    "Live scoring and progress tracking",
    "Animated, responsive UI for engaging practice sessions",
    "Leaderboard / local performance history",
    "Play Store–ready branding and early-access publishing"
  ],
  "category": "Mobile"
}


  ];

  const categories = ["All", "Full Stack", "AI/ML", "Cloud","Mobile"];
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(project => project.category === activeCategory);

  return (
    <section id="projects" className="projects">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">My Projects</h2>
          <p className="section-subtitle">Some of my recent work</p>
        </div>

        <div className="projects-filter">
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

        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <div key={index} className="project-card glass">
              <div className="project-header">
                <h3 className="project-title">{project.title}</h3>
                <span className="project-category">{project.category}</span>
              </div>
              
              <p className="project-description">{project.description}</p>
              
              <div className="project-features">
                {project.features.map((feature, idx) => (
                  <span key={idx} className="feature-tag">{feature}</span>
                ))}
              </div>
              
              <div className="project-tech">
                {project.tech.map((tech, idx) => (
                  <span key={idx} className="tech-tag">{tech}</span>
                ))}
              </div>
              
              <div className="project-actions">
                <a 
                  href={project.demo} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <i className="fas fa-external-link-alt"></i>
                  Live Demo
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
