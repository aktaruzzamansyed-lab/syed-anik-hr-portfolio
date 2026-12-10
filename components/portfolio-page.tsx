'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Download, Mail, MapPin, Menu, Phone, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  about, aboutFacts, awards, certifications, education, experiences, expertise, heroStats,
  impact, navItems, personal, projects, tools
} from '@/lib/portfolio-data';

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`topbar ${scrolled ? 'scrolled' : ''}`}>
      <nav className="nav-shell" aria-label="Primary navigation">
        <a className="brand" href="#top" onClick={() => setOpen(false)} aria-label={`${personal.name}, back to top`}>
          <span className="brand-mark" aria-hidden="true">SA</span>
          <span className="brand-text">
            <strong>{personal.name}</strong>
            <small>{personal.title}</small>
          </span>
        </a>
        <button className="menu-btn" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={19} /> : <Menu size={19} />}
        </button>
        <div className={`nav-links ${open ? 'open' : ''}`}>
          {navItems.map((item) => (
            <a href={item.href} key={item.href} onClick={() => setOpen(false)}>{item.label}</a>
          ))}
        </div>
      </nav>
    </header>
  );
}

function SectionTitle({ eyebrow, title, note }: { eyebrow: string; title: string; note?: string }) {
  return (
    <div className="section-title">
      <span className="eyebrow-text">{eyebrow}</span>
      <h2>{title}</h2>
      {note && <p>{note}</p>}
    </div>
  );
}

