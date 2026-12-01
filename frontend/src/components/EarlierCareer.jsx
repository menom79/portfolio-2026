import { useState } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'
import './EarlierCareer.css'

function TimelineItem({ title, company, period, bullet, delay }) {
  const { ref, visible } = useScrollReveal()
  return (
    <div
      ref={ref}
      className={`ec-item ${visible ? 'visible' : ''}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="ec-dot" />
      <div className="ec-header">
        <span className="ec-title">{title}</span>
        <span className="ec-period">{period}</span>
      </div>
      <p className="ec-company">{company}</p>
      <p className="ec-bullet">→ {bullet}</p>
    </div>
  )
}

export default function EarlierCareer() {
  const [open, setOpen] = useState(false)

  const roles = [
    {
      title: 'Asst. Merchandiser · Logistics',
      company: 'Alliance Leathergoods & Footwear Ltd. · Dhaka, Bangladesh',
      period: 'Mar - Oct 2018',
      bullet: 'Inspected materials, managed warehouse operations and coordinated with national and international suppliers across the footwear supply chain.',
    },
    {
      title: 'Intern Engineer',
      company: 'Bata Shoe Company (Bangladesh) Ltd.',
      period: 'Nov 2016 - Jan 2017',
      bullet: 'Worked on cross-functional group projects and contributed to process and portfolio improvements.',
    },
  ]

  return (
    <section id="earlier-career" className="section">
      <p className="section-label">// before tech</p>
      <h2 className="section-title">Earlier Career</h2>

      <button className="ec-toggle" onClick={() => setOpen(!open)}>
        {open ? 'Hide details' : 'Supply Chain & Merchandising (2016 – 2018)'}
        <span className={`ec-chevron ${open ? 'open' : ''}`}>▾</span>
      </button>

      {open && (
        <div className="ec-content">
          <div className="ec-timeline">
            {roles.map((r, i) => (
              <TimelineItem key={r.title} {...r} delay={i * 100} />
            ))}
          </div>

        <div className="ec-edu-card">
            <div>
              <p className="ec-edu-label">Earlier Degree</p>
              <p className="ec-edu-degree">B.Sc. in Leather Engineering</p>
              <p className="ec-edu-school">University of Dhaka </p>
            </div>
            <div className="ec-edu-right">
              <span className="ec-edu-icon">🎓</span>
              <div className="ec-cert-hover-wrap">
                <a
                  href="/portfolio-2026/leather_engineering_certificate.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="ec-cert-link"
                >
                  View Certificate ↗
                </a>
                <img
                  src="/portfolio-2026/leather_cert.jpg"
                  alt="Leather Engineering Certificate"
                  className="ec-cert-preview"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}