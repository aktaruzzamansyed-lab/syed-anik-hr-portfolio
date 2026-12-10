'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, Mail, MapPin, Menu, Phone, Sparkles, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  aboutParagraphs, education, experiences, expertise, heroPanels, heroPillars, highlights,
  impact, navItems, personal, projects, skillGroups, visionPoints
} from '@/lib/portfolio-data';

const reveal = { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } };
const inView = { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '-60px' } } as const;
const ease = [0.16, 1, 0.3, 1] as const;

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
          <span className="brand-mark" aria-hidden="true"><i>SA</i></span>
          <span className="brand-text">
            <strong>{personal.name}</strong>
            <small>{personal.shortTitle}</small>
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
    <motion.div className="section-title" variants={reveal} {...inView} transition={{ duration: 0.7, ease }}>
      <span>{eyebrow}</span>
      <div>
        <h2>{title}</h2>
        {note && <p>{note}</p>}
      </div>
    </motion.div>
  );
}

function Hero() {
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.2], [0, -40]);
  const stageRotate = useTransform(scrollYProgress, [0, 0.2], [0, -8]);
  const panelClass = ['panel-top', 'panel-right', 'panel-left'];

  return (
    <section id="top" className="hero container" aria-labelledby="hero-title">
      <motion.div className="hero-copy" style={{ y: heroY }}>
        <div className="eyebrow"><Sparkles size={15} /> HR Professional · Tech Industry · Bangladesh</div>
        <h1 id="hero-title">{personal.name}</h1>
        <p className="hero-title-line">{personal.headline}</p>
        <p className="hero-positioning">{personal.positioning}</p>
        <div className="hero-actions">
          <a className="primary-action magnetic" href="#projects">View HR Case Work <ArrowUpRight size={18} /></a>
          <a className="secondary-action magnetic" href={personal.cv} download>Download CV <Download size={18} /></a>
        </div>
        <div className="hero-meta" aria-label="Contact summary">
          <span><MapPin size={15} /> {personal.location}</span>
          <a href={`mailto:${personal.email}`}><Mail size={15} /> {personal.email}</a>
        </div>
      </motion.div>

      <motion.div className="hero-stage" style={{ rotateY: stageRotate }}>
        <div className="stage-rings" aria-hidden="true"><i /><i /><i /></div>
        <div className="portrait-card">
          <div className="portrait-glow" aria-hidden="true" />
          <img src="/syed-aktaruzzaman-anik.jpeg" alt="Professional headshot of Syed Aktaruzzaman Anik" width={600} height={600} />
          <div className="portrait-caption">
            <strong>{personal.name}</strong>
            <small>{personal.title} · {personal.company}</small>
          </div>
        </div>
        <div className="panel-set">
          {heroPanels.map((p, i) => (
            <div className={`floating-panel ${panelClass[i]}`} key={p.value}>
              <b>{p.value}</b>
              <span>{p.label}</span>
            </div>
          ))}
        </div>
        <div className="pillar-orbit" aria-hidden="true">
          {heroPillars.map((pillar, index) => (
            <span key={pillar} className={`pill-${index + 1}`}>{pillar}</span>
          ))}
        </div>
      </motion.div>
      <a className="scroll-cue" href="#about" aria-label="Scroll to profile"><ArrowDown size={18} /></a>
    </section>
  );
}

