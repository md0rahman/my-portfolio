// src/components/Footer.jsx
import React from 'react';

export default function Footer(){
  return (
    <footer
      style={{
        marginTop: 10,
        padding: '40px 20px',
        background: 'linear-gradient(180deg, rgba(7,16,38,0.96) 0%, rgba(7,16,38,0.92) 100%)',
        color: '#e6eef8',
        textAlign: 'center',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Glowing top border */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '80%',
          height: 0,
          background: 'linear-gradient(90deg, #ff7a59, #ffd76a)',
          borderRadius: 2,
          boxShadow: '0 0 12px rgba(255,200,80,0.6)'
        }}
      />

      {/* Logo / name */}
      <div style={{ fontWeight: 800, fontSize: 18, marginBottom: 10,
        background: 'linear-gradient(90deg, #ffdf80, #ffc837, #ffaf00, #e68c00)',
        WebkitBackgroundClip: 'text',
        color: 'transparent'
      }}>
        Md Rahmatullah
      </div>

      {/* Links */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 16, marginBottom: 12 }}>
        <a
          href="mailto:you@example.com"
          style={{
            padding: '8px 14px',
            borderRadius: 10,
            fontSize: 14,
            fontWeight: 600,
            color: '#fff',
            textDecoration: 'none',
            background: 'linear-gradient(135deg, #ff7a59 0%, #ffd76a 100%)',
            boxShadow: '0 4px 16px rgba(0,0,0,0.3)',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-2px)')}
          onMouseLeave={e => (e.currentTarget.style.transform = 'translateY(0)')}
        >
          Email
        </a>

        <a
          href="https://github.com/md0rahman"
          target="_blank"
          rel="noopener"
          style={{
            padding: '8px 14px',
            borderRadius: 10,
            fontSize: 14,
            fontWeight: 600,
            color: '#fff',
            textDecoration: 'none',
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.12)',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.12)')}
          onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.06)')}
        >
          GitHub
        </a>
      </div>

      {/* Copyright */}
      <div style={{ fontSize: 13, color: '#9aa4b2' }}>
        © {new Date().getFullYear()} Md Rahmatullah — Built with ❤️
      </div>
    </footer>
  );
}
