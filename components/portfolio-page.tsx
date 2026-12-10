'use client';

import { ArrowUpRight, Download, Mail, MapPin, Menu, Phone, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import NetworkBg from '@/components/network-bg';
import {
  about, aboutFacts, awards, certifications, education, experiences, expertise,
  impact, navItems, personal, projects, tools
} from '@/lib/portfolio-data';
import { VARIANT } from '@/lib/site-config';

const isMix = VARIANT === 'mix';

/* Decorative mini charts (shape only, no values implied) */
function Spark({ points, tone = 'cyan' }: { points: number[]; tone?: 'cyan' | 'violet' | 'green' }) {
  const w = 120, h = 34, max = Math.max(...points), min = Math.min(...points);
  const xy = points.map((p, i) => [(i / (points.length - 1)) * w, h - 3 - ((p - min) / (max - min || 1)) * (h - 8)]);
  const line = xy.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  const area = `0,${h} ${line} ${w},${h}`;
  return (
    <svg className={`spark spark-${tone}`} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" aria-hidden="true">
      <polygon points={area} className="spark-area" />
      <polyline points={line} className="spark-line" />
    </svg>
  );
}

function Bars({ seed }: { seed: number }) {
  const bars = Array.from({ length: 12 }, (_, i) => 30 + ((i * 37 + seed * 53) % 70));
  return (
    <div className="bars" aria-hidden="true">
      {bars.map((b, i) => <i key={i} style={{ height: `${b}%` }} />)}
    </div>
  );
}

const kpis = [
  { value: '60+', label: 'Employees supported', note: '8 departments', spark: [3, 4, 4, 5, 6, 6, 7, 8], tone: 'cyan' as const },
  { value: '50+', label: 'Hires onboarded', note: 'Tech & non-tech', spark: [1, 2, 4, 3, 5, 6, 7, 9], tone: 'violet' as const },
  { value: '2 wk', label: 'Avg. time-to-hire', note: 'At WSIT', spark: [9, 8, 8, 6, 5, 5, 4, 3], tone: 'green' as const },
  { value: '5+', label: 'Years in HR', note: 'Since 2021', spark: [2, 3, 3, 4, 5, 6, 6, 7], tone: 'cyan' as const }
];

const modules = ['Recruitment', 'Performance', 'Payroll inputs', 'Attendance', 'Compliance', 'e-GP Tenders'];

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
      <nav className="appbar" aria-label="Primary navigation">
        <a className="brand" href="#top" onClick={() => setOpen(false)} aria-label={`${personal.name}, back to top`}>
          <span className="brand-mark" aria-hidden="true">SA</span>
          <span className="brand-text">
            <strong>anik<span>.hr</span></strong>
            <small className="mono">people-ops / profile</small>
          </span>
        </a>
        <div className={`nav-links ${open ? 'open' : ''}`}>
          {navItems.map((item) => (
            <a href={item.href} key={item.href} onClick={() => setOpen(false)}>{item.label}</a>
          ))}
        </div>
        <div className="appbar-right">
          <span className="status-pill"><i /> Open to work</span>
          <button className="menu-btn" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>
    </header>
  );
}

function PanelTitle({ index, label, title, count }: { index: string; label: string; title: string; count?: number }) {
  return (
    <div className="panel-title">
      <span className="label mono">{isMix ? `// ${index} — ${label.toLowerCase()}` : label}</span>
      <h2>{title}{count !== undefined && <em className="count mono">{count}</em>}</h2>
    </div>
  );
}

function Terminal() {
  const lines = [
    { cmd: 'whoami', out: `${personal.title} @ ${personal.company}` },
    { cmd: 'cat focus.txt', out: 'performance · recruitment · payroll · e-GP tenders' },
    { cmd: 'status --availability', out: 'open to HR roles in Dhaka ✓' }
  ];
  return (
    <div className="terminal mono" aria-label="Profile summary">
      {lines.map((l, i) => (
        <div key={l.cmd} className="term-block" style={{ animationDelay: `${0.2 + i * 0.5}s` }}>
          <p><span className="prompt">~/anik $</span> {l.cmd}</p>
          <p className="out">{l.out}</p>
        </div>
      ))}
      <p><span className="prompt">~/anik $</span> <span className="caret" /></p>
    </div>
  );
}

