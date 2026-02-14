import React, { useMemo } from 'react';
import './Grass.css';

const Grass = () => {
  // Generate many blades for density
  const blades = useMemo(() => Array.from({ length: 100 }), []);

  return (
    <div className="grass-container">
      {blades.map((_, i) => {
        const height = Math.random() * 15 + 10; // 10-25vh
        const left = Math.random() * 100;
        const delay = Math.random() * 2;
        const dur = Math.random() * 3 + 3;
        
        return (
          <div
            key={i}
            className="grass-blade"
            style={{
              left: `${left}%`,
              height: `${height}vh`,
              animationDelay: `${delay}s`,
              animationDuration: `${dur}s`,
              // Varies color slightly for realism
              background: `linear-gradient(to top, #022c22, ${i % 2 === 0 ? '#15803d' : '#166534'})`,
              zIndex: Math.floor(height) // Taller grass in front
            }}
          />
        );
      })}
    </div>
  );
};

export default Grass;