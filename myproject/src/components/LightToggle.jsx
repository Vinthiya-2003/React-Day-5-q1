import React, { useState } from 'react';

export default function LightToggle({ initialOn = false }) {
  const [isOn, setIsOn] = useState(initialOn);

  return (
    <div className="light-toggle">
      <button
        className={`toggle-btn ${isOn ? 'on' : 'off'}`}
        onClick={() => setIsOn(prev => !prev)}
        aria-pressed={isOn}
        aria-label={isOn ? 'Turn light off' : 'Turn light on'}
      >
        {isOn ? 'Light ON' : 'Light OFF'}
      </button>
    </div>
  );
}
