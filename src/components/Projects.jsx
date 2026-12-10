import { Github, ExternalLink, ImageIcon } from 'lucide-react'
import { projects } from '../data/portfolio.js'

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="wrap">
        <h2>Projects</h2>
        <div className="grid2">
          {projects.map((p) => (
            <article className="card project" key={p.title}>
              <div className="shot">
                {p.image ? <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" /> : <span><ImageIcon size={22} /> Screenshot coming soon</span>}
              </div>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <ul className="tags">{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
              <div className="plinks">
                {p.github && <a href={p.github} target="_blank" rel="noreferrer"><Github size={16} /> Code</a>}
                {p.live && <a href={p.live} target="_blank" rel="noreferrer"><ExternalLink size={16} /> Live demo</a>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
