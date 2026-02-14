import React, { useMemo } from 'react';
import './Flower.css';

const Flower = ({ x, height, scale = 1, delay = 0, color }) => {
  
  const petalColor = useMemo(() => {
    const colors = [
      'linear-gradient(to top, #701a75 0%, #a21caf 50%, #d8b4fe 100%)',
      'linear-gradient(to top, #9f1239 0%, #e11d48 50%, #fda4af 100%)',
      'linear-gradient(to top, #1e3a8a 0%, #3b82f6 50%, #93c5fd 100%)',
      'linear-gradient(to top, #b45309 0%, #f59e0b 50%, #fde68a 100%)',
    ];
    return color || colors[Math.floor(Math.random() * colors.length)];
  }, [color]);

  return (
    <div 
      className="flower-wrapper"
      style={{
        left: x,
        height: height,
        animationDelay: delay + 's'
      }}
    >
      <div className="flower-sway-container" style={{ animationDuration: `${Math.random() * 2 + 5}s` }}>
        <div className="flower-stem" style={{ height: '100%', width: '0.5vmin', opacity: 0.8 }}>
          <div className="flower-leaf" style={{ 
            bottom: '30%', 
            width: '2vmin', 
            height: '3vmin',
            animationDelay: delay + 1 + 's', 
            '--rot': '-20deg' 
          }}></div>
        </div>
        
        <div className="flower-head-container" style={{ animationDelay: delay + 1.5 + 's' }}>
          <div style={{ transform: `scale(${scale})` }}>
            {[0, 72, 144, 216, 288].map((deg, i) => (
              <div key={i} style={{
                position: 'absolute', 
                bottom: 0, 
                left: '50%',
                width: '3vmin', 
                height: '5vmin',
                background: petalColor,
                borderRadius: '60% 60% 0 60%',
                transformOrigin: 'bottom center',
                transform: `translateX(-50%) rotate(${deg}deg)`,
                boxShadow: 
                  '0 0 8px rgba(255, 255, 255, 0.2), ' +
                  'inset 0 1px 8px rgba(255, 255, 255, 0.3)',
                border: '0.5px solid rgba(255, 255, 255, 0.4)',
                filter: 'brightness(1.05)'
              }} />
            ))}
            
            <div style={{
              position: 'absolute', 
              bottom: '1vmin', 
              left: '50%', 
              transform: 'translateX(-50%)',
              width: '1.2vmin', 
              height: '1.2vmin', 
              background: 'radial-gradient(circle, #fff 0%, #fef3c7 60%, #fbbf24 100%)', 
              borderRadius: '50%',
              boxShadow: '0 0 8px #fff, 0 0 12px #fcd34d'
            }}></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Flower;