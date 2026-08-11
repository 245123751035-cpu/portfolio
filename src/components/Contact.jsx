import { person } from '../data'

export default function Contact() {
  return (
    <section id="contact" className="slide">
      <div className="slide-inner">
        <header className="slide-head reveal" style={{ '--d': '0ms' }}>
          <p className="eyebrow">Connect</p>
          <h2>Get In Touch</h2>
          <p className="lead">
            Have an opportunity, a project, or just want to say hi? My inbox is always open.
          </p>
        </header>
        <div className="contact-grid">
          {[
            {
              label: 'Email',
              value: person.email,
              href: `mailto:${person.email}`,
              icon: <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 6L2 7" /></>,
            },
            {
              label: 'LinkedIn',
              value: person.linkedin,
              href: person.linkedinUrl,
              external: true,
              icon: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></>,
            },
          ].map((c, i) => {
            const inner = (
              <>
                <span className="contact-icon">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{c.icon}</svg>
                </span>
                <h3>{c.label}</h3>
                <p>{c.value}</p>
              </>
            )
            return c.href ? (
              <a
                className="card contact-card reveal"
                key={c.label}
                href={c.href}
                style={{ '--d': `${150 + i * 90}ms` }}
                target={c.external ? '_blank' : undefined}
                rel={c.external ? 'noreferrer' : undefined}
              >
                {inner}
              </a>
            ) : (
              <div className="card contact-card reveal" key={c.label} style={{ '--d': `${150 + i * 90}ms` }}>
                {inner}
              </div>
            )
          })}
        </div>
        <footer className="slide-footer reveal" style={{ '--d': '500ms' }}>
          &copy; {new Date().getFullYear()} Hiremut Sai Kshitij &middot; Built with React &amp; Vite
        </footer>
      </div>
    </section>
  )
}
