//frontend/src/pages/Contact.jsx
import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null);
  const blobRef = useRef({ one: null, two: null });
  const API = import.meta.env.VITE_API_URL || 'http://127.0.0.1:5002';
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ------------------------
  // Inject Styles
  // ------------------------
  useEffect(() => {
    if (document.getElementById('contact-styles')) return;

    const style = document.createElement('style');
    style.id = 'contact-styles';
    style.textContent = `
      :root {
        --bg:#071026;
        --card-bg: linear-gradient(180deg, rgba(255,255,255,0.015), rgba(255,255,255,0.02));
        --muted:#9aa4b2;
        --text:#e6eef8;
        --accent1:#ff7a59;
        --accent2:#ffd76a;
      }

      body { background:linear-gradient(180deg,#071026,#071026) }

      .contact-page { max-width:720px; margin:0 auto; padding:48px 28px; color:var(--text); position:relative; z-index:1; }

      .contact-card {
        background:var(--card-bg);
        border-radius:16px;
        padding:28px;
        border:1px solid rgba(255,255,255,0.03);
        backdrop-filter:blur(6px);
        box-shadow:0 18px 48px rgba(2,6,23,0.6);
      }

      .contact-form { display:grid; gap:14px; }

      .contact-form label { font-size:14px; font-weight:600; color:var(--muted); }

      .contact-form input,
      .contact-form textarea {
        padding:14px 16px;
        border-radius:12px;
        border:1px solid rgba(255,255,255,0.06);
        background:rgba(255,255,255,0.02);
        color:var(--text);
        font-size:15px;
      }

      .contact-form input:focus,
      .contact-form textarea:focus {
        outline:none;
        border-color:var(--accent1);
        box-shadow:0 0 0 3px rgba(255,122,89,0.15);
      }

      .btn.primary {
        background:linear-gradient(90deg,var(--accent1),var(--accent2));
        color:#08111a;
        font-weight:700;
        border-radius:12px;
        padding:12px 18px;
        cursor:pointer;
        display:inline-flex;
        align-items:center;
        justify-content:center;
        gap:8px;
      }

      .btn.primary[disabled] {
        opacity:0.6;
        cursor:not-allowed;
      }

      .status {
        margin-top:10px;
        padding:10px 14px;
        border-radius:8px;
        font-size:14px;
        font-weight:500;
      }

      .status.success { background:rgba(0,200,100,0.1); color:#4ade80; }
      .status.error { background:rgba(200,0,80,0.1); color:#f87171; }

      /* background blobs */
      .bg-blobs { position:fixed; inset:0; pointer-events:none; z-index:0; }
      .blob { position:absolute; border-radius:50%; filter:blur(56px); opacity:0.65; will-change:transform; }
      .blob.one { width:520px; height:520px; background:linear-gradient(90deg,var(--accent1),#ffb199); left:-140px; top:-80px; }
      .blob.two { width:360px; height:360px; background:linear-gradient(90deg,#ffd76a,var(--accent1)); right:-80px; bottom:-120px; }
    `;
    document.head.appendChild(style);

    const wrapper = document.createElement('div');
    wrapper.className = 'bg-blobs';
    wrapper.innerHTML = '<div class="blob one"></div><div class="blob two"></div>';
    document.body.appendChild(wrapper);

    blobRef.current.one = wrapper.querySelector('.blob.one');
    blobRef.current.two = wrapper.querySelector('.blob.two');

    return () => {
      document.head.removeChild(style);
      document.body.removeChild(wrapper);
    };
  }, []);

  // ------------------------
  // Blob Motion
  // ------------------------
  useEffect(() => {
    if (prefersReduced) return;
    function onMove(e) {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const x = e.clientX / w - 0.5;
      const y = e.clientY / h - 0.5;
      if (blobRef.current.one)
        blobRef.current.one.style.transform = `translate(${x * 40}px, ${y * 30}px)`;
      if (blobRef.current.two)
        blobRef.current.two.style.transform = `translate(${x * -28}px, ${y * -18}px)`;
    }
    window.addEventListener('pointermove', onMove);
    return () => window.removeEventListener('pointermove', onMove);
  }, [prefersReduced]);

  // ------------------------
  // Handlers
  // ------------------------
  const onChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    if (form.name.trim().length < 2) return 'Name must be at least 2 characters.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return 'Enter a valid email address.';
    if (form.message.trim().length < 10) return 'Message should be at least 10 characters.';
    return null;
  };

  const onSubmit = async e => {
    e.preventDefault();
    const v = validate();
    if (v) {
      setStatus({ type: 'error', message: v });
      return;
    }
    setStatus({ type: 'loading', message: 'Sending...' });

    try {
      await axios.post(`${API}/api/contact`, form, { timeout: 8000 });
      setStatus({ type: 'success', message: '✅ Message sent successfully!' });
      setForm({ name: '', email: '', message: '' });

      setTimeout(() => setStatus(null), 4000); // auto clear success
    } catch (err) {
      console.error(err);
      setStatus({ type: 'error', message: '❌ Failed to send. Try again later.' });
    }
  };

  const heading = { hidden: { opacity: 0, y: 10 }, enter: { opacity: 1, y: 0 } };

  // ------------------------
  // JSX
  // ------------------------
  return (
    <div className="contact-page">
      <div aria-hidden className="bg-blobs" />

      <motion.h1
        className="headline"
        initial="hidden"
        animate="enter"
        variants={heading}
        transition={{ duration: 0.42 }}
        style={{
          fontWeight: 800,
          fontSize: 40,
          background: `linear-gradient(92deg,#FFD700 0%, #FFA500 45%, #FF8C00 100%)`,
          WebkitBackgroundClip: 'text',
          color: 'transparent',
          display: 'inline-block'
        }}
      >
        Contact Me
        <span
          style={{
            display: 'block',
            fontSize: 18,
            color: 'var(--muted)',
            fontWeight: 500,
            marginTop: 8
          }}
        >
          Let’s collaborate and build something premium 🚀
        </span>
      </motion.h1>

      <div className="contact-card">
        <form onSubmit={onSubmit} className="contact-form">
          <label htmlFor="name">Your Name</label>
          <input id="name" name="name" value={form.name} onChange={onChange} placeholder="John Doe" required />

          <label htmlFor="email">Email Address</label>
          <input id="email" name="email" type="email" value={form.email} onChange={onChange} placeholder="you@example.com" required />

          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" value={form.message} onChange={onChange} placeholder="Type your message..." rows="6" required />

          <button className="btn primary" type="submit" disabled={status?.type === 'loading'}>
            {status?.type === 'loading' ? (
              <>
                <span className="spinner" style={{ border: '2px solid #000', borderTop: '2px solid transparent', borderRadius: '50%', width: 16, height: 16, display: 'inline-block', animation: 'spin 1s linear infinite' }}></span>
                Sending…
              </>
            ) : (
              'Send'
            )}
          </button>

          {status && (
            <div className={`status ${status.type}`}>
              {status.message}
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
