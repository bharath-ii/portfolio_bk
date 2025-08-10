import React, { useEffect, useState } from 'react';
import './LoadingScreen.css';

const LoadingScreen = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="loading-screen">
      <div className="loading-content">
        <div className="logo-loader">
          <div className="loader-circle">
            <div className="loader-inner"></div>
          </div>
          <h1 className="loader-text">
            <span className="loader-name">BHARATH</span>
            <span className="loader-accent">KUMAR</span>
          </h1>
        </div>
        
        <div className="loading-bar-container">
          <div className="loading-bar">
            <div 
              className="loading-progress" 
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <span className="loading-percentage">{progress}%</span>
        </div>
        
        <p className="loading-message">Initializing Portfolio...</p>
      </div>
      
      <div className="loading-background">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="floating-particle" style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${3 + Math.random() * 4}s`
          }}></div>
        ))}
      </div>
    </div>
  );
};

export default LoadingScreen;
