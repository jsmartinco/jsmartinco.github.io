import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Download, Mail, Moon, Sun, Menu, X } from 'lucide-react';
import { profile, stats, buildingNow, howIWork, skills, projects, timeline } from './data';

const GithubIcon = (p) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.53-1.33-1.29-1.69-1.29-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
  </svg>
);
const LinkedinIcon = (p) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
  </svg>
);

const NAV = [
  ['Home', '#home'],
  ['Work', '#work'],
  ['Skills', '#skills'],
  ['Projects', '#projects'],
  ['Timeline', '#timeline'],
];

function useTheme() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('theme', theme);
  }, [theme]);
  return [theme, () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))];
}

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Header({ theme, toggle }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <div className="header-inner">
        <a href="#home" className="logo">{profile.shortName}</a>
        <nav className={`nav ${open ? 'open' : ''}`}>
          {NAV.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <div className="header-actions">
          <a className="icon-btn" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GithubIcon /></a>
          <a className="icon-btn" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedinIcon /></a>
          <button className="icon-btn" onClick={toggle} aria-label="Toggle theme">
            {theme === 'dark' ? <Moon size={17} /> : <Sun size={17} />}
          </button>
          <a className="btn btn-light btn-sm" href="#contact">Contact</a>
          <button className="icon-btn menu-btn" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="hero">
      <span className="eyebrow">{profile.eyebrow}</span>
      <h1>
        {profile.headline.map((line, i) => (
          <span key={i} className={i >= profile.highlightFrom ? 'accent' : ''}>{line} </span>
        ))}
      </h1>
      <p className="lead">{profile.intro}</p>
      <div className="stats">
        {stats.map((s) => (
          <div key={s.label} className="stat card">
            <strong className={s.accent ? 'accent' : ''}>{s.value}</strong>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
      <div className="cta">
        <a className="btn btn-light" href="#work">See my work</a>
        <a className="btn btn-dark" href={profile.cv} target="_blank" rel="noreferrer">
          <Download size={15} /> Download CV
        </a>
      </div>
    </section>
  );
}

function BuildingNow() {
  return (
    <section id="work" className="section">
      <h2 className="title reveal">What I'm building now</h2>
      <div className="grid-3">
        {buildingNow.map((c) => (
          <article key={c.title} className="card feature reveal">
            <span className="tag">{c.tag}</span>
            <h3>{c.title}</h3>
            <p>{c.body}</p>
            <a className="more" href={c.link} target="_blank" rel="noreferrer">
              {c.linkLabel} <ArrowRight size={15} />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

function HowIWork() {
  return (
    <section className="section">
      <div className="card how reveal">
        <div>
          <h2>{howIWork.title}</h2>
          {howIWork.paragraphs.map((p) => <p key={p}>{p}</p>)}
        </div>
        <ol className="steps">
          {howIWork.steps.map(([k, v], i) => (
            <li key={k} className={i === howIWork.steps.length - 1 ? 'hl' : ''}>
              <span>{String(i + 1).padStart(2, '0')} {k}</span>
              <span>{v}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section">
      <h2 className="kicker reveal">What I work with</h2>
      <div className="grid-2">
        {skills.map((g) => (
          <div key={g.title} className="card skill reveal">
            <h3>{g.title}</h3>
            <p>{g.tagline}</p>
            <div className="pills">
              {g.items.map((i) => <span key={i} className="pill">{i}</span>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="section">
      <h2 className="kicker reveal">Projects on GitHub</h2>
      <div className="card list reveal">
        {projects.map((p) => (
          <a key={p.title} className="row" href={p.url} target="_blank" rel="noreferrer">
            <span className="row-title">{p.title}</span>
            <span className="row-desc">{p.desc}</span>
            <span className="row-tech">{p.tech.join(' · ')}</span>
            <ArrowUpRight size={16} className="row-arrow" />
          </a>
        ))}
      </div>
      <a className="center-link" href={profile.github} target="_blank" rel="noreferrer">
        All repositories on GitHub <ArrowRight size={15} />
      </a>
    </section>
  );
}

function Timeline() {
  return (
    <section id="timeline" className="section">
      <h2 className="title reveal">Timeline at a glance</h2>
      <ol className="timeline">
        {[...timeline].reverse().map((t, i) => (
          <li key={t.title} className="reveal">
            <span className="dot">{timeline.length - i}</span>
            <div className="card tl-card">
              <span className="tl-period">{t.period}</span>
              <h3>{t.title}</h3>
              <p>{t.body}</p>
              <div className="pills">
                {t.chips.map((c) => <span key={c} className="pill mono">{c}</span>)}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section">
      <div className="card contact reveal">
        <h2>Let's build something.</h2>
        <p>
          I'm looking for software engineering roles where backend experience and machine learning meet.
          Available for full-time work through Torrens University's Work Integrated Learning program.
        </p>
        <div className="cta">
          <a className="btn btn-light" href={`mailto:${profile.email}`}><Mail size={15} /> Email me</a>
          <a className="btn btn-dark" href={profile.linkedin} target="_blank" rel="noreferrer"><LinkedinIcon width="15" height="15" /> LinkedIn</a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <strong>{profile.name}</strong>
          <p>{profile.role} · {profile.location}</p>
          <div className="socials">
            <a className="icon-btn" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GithubIcon /></a>
            <a className="icon-btn" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedinIcon /></a>
            <a className="icon-btn" href={`mailto:${profile.email}`} aria-label="Email"><Mail size={18} /></a>
          </div>
        </div>
        <nav className="footer-nav">
          {NAV.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
          <a href="#contact">Contact</a>
        </nav>
      </div>
      <p className="copy">© {new Date().getFullYear()} {profile.name}. Built with React.</p>
    </footer>
  );
}

export default function App() {
  const [theme, toggle] = useTheme();
  useReveal();
  return (
    <>
      <div className="bg-grid" aria-hidden="true" />
      <Header theme={theme} toggle={toggle} />
      <main>
        <Hero />
        <BuildingNow />
        <HowIWork />
        <Skills />
        <Projects />
        <Timeline />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
