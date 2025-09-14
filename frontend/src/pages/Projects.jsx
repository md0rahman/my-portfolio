//frontend/src/pages/Projects.jsx
import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Projects(){
  const [selected, setSelected] = useState(null);
  const modalRef = useRef(null);
  const closeButtonRef = useRef(null);
  const blobRef = useRef({one:null,two:null});
  const prefersReduced = typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ✅ static projects (same as Home.jsx style)
  const projects = [
    {
      title: 'Wanderlust — Travel Planner',
      thumbTitle: 'Wanderlust App',
      tech: 'React · Node.js · MongoDB',
      thumbTech: 'Node',
      link: 'https://majorproject-wanderlust-ohgv.onrender.com/',
      desc: 'Full travel booking flow, dynamic itineraries, map integration and payments.',
      img: 'https://i.pinimg.com/1200x/de/13/f2/de13f2afe9f7b6ffac70acfefcc95d7e.jpg'
    },
    {
      title: 'Todo Manager — Clean UI',
      thumbTitle: 'Todoist Style',
      tech: 'React · Material UI · Hooks',
      thumbTech: 'React',
      link: 'https://play.google.com/store/apps/details?id=com.todoist&hl=en_IN',
      desc: 'Mobile-first todo app with polished interactions, filters and accessibility.',
      img: 'https://i.pinimg.com/1200x/71/58/89/715889af8741df0da01889679e522c6b.jpg'
    },
    {
      title: 'Weather Studio',
      thumbTitle: 'Weather Icons',
      tech: 'React · TailwindCSS · Weather API',
      thumbTech: 'React',
      link: '#',
      desc: 'Modern weather dashboard with animated icons and hourly/weekly forecasts.',
      img: 'https://static.vecteezy.com/system/resources/previews/032/877/242/non_2x/weather-app-thick-line-filled-dark-colors-icons-for-personal-and-commercial-use-free-vector.jpg'
    }
  ];

  // inject styles (same as Home background + blobs)
  useEffect(() => {
    if (document.getElementById('projects-styles')) return;
    const style = document.createElement('style');
    style.id = 'projects-styles';
    style.textContent = `
      :root{ --bg:#071026; --card-bg: linear-gradient(180deg, rgba(255,255,255,0.015), rgba(255,255,255,0.01)); --muted:#9aa4b2; --text:#e6eef8; --accent1:#ff7a59; --accent2:#ffd76a; }
      body{background:linear-gradient(180deg,#071026,#071026)}
      .projects-page{max-width:1220px;margin:0 auto;padding:48px 28px;color:var(--text);position:relative;z-index:1}
      .headline{font-size:40px;line-height:1.02;margin:0;font-weight:800;background:linear-gradient(92deg,var(--accent1),var(--accent2));-webkit-background-clip:text;color:transparent}
      .sub{margin-top:12px;color:var(--muted);font-size:16px;max-width:74%}
      .projects-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:20px}
      @media (max-width:980px){.projects-grid{grid-template-columns:repeat(auto-fit,minmax(220px,1fr))}}
      .project-card{position:relative;border-radius:14px;padding:14px;background:var(--card-bg);border:1px solid rgba(255,255,255,0.03);transition:transform .28s cubic-bezier(.2,.9,.2,1),box-shadow .28s;display:flex;flex-direction:column;align-items:stretch}
      .project-card:focus-within,.project-card:hover{transform:translateY(-8px);box-shadow:0 22px 60px rgba(2,6,23,0.5)}
      .project-thumb{height:128px;border-radius:10px;background:linear-gradient(135deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01));display:flex;align-items:center;justify-content:flex-start;margin-bottom:12px;overflow:hidden;padding:14px}
      .thumb-left { width:72px; height:72px; border-radius:12px; background:#fff; display:flex;align-items:center;justify-content:center; flex:0 0 72px; overflow:hidden }
      .thumb-left img{width:100%;height:100%;object-fit:cover;display:block}
      .thumb-right { flex:1; padding-left:18px; display:flex; flex-direction:column; justify-content:center; gap:8px; min-width:0 }
      .thumb-bar { height:16px; border-radius:999px; background:rgba(255, 255, 255, 0.71); color:#071026; display:flex; align-items:center; padding:0 10px; font-weight:600; overflow:hidden; text-overflow:ellipsis; white-space:nowrap }
      .thumb-bar.short { width:46% }
      .thumb-bar.long { width:86% }
      .project-caption{padding:6px 4px 0 4px;text-align:left}
      .project-title{font-weight:800;font-size:16px;color:var(--text)}
      .project-meta{color:var(--muted);font-size:13px;margin-top:6px}
      .project-actions{display:flex;gap:8px;margin-top:12px}
      .project-actions .btn{padding:8px 12px;font-size:13px}
      .btn.primary{background:linear-gradient(90deg,var(--accent1),var(--accent2));color:#08111a;font-weight:700;border-radius:12px}
      .btn.ghost{background:transparent;border:1px solid rgba(255,255,255,0.06);color:var(--text);border-radius:12px}
      .project-hover{position:absolute;inset:0;border-radius:14px;background:linear-gradient(180deg, rgba(255,122,89,0.04), rgba(255,215,106,0.02));opacity:0;pointer-events:none;transition:opacity .25s}
      .project-card:hover .project-hover{opacity:1}
      .modal-overlay{position:fixed;inset:0;background:rgba(2,6,23,0.7);display:flex;align-items:center;justify-content:center;z-index:100}
      .modal{background:#071026;border-radius:12px;padding:22px;max-width:720px;width:94%;box-shadow:0 36px 120px rgba(2,6,23,0.9);border:1px solid rgba(255,255,255,0.04)}
      .bg-blobs{position:fixed;inset:0;pointer-events:none;z-index:0}
      .blob{position:absolute;border-radius:50%;filter:blur(56px);opacity:0.65;will-change:transform}
      .blob.one{width:520px;height:520px;background:linear-gradient(90deg,var(--accent1),#ffb199);left:-140px;top:-80px}
      .blob.two{width:360px;height:360px;background:linear-gradient(90deg,#ffd76a,var(--accent1));right:-80px;bottom:-120px}
    `;
    document.head.appendChild(style);

    // create blobs
    const wrapper = document.createElement('div');
    wrapper.className = 'bg-blobs';
    wrapper.innerHTML = '<div class="blob one" aria-hidden></div><div class="blob two" aria-hidden></div>';
    document.body.appendChild(wrapper);
    blobRef.current.one = wrapper.querySelector('.blob.one');
    blobRef.current.two = wrapper.querySelector('.blob.two');

    return () => {
      document.head.removeChild(style);
      document.body.removeChild(wrapper);
    };
  }, []);

  // parallax blobs
  useEffect(() => {
    if (prefersReduced) return;
    function onMove(e){
      const w = window.innerWidth, h = window.innerHeight;
      const x = (e.clientX / w) - 0.5;
      const y = (e.clientY / h) - 0.5;
      if (blobRef.current.one) blobRef.current.one.style.transform = `translate(${x * 40}px, ${y * 30}px)`;
      if (blobRef.current.two) blobRef.current.two.style.transform = `translate(${x * -28}px, ${y * -18}px)`;
    }
    window.addEventListener('pointermove', onMove);
    return () => window.removeEventListener('pointermove', onMove);
  }, [prefersReduced]);

  // Thumb component
  function Thumb({p}){
    return (
      <div style={{ display: 'flex', width: '100%', alignItems: 'center' }}>
        <div className="thumb-left" aria-hidden>
          {p.img ? <img src={p.img} alt={`${p.title} logo`} /> : null}
        </div>
        <div className="thumb-right" aria-hidden>
          <div className="thumb-bar long">{p.thumbTitle || p.title}</div>
          <div className="thumb-bar short">{p.thumbTech || p.tech}</div>
        </div>
      </div>
    );
  }

  const baseDur = prefersReduced ? 0 : 0.42;
  const heading = { hidden:{opacity:0,y:10}, enter:{opacity:1,y:0} };
  const modalVariants = { hidden:{opacity:0,scale:0.98}, enter:{opacity:1,scale:1}, exit:{opacity:0,scale:0.98} };

  return (
    <div className="projects-page" aria-live="polite">
      {/* Background Blobs */}
      <div aria-hidden className="bg-blobs" />

      {/* Hero Title Section */}
      <section className="hero" aria-labelledby="hero-title">
        <div>
          <motion.h1 id="hero-title" className="headline"
            initial="hidden" animate="enter" variants={heading} transition={{duration:baseDur}}>
            All Projects
            <span style={{display:'block',fontSize:18,color:'var(--muted)',fontWeight:600,marginTop:8}}>
              A curated collection — same premium look as Home
            </span>
          </motion.h1>
          <motion.p className="sub"
            initial="hidden" animate="enter" variants={heading} transition={{delay:0.08,duration:baseDur}}>
            Below are projects (pulled from your API when available, otherwise local data).
            Click “Case Study” to open a modal with highlights.
          </motion.p>
        </div>
      </section>

      {/* Projects Grid */}
      <div className="projects-grid">
        {projects.map((p,i)=> (
          <motion.article key={p.title} className="project-card" tabIndex={0}
            initial={{opacity:0,y:18}} animate={{opacity:1,y:0,transition:{delay:0.06*i}}}
            onClick={()=>setSelected(p)}>
            <div className="project-thumb"><Thumb p={p} /></div>
            <div className="project-caption">
              <div className="project-title">{p.title}</div>
              <div className="project-meta">{p.tech}</div>
            </div>
            <div className="project-actions">
              <a href={p.link} target="_blank" rel="noopener noreferrer" className="btn primary">Live</a>
              <button className="btn ghost" onClick={(e)=>{ e.stopPropagation(); setSelected(p); }}>Case Study</button>
            </div>
            <div className="project-hover" />
          </motion.article>
        ))}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div className="modal-overlay" onClick={()=>setSelected(null)}
            initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
            <motion.div className="modal" ref={modalRef}
              onClick={(e)=>e.stopPropagation()}
              variants={modalVariants} initial="hidden" animate="enter" exit="exit">
              <h4>{selected.title}</h4>
              <p style={{color:'var(--muted)'}}>{selected.tech}</p>
              <p style={{marginTop:10}}>{selected.desc}</p>
              <div style={{marginTop:16, display:'flex', gap:10}}>
                <a href={selected.link} target="_blank" rel="noopener noreferrer" className="btn primary">Open Live</a>
                <button className="btn ghost" onClick={()=>setSelected(null)}>Close</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
