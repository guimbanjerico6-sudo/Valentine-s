import React from 'react';
import './Flower.css';

const HeroFlower = ({ x, height, scale = 1, delay = 0 }) => {
  return (
    <div 
      className="flower-wrapper"
      style={{
        left: x,
        height: height,
        transformOrigin: 'bottom center',
        animationDelay: delay + 's',
        zIndex: 100
      }}
    >
      <div 
        className="flower-sway-container" 
        style={{ 
          animationDuration: '7s', 
          animationDelay: Math.random() + 's' 
        }}
      >
        <div className="flower-stem" style={{ height: '100%', width: '0.9vmin' }}>
          <div className="flower-leaf" style={{ 
            bottom: '25%', 
            left: '0', 
            animationDelay: delay + 1.5 + 's',
            '--rot': '-40deg'
          }}></div>
          <div className="flower-leaf" style={{ 
            bottom: '45%', 
            left: '0', 
            transform: 'scaleX(-1)',
            animationDelay: delay + 1.8 + 's',
            '--rot': '40deg'
          }}></div>
        </div>
        
        <div className="flower-head-container flower-breathing" style={{ animationDelay: delay + 2 + 's' }}>
          <div style={{ transform: `scale(${scale})` }}>
            {/* Back petals */}
            <div className="hero-petal" style={{ 
              transform: 'translateX(-50%) rotate(-40deg)', 
              height: '10vmin',
              opacity: 0.9
            }}></div>
            <div className="hero-petal" style={{ 
              transform: 'translateX(-50%) rotate(40deg)', 
              height: '10vmin',
              opacity: 0.9
            }}></div>
            
            {/* Side petals */}
            <div className="hero-petal" style={{ 
              transform: 'translateX(-50%) rotate(-20deg)', 
              height: '10.5vmin',
              zIndex: 2
            }}></div>
            <div className="hero-petal" style={{ 
              transform: 'translateX(-50%) rotate(20deg)', 
              height: '10.5vmin',
              zIndex: 2
            }}></div>
            
            {/* Center front petal */}
            <div className="hero-petal" style={{ 
              transform: 'translateX(-50%) rotate(0deg)', 
              zIndex: 5, 
              height: '11vmin'
            }}></div>
            
            {/* Glowing center */}
            <div className="hero-glow-center"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroFlower;