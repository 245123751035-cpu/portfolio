import ParticleBackground from './ParticleBackground'
import { person } from '../data'

export default function Hero() {
  return (
    <section id="top" className="slide slide-hero">
      <ParticleBackground />
      <div className="hero-glow" aria-hidden="true" />
      <div className="slide-inner hero-inner">
        <div className="hero-copy">
          <p className="hero-eyebrow reveal" style={{ '--d': '0ms' }}>
            Student · Developer · Problem Solver
          </p>
          <h1 className="reveal" style={{ '--d': '120ms' }}>
            Hi, I&apos;m <span className="accent-grad">{person.name}</span>
          </h1>
          <p className="hero-lead reveal" style={{ '--d': '240ms' }}>
            {person.role} at {person.college}
          </p>
          <p className="hero-para reveal" style={{ '--d': '360ms' }}>
            Motivated and disciplined engineering student with strong problem-solving skills,
            leadership experience and creative abilities. Passionate about applying technical
            knowledge while continuously learning and contributing effectively to organizational
            growth.
          </p>
          <div className="hero-actions reveal" style={{ '--d': '480ms' }}>
            <a className="btn btn-cyber" href="#about">
              Explore My Work &#8595;
            </a>
            <a className="btn btn-glass" href="#contact">
              Get In Touch
            </a>
          </div>
          <ul className="hero-facts reveal" style={{ '--d': '600ms' }}>
            <li><span>Branch</span> CS &amp; IT</li>
            <li><span>Year</span> 4 / 4 · Sem 7</li>
            <li><span>CGPA</span> {person.cgpa}</li>
          </ul>
        </div>
        <div className="hero-card-wrap reveal" style={{ '--d': '300ms' }}>
          <div className="hero-card">
            <img className="hero-avatar" src={person.photo} alt={`${person.name} profile`} />
            <h3>{person.name}</h3>
            <p className="sub">B.Tech CSIT · MVSR</p>
            <div className="hero-card-actions">
              <a href={`mailto:${person.email}`} className="hero-icon" title="Email" aria-label="Email">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 6L2 7" /></svg>
              </a>
              <a href={person.linkedinUrl} target="_blank" rel="noreferrer" className="hero-icon" title="LinkedIn" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