function Hero() {
  return (
    <section id="top" className="hero container" aria-labelledby="hero-title">
      <div className="window glass">
        <div className="window-bar">
          <span className="lights" aria-hidden="true"><i /><i /><i /></span>
          <span className="window-title mono">employee-record / syed-aktaruzzaman-anik</span>
          <span className="window-tag mono">● live</span>
        </div>

        <div className="hero-grid">
          <div className="record">
            <div className="record-head">
              <div className="avatar">
                <img src="/syed-aktaruzzaman-anik.jpeg" alt="Portrait of Syed Aktaruzzaman Anik" width={600} height={600} />
                <span className="avatar-badge" aria-hidden="true" />
              </div>
              <div className="record-meta">
                <span className="chip-id mono">WSIT · HR · since 2024</span>
                <h1 id="hero-title">{personal.name}</h1>
                <p className="role">{personal.title}</p>
              </div>
            </div>
            <p className="headline">{personal.headline}</p>
            {isMix ? <Terminal /> : <p className="positioning">{personal.positioning}</p>}
            <div className="actions">
              <a className="btn btn-primary" href={personal.cv} download>Download CV <Download size={17} /></a>
              <a className="btn btn-ghost" href={personal.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={17} /></a>
              <a className="btn btn-ghost" href="#contact">Contact</a>
            </div>
            <div className="hero-meta">
              <span><MapPin size={14} /> {personal.location}</span>
              <a href={`mailto:${personal.email}`}><Mail size={14} /> {personal.email}</a>
            </div>
          </div>

          <div className="side">
            <div className="kpi-grid">
              {kpis.map((k) => (
                <div className="kpi" key={k.label}>
                  <span className="kpi-label mono">{k.label}</span>
                  <b>{k.value}</b>
                  <Spark points={k.spark} tone={k.tone} />
                  <small>{k.note}</small>
                </div>
              ))}
            </div>
            <div className="modules-box">
              <span className="kpi-label mono">Active modules</span>
              <div className="module-list">
                {modules.map((m) => <span key={m}><i /> {m}</span>)}
              </div>
            </div>
            <div className="award-strip">
              <span className="trophy" aria-hidden="true">★</span>
              <div><b>Employee of the Year 2025</b><small>Workspace Infotech Limited</small></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section container" id="about">
      <PanelTitle index="01" label="Profile" title="People-first HR, run on clean data and fair process." />
      <div className="about-grid">
        <article className="glass panel about-copy">
          {about.map((p) => <p key={p}>{p}</p>)}
        </article>
        <dl className="glass panel fields">
          {aboutFacts.map((f) => (
            <div key={f.label}>
              <dt className="mono">{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Experience() {
  const status = ['Current', 'Promoted', 'Completed', 'Completed'];
  return (
    <section className="section container" id="experience">
      <PanelTitle index="02" label="Career log" title="Experience" count={experiences.length} />
      <div className="glass panel log">
        {experiences.map((item, i) => (
          <article className="log-row" key={`${item.role}-${item.period}`}>
            <div className="log-when mono">
              <span>{item.period}</span>
              <em className={`state state-${status[i].toLowerCase()}`}>{status[i]}</em>
            </div>
            <div className="log-body">
              <h3>{item.role}</h3>
              <p className="company">{item.company} <span>· {item.place}</span></p>
              <ul>{item.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Expertise() {
  return (
    <section className="section container" id="expertise">
      <PanelTitle index="03" label="Modules" title="What I run, day to day" count={expertise.length} />
      <div className="grid grid-4">
        {expertise.map((item) => {
          const Icon = item.icon;
          return (
            <article className="glass panel module" key={item.title}>
              <div className="module-top">
                <span className="icon-tile"><Icon size={18} /></span>
                <span className="online mono"><i /> active</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          );
        })}
      </div>
      <div className="glass stack">
        <span className="label mono">{isMix ? '$ ls ./stack' : 'Stack'}</span>
        <div className="chips">{tools.map((t) => <em key={t} className="mono">{t}</em>)}</div>
      </div>
    </section>
  );
}

function Impact() {
  return (
    <section className="section container" id="impact">
      <PanelTitle index="04" label="Metrics" title="Impact" />
      <div className="grid grid-3">
        {impact.map((item, i) => (
          <article className="glass panel metric" key={item.label}>
            <div className="metric-top">
              <span className="kpi-label mono">{item.label}</span>
              <Bars seed={i + 1} />
            </div>
            <strong>{item.value}</strong>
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
      <PanelTitle index="05" label="Records" title="Projects & systems" count={projects.length} />
      <div className="grid grid-3">
        {projects.map((project, i) => {
          const Icon = project.icon;
          return (
            <article className="glass panel record-card" key={project.title}>
              <div className="record-top">
                <span className="rid mono">PRJ-{String(i + 1).padStart(3, '0')}</span>
                <span className="status mono">{project.status}</span>
              </div>
              <div className="record-title">
                <span className="icon-tile solid"><Icon size={18} /></span>
                <h3>{project.title}</h3>
              </div>
              <p>{project.text}</p>
              <div className="chips small">{project.tags.map((tag) => <em key={tag} className="mono">{tag}</em>)}</div>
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
      <PanelTitle index="06" label="Credentials" title="Education, training & awards" />
      <div className="cred-grid">
        <article className="glass panel">
          <h3 className="cred-head mono">education</h3>
          {education.map((e) => (
            <div className="cred-row" key={e.title}><strong>{e.title}</strong><small>{e.meta}</small></div>
          ))}
        </article>
        <article className="glass panel">
          <h3 className="cred-head mono">certifications & training</h3>
          {certifications.map((c) => {
            const Icon = c.icon;
            return (
              <div className="cred-row with-icon" key={c.title}>
                <Icon size={17} />
                <div><strong>{c.title}</strong><small>{c.meta}</small></div>
              </div>
            );
          })}
        </article>
        <article className="glass panel">
          <h3 className="cred-head mono">awards</h3>
          {awards.map((a) => {
            const Icon = a.icon;
            return (
              <div className="cred-row with-icon" key={a.title}>
                <Icon size={17} />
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
      <div className="window glass contact">
        <div className="window-bar">
          <span className="lights" aria-hidden="true"><i /><i /><i /></span>
          <span className="window-title mono">{isMix ? '~/anik $ contact --open' : 'contact / new-message'}</span>
        </div>
        <div className="contact-grid">
          <div>
            <span className="label mono">{isMix ? '// 07 — contact' : 'Contact'}</span>
            <h2>Hiring for HR in Dhaka? Let&apos;s talk.</h2>
            <p className="contact-line"><Mail size={16} /> <a href={`mailto:${personal.email}`}>{personal.email}</a></p>
            <p className="contact-line"><Phone size={16} /> <a href={`tel:${personal.phone.replace(/\s/g, '')}`}>{personal.phone}</a>
              <span className="sep">·</span><a href={`tel:${personal.phoneAlt.replace(/\s/g, '')}`}>{personal.phoneAlt}</a></p>
            <p className="contact-line"><MapPin size={16} /> {personal.location}</p>
          </div>
          <div className="contact-actions">
            <a className="btn btn-primary" href={personal.cv} download>Download CV <Download size={17} /></a>
            <a className="btn btn-ghost" href={personal.linkedin} target="_blank" rel="noreferrer">View LinkedIn <ArrowUpRight size={17} /></a>
            <a className="btn btn-ghost" href={`mailto:${personal.email}`}><Mail size={17} /> Send an email</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function PortfolioPage() {
  return (
    <div className={`site variant-${VARIANT}`}>
      <div className="page-bg" aria-hidden="true" />
      {isMix && <NetworkBg />}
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
      <footer className="footer container mono">
        <span>© {new Date().getFullYear()} {personal.name}</span>
        <span className="build">{isMix ? 'status: open to HR roles' : 'HR · Dhaka, Bangladesh'}</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </div>
  );
}
