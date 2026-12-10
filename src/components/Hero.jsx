import { Download, FolderGit2, Github, Linkedin } from 'lucide-react'
import { profile, internships } from '../data/portfolio.js'

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="wrap hero-grid">
        <div>
          <p className="muted">Hello, I'm</p>
          <h1>{profile.name}</h1>
          <h2 className="headline">{profile.headline}</h2>
          <p className="lead">{profile.intro}</p>
          <div className="btns">
            <a className="btn primary" href={profile.resume} download><Download size={18} /> Download Resume</a>
            <a className="btn" href="#projects"><FolderGit2 size={18} /> View Projects</a>
          </div>
          <div className="social">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={20} /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={20} /></a>
          </div>
        </div>
        <aside className="card status" aria-label="Availability">
          <h3>Open to internships</h3>
          <dl>
            <dt>Roles</dt><dd>{internships.roles.join(', ')}</dd>
            <dt>Locations</dt><dd>{internships.locations.join(', ')}</dd>
            <dt>Preference</dt><dd>Paid internships</dd>
          </dl>
        </aside>
      </div>
    </section>
  )
}
