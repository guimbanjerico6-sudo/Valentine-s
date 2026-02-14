import React, { useMemo } from 'react';
import './Fireflies.css';

const Fireflies = () => {
  const fireflies = useMemo(() => Array.from({ length: 40 }), []);

  return (
    <div className="firefly-container">
      {fireflies.map((_, i) => (
        <div
          key={i}
          className="firefly"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 80 + 20}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${Math.random() * 10 + 10}s`
          }}
        />
      ))}
    </div>
  );
};

export default Fireflies;