// src/pages/Home.jsx
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

export default function Home(){
  const featuredRef = useRef(null);
  const [isSticky, setIsSticky] = useState(false);
  const [selected, setSelected] = useState(null);
  const closeButtonRef = useRef(null);
  const modalRef = useRef(null);
  const blobRef = useRef({one:null,two:null});
  const prefersReduced = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ------------------------
  // Projects: title, thumbTitle, tech, thumbTech
  // ------------------------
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

  // ------------------------
  // Inject component CSS once
  // ------------------------
  useEffect(() => {
    if (document.getElementById('home-ultra-styles')) return;
    const style = document.createElement('style');
    style.id = 'home-ultra-styles';
    style.textContent = `
      :root{ --bg:#071026; --card-bg: linear-gradient(180deg, rgba(255,255,255,0.015), rgba(255,255,255,0.01)); --muted:#9aa4b2; --text:#e6eef8; --accent1:#ff7a59; --accent2:#ffd76a; }
      body{background:linear-gradient(180deg,#071026,#071026)}
      .home{max-width:2220px;margin:0 auto;padding:48px 28px;color:var(--text);position:relative}
      .hero{display:grid;grid-template-columns:1fr 380px;gap:36px;align-items:start}
      @media (max-width:980px){.hero{grid-template-columns:1fr}}
      .headline{font-size:40px;line-height:1.02;margin:0;font-weight:800;background:linear-gradient(92deg,var(--accent1),var(--accent2));-webkit-background-clip:text;color:transparent}
      .sub{margin-top:12px;color:var(--muted);font-size:16px;max-width:74%}
      .cta{display:flex;gap:12px;margin-top:20px}
      .btn{display:inline-flex;align-items:center;gap:10px;padding:10px 16px;border-radius:14px;border:0;cursor:pointer;font-weight:700;text-decoration:none}
      .btn.primary{background:linear-gradient(90deg,var(--accent1),var(--accent2));color:#08111a;box-shadow:0 12px 36px rgba(255,122,89,0.12)}
      .btn.ghost{background:transparent;border:1px solid rgba(255,255,255,0.06);color:var(--text)}
      .chips{display:flex;gap:10px;margin-top:18px;flex-wrap:wrap}
      .chip{padding:8px 12px;border-radius:999px;background:rgba(255,255,255,0.02);font-weight:700;color:var(--muted);font-size:13px}
      .hero-card{background:var(--card-bg);border-radius:16px;padding:18px;border:1px solid rgba(255,255,255,0.03);backdrop-filter:blur(6px);box-shadow:0 18px 48px rgba(2,6,23,0.6)}
      .avatar{width:76px;height:76px;border-radius:14px;background:linear-gradient(135deg,var(--accent1),var(--accent2));display:grid;place-items:center;font-weight:900;font-size:20px;color:#08111a}
      .profile-meta{margin-left:12px}
      .meta-name{font-size:18px;font-weight:900}
      .meta-role{font-size:13px;color:var(--muted)}
      .stats{display:flex;gap:10px;margin-top:12px}
      .stat{flex:1;background:rgba(255,255,255,0.02);padding:12px;border-radius:10px;text-align:center}
      .stat .num{font-weight:900;font-size:16px}
      .stat .lbl{font-size:13px;color:var(--muted)}
      .featured{margin-top:8px}
      .projects-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
      @media (max-width:980px){.projects-grid{grid-template-columns:repeat(auto-fit,minmax(220px,1fr))}}
      .project-card{position:relative;border-radius:14px;padding:14px;background:var(--card-bg);border:1px solid rgba(255,255,255,0.03);transition:transform .28s cubic-bezier(.2,.9,.2,1),box-shadow .28s;display:flex;flex-direction:column;align-items:stretch}
      .project-card:focus-within,.project-card:hover{transform:translateY(-8px);box-shadow:0 22px 60px rgba(2,6,23,0.5)}
      /* thumbnail */
      .project-thumb{height:128px;border-radius:10px;background:linear-gradient(135deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01));display:flex;align-items:center;justify-content:flex-start;margin-bottom:12px;overflow:hidden;padding:14px}
      .thumb-left { width:62px; height:72px; border-radius:12px; background:#fff; display:flex;align-items:center;justify-content:center; flex:0 0 72px; overflow:hidden }
      .thumb-left img{width:100%;height:100%;object-fit:cover;display:block}
      .thumb-right { flex:1; padding-left:12px; display:flex; flex-direction:column; justify-content:center; gap:8px; min-width:0 }
      .thumb-bar { height:16px; border-radius:999px; background:rgba(255, 255, 255, 0.71); color:#071026; display:flex; align-items:center; padding:0 10px; font-weight:600; overflow:hidden; text-overflow:ellipsis; white-space:nowrap }
      .thumb-bar.short { width:46% }
      .thumb-bar.long { width:86% }
      .project-caption{padding:6px 4px 0 4px;text-align:left}
      .project-title{font-weight:800;font-size:16px;color:var(--text)}
      .project-meta{color:var(--muted);font-size:10px;margin-top:6px}
      .project-actions{display:flex;gap:8px;margin-top:12px}
      .project-actions .btn{padding:8px 12px;font-size:13px}
      .project-hover{position:absolute;inset:0;border-radius:14px;background:linear-gradient(180deg, rgba(255,122,89,0.04), rgba(255,215,106,0.02));opacity:0;pointer-events:none;transition:opacity .25s}
      .project-card:hover .project-hover{opacity:1}
      .bg-blobs{position:fixed;inset:0;pointer-events:none;z-index:0}
      .blob{position:absolute;border-radius:50%;filter:blur(56px);opacity:0.65;will-change:transform}
      .blob.one{width:520px;height:520px;background:linear-gradient(90deg,var(--accent1),#ffb199);left:-140px;top:-80px}
      .blob.two{width:360px;height:360px;background:linear-gradient(90deg,#ffd76a,var(--accent1));right:-80px;bottom:-120px}
      .modal-overlay{position:fixed;inset:0;background:linear-gradient(rgba(2,6,23,0.6), rgba(2,6,23,0.7));display:flex;align-items:center;justify-content:center;z-index:100}
      .modal{background:#071026;border-radius:12px;padding:22px;max-width:920px;width:94%;box-shadow:0 36px 120px rgba(2,6,23,0.9);border:1px solid rgba(255,255,255,0.04)}
      .modal-header{display:flex;justify-content:space-between;align-items:center;gap:12px}
      .modal h4{margin:0;font-size:20px}
      .modal p{color:var(--muted);margin-top:8px}
      a:focus,button:focus{outline:3px solid rgba(255,215,106,0.14);outline-offset:4px}
      @media (prefers-reduced-motion: reduce){.blob,.project-card, .headline, .project-thumb, .project-hover {animation:none;transition:none}}
      .profile { display: flex; align-items: center; gap: 12px; flex-wrap: nowrap; }
      .profile-meta { display: flex; flex-direction: column; flex: 1 1 auto; min-width: 0; }
      .avatar { width: 72px; height: 72px; border-radius: 12px; flex: 0 0 auto; }
      .meta-name { font-size: 18px; font-weight: 900; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      @media (max-width:480px){ .avatar{width:56px;height:56px} .meta-name{font-size:16px} .meta-role{font-size:12px} .profile{gap:10px} }
    `;
    document.head.appendChild(style);

    // create blobs and attach refs for parallax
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

  // sticky observer
  useEffect(() => {
    const el = featuredRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsSticky(entry.boundingClientRect.top <= 36),
      { threshold: [1,0], rootMargin: '-36px 0px 0px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // keyboard nav
  useEffect(() => {
    function onKey(e){
      if (e.key === 'Escape') return setSelected(null);
      if (!selected) return;
      const idx = projects.findIndex(p => p.title === selected.title);
      if (e.key === 'ArrowRight') setSelected(projects[(idx + 1) % projects.length]);
      if (e.key === 'ArrowLeft') setSelected(projects[(idx - 1 + projects.length) % projects.length]);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  // focus on modal open
  useEffect(() => { if (selected && closeButtonRef.current) closeButtonRef.current.focus(); }, [selected]);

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

  // helpers
  function openProjectAt(index){ setSelected(projects[index]); }
  function next(){ if (!selected) return openProjectAt(0); const i = projects.findIndex(p => p.title === selected.title); openProjectAt((i+1) % projects.length); }
  function prev(){ if (!selected) return; const i = projects.findIndex(p => p.title === selected.title); openProjectAt((i-1+projects.length)%projects.length); }

  // Thumb: logo + thumbTitle + thumbTech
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
    <div className="home" aria-live="polite">
      <div aria-hidden className="bg-blobs" />

      {/* Hero Section */}
      <section className="hero" aria-labelledby="hero-title">
        <div>
          <motion.h1 id="hero-title" className="headline" initial="hidden" animate="enter" variants={heading} transition={{duration:baseDur}}>
            Design-led <span style={{display:'inline-block'}}>Full-Stack</span> apps
            <span style={{display:'block',fontSize:18,color:'var(--muted)',fontWeight:600,marginTop:8}}>Fast, elegant, and deploy-ready</span>
          </motion.h1>

          <motion.p className="sub" initial="hidden" animate="enter" variants={heading} transition={{delay:0.08,duration:baseDur}}>
            I take projects from design to production, ensuring maintainable architecture, test automation, and robust deployment pipelines. Explore selected case studies below.
          </motion.p>

          <motion.div className="cta" initial="hidden" animate="enter" transition={{delay:0.18}}>
            <Link to="/projects" className="btn primary">View Case Studies</Link>
            <Link to="/contact" className="btn ghost">Hire me</Link>
          </motion.div>

          <motion.div className="chips" initial="hidden" animate="enter" transition={{delay:0.26}} aria-hidden>
            {['React','Node.js','Vite','Tailwind','TypeScript'].map((c,i)=> (
              <motion.div key={c} className="chip" initial={{opacity:0,y:6}} animate={{opacity:1,y:0,transition:{delay:0.30 + i*0.05}}}>{c}</motion.div>
            ))}
          </motion.div>
        </div>

        <aside className={`hero-card ${isSticky ? 'is-sticky' : ''}`}>
          <div className="profile">
            <div className="avatar" aria-hidden>MR</div>
            <div className="profile-meta">
              <div
               className="meta-name"
               style={{
                fontWeight: 800,
                fontSize: 20,
                  background: `
                   linear-gradient(
                      90deg,
                      #fff4c2 0%,      /* soft light gold */
                      #ffdf80 20%,     /* bright gold */
                      #ffc837 45%,     /* golden yellow */
                      #ffaf00 70%,     /* rich amber */
                      #e68c00 100%     /* deep golden orange */
                    )`,
                WebkitBackgroundClip: 'text',
                color: 'transparent',
                display: 'inline-block'
              }}
            >
            Md Rahmatullah
            </div>
              <div className="meta-role">Full-Stack Engineer • Designer-aware</div>
            </div>
          </div>

          <div className="stats">
            <div className="stat"><div className="num">12+</div><div className="lbl">Projects</div></div>
            <div className="stat"><div className="num">3</div><div className="lbl">Clients</div></div>
            <div className="stat"><div className="num">2 yrs</div><div className="lbl">Experience</div></div>
          </div>

          <div style={{display:'flex',gap:10,marginTop:12}}>
            <a href="/resume.pdf" download className="btn primary" style={{flex:1}}>Download CV</a>
            <Link to="/contact" className="btn ghost" style={{flex:1}}>Message</Link>
          </div>

          <div style={{ marginTop:12, display:'flex', gap:6, justifyContent:'center' }}>
            <a href="https://github.com/md0rahman" className="btn ghost"
              style={{padding:'8px 24px', fontSize:13, minWidth:'auto'}}>
              GitHub
            </a>
            <a href="#" className="btn ghost"
              style={{padding:'8px 24px', fontSize:13, minWidth:'auto'}}>
              Dribbble
            </a>
            <a href="#" className="btn ghost"
              style={{padding:'8px 24px', fontSize:13, minWidth:'auto'}}>
              LinkedIn
            </a>
          </div>

        </aside>
      </section>

      {/* Projects Section */}
      <section ref={featuredRef} className="featured">
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center', marginBottom:10}}>
          <h3 style={{margin:0,fontWeight:800,fontSize:20}}>Selected Work</h3>
          
        </div>

        <div className="projects-grid">
          {projects.map((p,i)=> (
            <motion.article key={p.title} className="project-card" tabIndex={0}
              initial={{opacity:0,y:18}} animate={{opacity:1,y:0,transition:{delay:0.06*i}}}
              whileHover={!prefersReduced ? {scale:1.02} : {}}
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
      </section>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div className="modal-overlay" onClick={()=>setSelected(null)}
            initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
            <motion.div className="modal" ref={modalRef} onClick={(e)=>e.stopPropagation()} variants={modalVariants} initial="hidden" animate="enter" exit="exit">
              <div className="modal-header">
                <div>
                  <h4>{selected.title}</h4>
                  <p style={{marginTop:6,color:'var(--muted)'}}>{selected.tech}</p>
                </div>
                <div style={{display:'flex',gap:8}}>
                  <button className="btn ghost" onClick={prev}>◀ Prev</button>
                  <button className="btn ghost" onClick={next}>Next ▶</button>
                  <a href={selected.link} target="_blank" rel="noopener noreferrer" className="btn primary">Open Live</a>
                  <button ref={closeButtonRef} className="btn ghost" onClick={()=>setSelected(null)}>Close</button>
                </div>
              </div>

              <div style={{marginTop:14,color:'var(--muted)'}}>
                <p>{selected.desc}</p>
                <hr style={{border:'none',borderTop:'1px solid rgba(255,255,255,0.03)',margin:'12px 0'}} />
                <ul>
                  <li>Production-ready architecture</li>
                  <li>Clean, tested codebase</li>
                  <li>Responsive & accessible UI</li>
                </ul>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
