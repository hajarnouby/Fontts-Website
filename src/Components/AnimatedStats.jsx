import React from 'react';
import './AnimatedStats.css';

export default function AnimatedStats() {
  const stats = [
    { icon: '●', text: '847 designers currently active' },
    { icon: '●', text: 'EGP 12,400 earned today' },
    { icon: '●', text: '4.9 average client satisfaction' },
    { icon: '●', text: 'First job found in under 5 days' },
    { icon: '●', text: '23 briefs posted in the last hour' },
  ];

  return (
    <div className="animated-stats-container">
      <div className="animated-stats-wrapper">
        <div className="animated-stats-track">
          {/* First set */}
          {stats.map((stat, index) => (
            <div key={`first-${index}`} className="stat-item">
              <span className="stat-icon">{stat.icon}</span>
              <span className="stat-text s4">{stat.text}</span>
            </div>
          ))}
          
          {/* Repeated set for seamless loop */}
          {stats.map((stat, index) => (
            <div key={`second-${index}`} className="stat-item">
              <span className="stat-icon">{stat.icon}</span>
              <span className="stat-text s4">{stat.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}