function Hero() {
  const { scrollYProgress } = useScroll();
  const tilt = useTransform(scrollYProgress, [0, 0.15], [0, -6]);
  const lift = useTransform(scrollYProgress, [0, 0.15], [0, -30]);

  return (
    <section id="top" className="hero container" aria-labelledby="hero-title">
      <div className="hero-copy">
        <div className="pill">
          <span className="dot" aria-hidden="true" /> Open to HR opportunities · Dhaka
        </div>
        <h1 id="hero-title">{personal.name}</h1>
        <p className="hero-role">{personal.title}</p>
        <p className="hero-headline">{personal.headline}</p>
        <p className="hero-positioning">{personal.positioning}</p>
        <div className="actions">
          <a className="btn btn-primary" href={personal.cv} download>Download CV <Download size={18} /></a>
          <a className="btn btn-glass" href={personal.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={18} /></a>
        </div>
        <div className="hero-meta">
          <span><MapPin size={15} /> {personal.location}</span>
          <a href={`mailto:${personal.email}`}><Mail size={15} /> {personal.email}</a>
        </div>
      </div>

      <motion.div className="hero-visual" style={{ rotateY: tilt, y: lift }}>
        <div className="orb orb-a" aria-hidden="true" />
        <div className="orb orb-b" aria-hidden="true" />
        <div className="portrait-card glass">
          <img src="/syed-aktaruzzaman-anik.jpeg" alt="Portrait of Syed Aktaruzzaman Anik" width={600} height={600} />
          <div className="portrait-caption">
            <strong>{personal.name}</strong>
            <small>{personal.title} · {personal.company}</small>
          </div>
        </div>
        <div className="stat-chips">
          {heroStats.map((s) => (
            <div className="stat-chip glass" key={s.label}>
              <b>{s.value}</b>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function About() {
  return (
    <section className="section container" id="about">
      <SectionTitle eyebrow="About" title="People-first HR, backed by clean records and fair process." />
      <div className="about-grid">
        <article className="glass card about-copy">
          {about.map((p) => <p key={p}>{p}</p>)}
        </article>
        <dl className="glass card facts">
          {aboutFacts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section container" id="experience">
      <SectionTitle eyebrow="Experience" title="From HR execution to running HR operations." />
      <ol className="timeline">
        {experiences.map((item, i) => (
          <li key={`${item.role}-${item.period}`} className={`glass card timeline-item ${i === 0 ? 'current' : ''}`}>
            <div className="timeline-head">
              <div>
                <span className="tag-label">{item.type}</span>
                <h3>{item.role}</h3>
                <p className="company">{item.company} <span>· {item.place}</span></p>
              </div>
              <time>{item.period}</time>
            </div>
            <ul>
              {item.bullets.map((b) => <li key={b}>{b}</li>)}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Expertise() {
  return (
    <section className="section container" id="expertise">
      <SectionTitle eyebrow="Expertise" title="What I handle, day to day." />
      <div className="grid grid-4">
        {expertise.map((item) => {
          const Icon = item.icon;
          return (
            <article className="glass card expertise-card" key={item.title}>
              <span className="icon-tile"><Icon size={20} /></span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          );
        })}
      </div>
      <div className="glass tools-strip">
        <span className="eyebrow-text">Tools</span>
        <div className="chips">{tools.map((t) => <em key={t}>{t}</em>)}</div>
      </div>
    </section>
  );
}

function Impact() {
  return (
    <section className="section container" id="impact">
      <SectionTitle eyebrow="Impact" title="Numbers from the work." />
      <div className="grid grid-3">
        {impact.map((item) => (
          <article className="glass card impact-card" key={item.label}>
            <strong>{item.value}</strong>
            <h3>{item.label}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section container" id="projects">
      <SectionTitle eyebrow="Projects" title="HR systems, tenders and proposals." />
      <div className="grid grid-3">
        {projects.map((project) => {
          const Icon = project.icon;
          return (
            <article className="glass card project-card" key={project.title}>
              <div className="project-top">
                <span className="icon-tile solid"><Icon size={20} /></span>
                <span className="status">{project.status}</span>
              </div>
              <h3>{project.title}</h3>
              <p>{project.text}</p>
              <div className="chips small">{project.tags.map((tag) => <em key={tag}>{tag}</em>)}</div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Credentials() {
  return (
    <section className="section container" id="credentials">
      <SectionTitle eyebrow="Credentials" title="Education, training and recognition." />
      <div className="cred-grid">
        <article className="glass card">
          <h3 className="cred-head">Education</h3>
          {education.map((e) => (
            <div className="cred-row" key={e.title}>
              <strong>{e.title}</strong>
              <small>{e.meta}</small>
            </div>
          ))}
        </article>
        <article className="glass card">
          <h3 className="cred-head">Certifications & training</h3>
          {certifications.map((c) => {
            const Icon = c.icon;
            return (
              <div className="cred-row with-icon" key={c.title}>
                <Icon size={18} />
                <div><strong>{c.title}</strong><small>{c.meta}</small></div>
              </div>
            );
          })}
        </article>
        <article className="glass card">
          <h3 className="cred-head">Awards</h3>
          {awards.map((a) => {
            const Icon = a.icon;
            return (
              <div className="cred-row with-icon" key={a.title}>
                <Icon size={18} />
                <div><strong>{a.title}</strong><small>{a.meta}</small></div>
              </div>
            );
          })}
        </article>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section container" id="contact">
      <div className="glass contact-board">
        <div>
          <span className="eyebrow-text">Contact</span>
          <h2>Let&apos;s talk about HR roles in Dhaka.</h2>
          <p className="contact-line"><Mail size={16} /> <a href={`mailto:${personal.email}`}>{personal.email}</a></p>
          <p className="contact-line"><Phone size={16} /> <a href={`tel:${personal.phone.replace(/\s/g, '')}`}>{personal.phone}</a>
            <span className="sep">·</span><a href={`tel:${personal.phoneAlt.replace(/\s/g, '')}`}>{personal.phoneAlt}</a></p>
          <p className="contact-line"><MapPin size={16} /> {personal.location}</p>
        </div>
        <div className="contact-actions">
          <a className="btn btn-primary" href={personal.cv} download>Download CV <Download size={18} /></a>
          <a className="btn btn-glass" href={personal.linkedin} target="_blank" rel="noreferrer">View LinkedIn <ArrowUpRight size={18} /></a>
          <a className="btn btn-glass" href={`mailto:${personal.email}`}><Mail size={18} /> Send an email</a>
        </div>
      </div>
    </section>
  );
}

export default function PortfolioPage() {
  return (
    <>
      <div className="page-bg" aria-hidden="true" />
      <Header />
      <main>
        <Hero />
        <About />
        <Experience />
        <Expertise />
        <Impact />
        <Projects />
        <Credentials />
        <Contact />
      </main>
      <footer className="footer container">
        <span>© {new Date().getFullYear()} {personal.name}</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  );
}
