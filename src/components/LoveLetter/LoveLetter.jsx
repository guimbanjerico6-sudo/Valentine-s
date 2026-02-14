import React, { useState } from 'react';
import './LoveLetter.css';

const LoveLetter = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className={`love-letter-wrapper ${isOpen ? 'is-open-layer' : ''}`}>
      <div 
        className={`envelope-realistic ${isOpen ? 'open' : ''}`}
        onClick={handleToggle}
        role="button"
        tabIndex={0}
        onKeyPress={(e) => e.key === 'Enter' && handleToggle()}
        aria-label="Open love letter"
      >
        {/* Envelope Base */}
        <div className="envelope-base">
          {/* Back of envelope */}
          <div className="envelope-back"></div>
          
          {/* Letter Paper */}
          <div className="letter-paper">
            <div className="letter-lines"></div>
            <div className="letter-paper-content">
              <div className="letter-header">💕</div>
              <p className="letter-message">happy valentines<br/>sayo Bading!</p>
              <div className="letter-decoration">✨</div>
            </div>
          </div>
          
          {/* Top Flap (opens) */}
          <div className="envelope-flap-top"></div>
          
          {/* Front Left Flap */}
          <div className="envelope-flap-left"></div>
          
          {/* Front Right Flap */}
          <div className="envelope-flap-right"></div>
          
          {/* Bottom Flap */}
          <div className="envelope-flap-bottom"></div>
          
          {/* Wax Seal */}
          <div className="wax-seal">
            <div className="wax-seal-heart">♥</div>
            <div className="wax-texture"></div>
          </div>
        </div>
        
        {/* Interaction Hint */}
        {!isOpen && (
          <div className="envelope-hint-realistic">
            <span>Click to open 💌</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default LoveLetter;