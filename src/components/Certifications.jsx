import { Award } from 'lucide-react'
import { certifications } from '../data/portfolio.js'

export default function Certifications() {
  return (
    <section id="certifications" className="section alt">
      <div className="wrap">
        <h2>Certifications</h2>
        <div className="grid3">
          {certifications.map((c) => (
            <div className="card" key={c.title}>
              <div className="shot small">
                {c.image ? <img src={c.image} alt={`${c.title} certificate`} loading="lazy" /> : <Award size={26} />}
              </div>
              <h3>{c.title}</h3>
              <p>{c.issuer}</p>
              {c.date && <p className="muted">{c.date}</p>}
              {c.link && <a href={c.link} target="_blank" rel="noreferrer">Verify credential</a>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
