// src/components/Navbar.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink } from 'react-router-dom';

export default function Navbar(){
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);

  // keep shadow on small scroll
  useEffect(() => {
    function onScroll(){
      setScrolled(window.scrollY > 8);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Make header fixed + prevent content from hiding under it:
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;

    function applyBodyPadding() {
      const h = el.getBoundingClientRect().height;
      // set body padding-top so page content starts after header
      document.body.style.paddingTop = `${h}px`;
    }

    // initial
    applyBodyPadding();

    // recalc on resize (header may wrap / change height)
    window.addEventListener('resize', applyBodyPadding, { passive: true });

    return () => {
      window.removeEventListener('resize', applyBodyPadding);
      // cleanup body padding when component unmounts
      document.body.style.paddingTop = '';
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className="header"
      style={{
        position: 'fixed',       // 🔹 fixed so it's always glued to top
        top: 0,
        left: 0,
        right: 0,
        zIndex: 120,
        padding: '6px 0',
        display: 'block',
        transition: 'backdrop-filter 280ms ease, background 280ms ease, box-shadow 280ms ease',
        background: 'linear-gradient(90deg, rgba(7, 16, 38, 0), rgba(7, 16, 38, 0))',
        backdropFilter: 'blur(14px) saturate(1.05)',
        WebkitBackdropFilter: 'blur(14px) saturate(1.05)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        boxShadow: scrolled ? '0 6px 28px rgba(2,6,23,0.28)' : 'none'
      }}
    >
      <div
        className="container"
        style={{
          maxWidth: 1180,
          margin: '0 auto',
          padding: '4px 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16
        }}
      >
        {/* Brand (micro logo + name) */}
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            aria-hidden
            style={{
              width: 38,
              height: 38,
              borderRadius: 10,
              display: 'grid',
              placeItems: 'center',
              background: 'linear-gradient(135deg, #ff7a59 0%, #ffd76a 100%)',
              boxShadow: '0 6px 18px rgba(255,122,89,0.18), inset 0 -4px 12px rgba(0,0,0,0.06)'
            }}
          >
            <span style={{ fontWeight: 900, color: '#08111a', fontSize: 13 }}>MR</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
            <span style={{
              fontWeight: 800,
              fontSize: 16,
              background: `
                linear-gradient(
                  90deg,
                  rgba(255, 223, 128, 0.95) 0%,
                  rgba(255, 200, 55, 0.92) 30%,
                  rgba(255, 175, 0, 0.90) 65%,
                  rgba(230, 140, 0, 0.88) 100%
                )`,
              WebkitBackgroundClip: 'text',
              color: 'transparent'
            }}>
              Md Rahmatullah
            </span>
            <span style={{ fontSize: 11, color: 'rgba(209,213,219,0.95)', marginTop: 1 }}>Full-Stack Engineer</span>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav
          className="desktop-only"
          aria-label="Primary"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            marginLeft: 'auto',
            marginRight: 6
          }}
        >
          {[
            { to: '/', label: 'Home' },
            { to: '/projects', label: 'Projects' },
            { to: '/contact', label: 'Contact' }
          ].map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              style={({ isActive }) => ({
                position: 'relative',
                padding: '4px 2px',
                fontWeight: 600,
                fontSize: 14,
                color: isActive ? '#fff' : 'rgba(255,255,255,0.88)',
                textDecoration: 'none',
                transition: 'color 160ms ease'
              })}
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  <span
                    aria-hidden
                    style={{
                      position: 'absolute',
                      left: 0,
                      right: 0,
                      bottom: -6,
                      height: 3,
                      margin: '0 auto',
                      width: isActive ? '60%' : '0%',
                      background: isActive ? 'linear-gradient(90deg,#ff7a59,#ffd76a)' : 'transparent',
                      borderRadius: 6,
                      transition: 'width 240ms cubic-bezier(.2,.9,.3,1)'
                    }}
                  />
                </>
              )}
            </NavLink>
          ))}

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              padding: '6px 12px',
              borderRadius: 10,
              border: '1px solid rgba(255,255,255,0.08)',
              background: 'rgba(255,255,255,0.06)',
              fontSize: 13,
              fontWeight: 700,
              textDecoration: 'none',
              color: '#fff',
              boxShadow: '0 4px 16px rgba(0,0,0,0.24)'
            }}
          >
            Resume
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          className="mobile-only"
          onClick={() => setOpen(o => !o)}
          aria-label="Toggle menu"
          style={{
            border: 'none',
            background: 'rgba(255,255,255,0.08)',
            padding: '6px 10px',
            borderRadius: 8,
            fontSize: 16,
            cursor: 'pointer',
            color: '#fff'
          }}
        >
          {open ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div
          style={{
            maxWidth: 1180,
            margin: '4px auto 0',
            padding: 12,
            borderRadius: 8,
            display: 'grid',
            gap: 8,
            background: 'linear-gradient(180deg, rgba(7,16,38,0.92), rgba(7,16,38,0.84))',
            border: '1px solid rgba(255,255,255,0.06)',
            boxShadow: '0 12px 28px rgba(0,0,0,0.5)'
          }}
        >
          <Link to="/" onClick={() => setOpen(false)} style={{ color: '#fff', textDecoration: 'none', padding: 6 }}>Home</Link>
          <Link to="/projects" onClick={() => setOpen(false)} style={{ color: '#fff', textDecoration: 'none', padding: 6 }}>Projects</Link>
          <Link to="/contact" onClick={() => setOpen(false)} style={{ color: '#fff', textDecoration: 'none', padding: 6 }}>Contact</Link>
          <a href="/resume.pdf" target="_blank" rel="noopener" style={{ color: '#fff', textDecoration: 'none', padding: 6 }}>Resume</a>
        </div>
      )}
    </header>
  );
}
