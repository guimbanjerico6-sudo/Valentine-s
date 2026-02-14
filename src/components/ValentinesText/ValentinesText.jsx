import React from 'react';
import './ValentinesText.css';

const ValentinesText = () => {
  return (
    <div className="valentines-text-container">
      <h1 className="valentines-title">
        <span className="word word-1">Happy</span>
        <span className="word word-2">Valentine's</span>
        <span className="word word-3">Day</span>
      </h1>
      <div className="heart-divider">
        <span className="heart">♥</span>
      </div>
    </div>
  );
};

export default ValentinesText;