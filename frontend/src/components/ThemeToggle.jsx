import React, { useEffect, useState } from 'react';

export default function ThemeToggle(){
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);

  return (
    <button
      onClick={() => setDark(d => !d)}
      aria-label="Toggle theme"
      style={{
        border: 'none',
        background: 'transparent',
        fontSize: 18,
        cursor: 'pointer',
        marginLeft: 8
      }}
      title={dark ? 'Switch to light' : 'Switch to dark'}
    >
      {dark ? '🌙' : '☀️'}
    </button>
  );
}
