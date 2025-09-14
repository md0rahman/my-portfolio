import React from 'react';

export default function ProjectCard({project}){
  return (
    <article className="card project-card" style={{display:'flex', flexDirection:'column', justifyContent:'space-between', minHeight:160}}>
      <div>
        <h3 style={{margin:0}}>{project.title}</h3>
        <p style={{color:'#6b7280', marginTop:8}}>{project.description}</p>

        <div style={{display:'flex', gap:8, flexWrap:'wrap', marginTop:10}}>
          {(project.tech||[]).map(t => (
            <span key={t} style={{fontSize:12, padding:'4px 8px', background:'#f3f4f6', borderRadius:999}}>{t}</span>
          ))}
        </div>
      </div>

      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginTop:14}}>
        <div style={{fontSize:13, color:'#6b7280'}}>{project.year}</div>
        <div style={{display:'flex', gap:8}}>
          {project.repo && <a href={project.repo} className="btn" target="_blank" rel="noopener" style={{background:'#111827'}}>Code</a>}
          {project.link ? <a href={project.link} className="btn" target="_blank" rel="noopener">Live</a> : <span style={{color:'#9ca3af'}}>No live</span>}
        </div>
      </div>
    </article>
  );
}