function About() {
  return (
    <section className="section container" id="about">
      <SectionTitle eyebrow="Profile" title="Practical people operations, built on clean records and fair process." />
      <div className="about-grid">
        <motion.article className="glass-card about-copy" variants={reveal} {...inView} transition={{ duration: 0.6, ease }}>
          {aboutParagraphs.map((p) => <p key={p}>{p}</p>)}
        </motion.article>
        <div className="insight-stack">
          {highlights.map((item, index) => (
            <motion.article className="glass-card insight-card" key={item.title} variants={reveal} {...inView} transition={{ duration: 0.6, ease, delay: index * 0.07 }}>
              <span>0{index + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section container" id="experience">
      <SectionTitle eyebrow="Professional Experience" title="From HR execution to running HR operations." />
      <div className="experience-rail">
        {experiences.map((item, index) => (
          <motion.article className={`experience-card ${index === 0 ? 'featured' : ''}`} key={`${item.role}-${item.period}`} variants={reveal} {...inView} transition={{ duration: 0.6, ease, delay: index * 0.05 }}>
            <div className="experience-top">
              <span>{item.type}</span>
              <small>{item.period}</small>
            </div>
            <h3>{item.role}</h3>
            <h4>{item.company}</h4>
            <p className="place">{item.place}</p>
            <ul>{item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function Expertise() {
  return (
    <section className="section container" id="expertise">
      <SectionTitle eyebrow="Core Expertise" title="A people-operations command center." />
      <div className="expertise-grid">
        {expertise.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.article className="expertise-card" key={item.title} variants={reveal} {...inView} transition={{ duration: 0.55, ease, delay: (index % 5) * 0.04 }}>
              <div><span>{String(index + 1).padStart(2, '0')}</span><Icon size={23} /></div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

function Impact() {
  return (
    <section className="section container" id="impact">
      <SectionTitle eyebrow="Achievements / Impact" title="Proof points from the work." />
      <div className="impact-grid">
        {impact.map((item, index) => (
          <motion.article className="impact-card" key={item.label} variants={reveal} {...inView} transition={{ duration: 0.55, ease, delay: index * 0.04 }}>
            <strong>{item.value}</strong>
            <h3>{item.label}</h3>
            <p>{item.text}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section container" id="projects">
      <SectionTitle eyebrow="Projects / HR Systems" title="HR case work: systems, tenders and proposals." />
      <div className="project-grid">
        {projects.map((project, index) => {
          const Icon = project.icon;
          return (
            <motion.article className="project-card" key={project.title} variants={reveal} {...inView} transition={{ duration: 0.6, ease, delay: (index % 2) * 0.06 }}>
              <div className="project-icon"><Icon size={24} /></div>
              <div>
                <h3>{project.title}</h3>
                <p>{project.text}</p>
              </div>
              <div className="tag-row">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section container" id="skills">
      <SectionTitle eyebrow="Skills Architecture" title="Grouped capabilities, from HR operations to tools." />
      <div className="skill-grid">
        {skillGroups.map((group, index) => (
          <motion.article className="skill-card" key={group.title} variants={reveal} {...inView} transition={{ duration: 0.55, ease, delay: (index % 3) * 0.05 }}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <h3>{group.title}</h3>
            <div>{group.skills.map((skill) => <em key={skill}>{skill}</em>)}</div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="section container" id="learning">
      <SectionTitle eyebrow="Education, Training & Awards" title="Formal HRM foundation and continuous learning." />
      <div className="education-grid">
        {education.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.article className="education-card" key={item.title} variants={reveal} {...inView} transition={{ duration: 0.55, ease, delay: (index % 4) * 0.04 }}>
              <div className="education-top"><span>{String(index + 1).padStart(2, '0')}</span><Icon size={20} /></div>
              <h3>{item.title}</h3>
              <small>{item.meta}</small>
              <p>{item.text}</p>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

function Vision() {
  return (
    <section className="section container vision-section" id="vision">
      <motion.div className="vision-board" variants={reveal} {...inView} transition={{ duration: 0.7, ease }}>
        <span>Personal Brand / Vision</span>
        <h2>People-first HR, strengthened by compliance discipline, clean systems and modern productivity.</h2>
        <div>{visionPoints.map((point) => <p key={point}>{point}</p>)}</div>
      </motion.div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section container" id="contact">
      <div className="contact-board">
        <div>
          <span>Contact</span>
          <h2>Open to HR opportunities and people-operations conversations.</h2>
          <p className="contact-line"><Mail size={16} /> <a href={`mailto:${personal.email}`}>{personal.email}</a></p>
          <p className="contact-line"><Phone size={16} /> <a href={`tel:${personal.phone.replace(/\s/g, '')}`}>{personal.phone}</a>
            <span className="sep">·</span><a href={`tel:${personal.phoneAlt.replace(/\s/g, '')}`}>{personal.phoneAlt}</a></p>
          <p className="contact-line"><MapPin size={16} /> {personal.location}</p>
        </div>
        <div className="contact-actions">
          <a className="primary-action" href={personal.linkedin} target="_blank" rel="noreferrer">View LinkedIn <ArrowUpRight size={18} /></a>
          <a className="secondary-action" href={personal.cv} download>Download CV <Download size={18} /></a>
          <a className="secondary-action" href={`mailto:${personal.email}`}>Send an email <Mail size={18} /></a>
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
        <Skills />
        <Education />
        <Vision />
        <Contact />
      </main>
      <footer className="footer container">
        <span>© {new Date().getFullYear()} {personal.name}</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  );
}
