import React, { useMemo } from 'react';
import Fireflies from './components/Fireflies/Fireflies';
import Grass from './components/Grass/Grass';
import HeroFlower from './components/Flowers/HeroFlower';
import Flower from './components/Flowers/Flower';
import ValentinesText from './components/ValentinesText/ValentinesText';
import LoveLetter from './components/LoveLetter/LoveLetter'; // ← ADD THIS
import './App.css';

const Particles = () => {
  const particles = useMemo(() => Array.from({ length: 30 }), []);
  
  return (
    <div className="layer layer--particles">
      {particles.map((_, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: Math.random() * 100 + '%',
            top: Math.random() * 100 + '%',
            width: Math.random() * 5 + 2 + 'px',
            height: Math.random() * 5 + 2 + 'px',
            background: Math.random() > 0.5 ? '#f472b6' : '#fff',
            borderRadius: '50%',
            opacity: Math.random() * 0.5 + 0.2,
            filter: 'blur(1px)',
            animation: `float-particle ${Math.random() * 10 + 10}s linear infinite`
          }}
        />
      ))}
    </div>
  );
};

function App() {
  const bgFlowers = useMemo(() => Array.from({ length: 40 }).map((_, i) => ({
    id: i,
    x: Math.random() * 100 + '%',
    height: Math.random() * 25 + 20 + 'vh',
    scale: Math.random() * 0.5 + 0.3,
    delay: Math.random() * 2
  })), []);

  const midFlowers = useMemo(() => Array.from({ length: 15 }).map((_, i) => ({
    id: i + 100,
    x: Math.random() * 100 + '%',
    height: Math.random() * 30 + 35 + 'vh',
    scale: Math.random() * 0.6 + 0.6,
    delay: Math.random() * 2 + 1
  })), []);

  return (
    <main>
      <div className="vignette"></div>
      <Fireflies />
      <Particles />
      
      <div className="layer layer--back">
        {bgFlowers.map(f => <Flower key={f.id} {...f} />)}
      </div>
      
      <div className="layer layer--mid">
        {midFlowers.map(f => <Flower key={f.id} {...f} />)}
      </div>
      
      <div className="layer layer--front">
        <HeroFlower x="15%" height="50vh" scale={0.9} delay={1.5} />
        <HeroFlower x="85%" height="52vh" scale={0.9} delay={1.8} />
        <HeroFlower x="50%" height="70vh" scale={1.4} delay={2.5} />
        <HeroFlower x="35%" height="30vh" scale={0.6} delay={3} />
        <HeroFlower x="65%" height="35vh" scale={0.65} delay={3.2} />
      </div>
      
      <ValentinesText />
      
      <LoveLetter /> {/* ← ADD THIS */}
      
      <Grass />
    </main>
  );
}

export default App;