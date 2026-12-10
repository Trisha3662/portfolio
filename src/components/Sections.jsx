import { about, interests, goal, skills, education } from '../data/portfolio.js'
import { GraduationCap, Code2, Globe, Database } from 'lucide-react'

const icons = { 'Programming languages': Code2, 'Web technologies': Globe, Database: Database }

export function About() {
  return (
    <section id="about" className="section">
      <div className="wrap two">
        <h2>About me</h2>
        <div>
          {about.map((p) => <p key={p}>{p}</p>)}
          <h3>Technical interests</h3>
          <ul className="tags">{interests.map((i) => <li key={i}>{i}</li>)}</ul>
          <h3>Career goal</h3>
          <p>{goal}</p>
        </div>
      </div>
    </section>
  )
}

export function Skills() {
  return (
    <section id="skills" className="section alt">
      <div className="wrap">
        <h2>Skills</h2>
        <div className="grid3">
          {skills.map((s) => {
            const Icon = icons[s.group] || Code2
            return (
              <div className="card" key={s.group}>
                <Icon size={24} className="accent" />
                <h3>{s.group}</h3>
                <ul className="tags">{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function Education() {
  return (
    <section id="education" className="section alt">
      <div className="wrap two">
        <h2>Education</h2>
        <div className="card edu">
          <GraduationCap size={28} className="accent" />
          <div>
            <h3>{education.degree}</h3>
            <p>{education.college}, {education.campus}</p>
            <p className="muted">{education.status}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
