import React, { useState, useEffect } from 'react';

export default function EnhancedLightToggle({ initialOn = false, persistKey = 'light-is-on' }) {
  // init from localStorage if available
  const [isOn, setIsOn] = useState(() => {
    try {
      const s = localStorage.getItem(persistKey);
      return s ? JSON.parse(s) : initialOn;
    } catch {
      return initialOn;
    }
  });

  // update body class + persist
  useEffect(() => {
    document.body.classList.toggle('theme-light', isOn);
    document.body.classList.toggle('theme-dark', !isOn);
    try { localStorage.setItem(persistKey, JSON.stringify(isOn)); } catch {}
  }, [isOn, persistKey]);

  return (
    <div className="light-toggle">
      <button
        className={`toggle-btn ${isOn ? 'on' : 'off'}`}
        onClick={() => setIsOn(x => !x)}
        aria-pressed={isOn}
        aria-label={isOn ? 'Switch light off' : 'Switch light on'}
        title={isOn ? 'Light is ON — click to turn OFF' : 'Light is OFF — click to turn ON'}
      >
        {isOn ? 'Light ON' : 'Light OFF'}
      </button>
    </div>
  );
}
