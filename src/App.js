import { useEffect, useState } from 'react';
import './App.css';
import Particles from './Particles';
import { profile, links, experience, education, projects, galleries } from './data';

const NAV = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

const asset = (path) => `${process.env.PUBLIC_URL}/${path}`;

function NavLinks({ active }) {
  return (
    <ul>
      {NAV.map((item) => (
        <li key={item.id}>
          <a href={`#${item.id}`} className={active === item.id ? 'active' : undefined}>
            {item.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

function useActiveSection() {
  const [active, setActive] = useState(null);
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setPastHero(window.scrollY > window.innerHeight * 0.75);
      let current = null;
      for (const { id } of NAV) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.35) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return { active, pastHero };
}

function Hero() {
  return (
    <header id="header">
      <div className="logo">
        <span className="fas fa-chart-bar" aria-hidden="true"></span>
      </div>
      <div className="content">
        <div className="inner">
          <h1>{profile.name}</h1>
          {education.map((e) => (
            <p key={e.school}>
              {e.degree} — {e.school}
            </p>
          ))}
        </div>
      </div>
      <nav aria-label="Sections">
        <NavLinks />
      </nav>
      <a href="#about" className="scroll-cue" aria-label="Scroll to About">
        <span className="fas fa-chevron-down" aria-hidden="true"></span>
      </a>
    </header>
  );
}

function TopBar({ visible, active }) {
  return (
    <div className={`topbar${visible ? ' visible' : ''}`} aria-hidden={!visible}>
      <a href="#top" className="topbar-name" tabIndex={visible ? 0 : -1}>
        <span className="fas fa-chart-bar" aria-hidden="true"></span> {profile.name}
      </a>
      <nav aria-label="Sections">
        <NavLinks active={active} />
      </nav>
    </div>
  );
}

function Section({ id, title, children }) {
  return (
    <section id={id} className="panel">
      <h2 className="major">{title}</h2>
      {children}
    </section>
  );
}

function Gallery({ images, onOpen }) {
  return (
    <div className="gallery">
      {images.map((src, i) => (
        <button key={src} type="button" className="thumb" onClick={() => onOpen(images, i)}>
          <img src={asset(src)} alt="" loading="lazy" />
        </button>
      ))}
    </div>
  );
}

function Lightbox({ state, onClose, onStep }) {
  useEffect(() => {
    if (!state) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onStep(1);
      if (e.key === 'ArrowLeft') onStep(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [state, onClose, onStep]);

  if (!state) return null;
  const { images, index } = state;
  return (
    <div className="lightbox" role="dialog" aria-modal="true" onClick={onClose}>
      <img src={asset(images[index])} alt="" onClick={(e) => e.stopPropagation()} />
      {images.length > 1 && (
        <>
          <button type="button" className="lb-prev" aria-label="Previous" onClick={(e) => { e.stopPropagation(); onStep(-1); }}>
            <span className="fas fa-chevron-left" aria-hidden="true"></span>
          </button>
          <button type="button" className="lb-next" aria-label="Next" onClick={(e) => { e.stopPropagation(); onStep(1); }}>
            <span className="fas fa-chevron-right" aria-hidden="true"></span>
          </button>
        </>
      )}
      <button type="button" className="lb-close" aria-label="Close" onClick={onClose}>
        <span className="fas fa-times" aria-hidden="true"></span>
      </button>
      <span className="lb-count">
        {index + 1} / {images.length}
      </span>
    </div>
  );
}

function Experience({ onOpen }) {
  return (
    <ol className="timeline">
      {experience.map((job) => {
        const gallery = job.gallery && galleries[job.gallery];
        return (
          <li key={job.role + job.org}>
            <div className="timeline-head">
              <h3>{job.role}</h3>
              {job.dates && <span className="meta">{job.dates}</span>}
            </div>
            <p className="org">
              {job.org}
              {job.location && <span className="meta"> · {job.location}</span>}
            </p>
            {job.bullets && (
              <ul>
                {job.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
            {job.link && (
              <a className="text-link" href={job.link.href} target="_blank" rel="noopener noreferrer">
                {job.link.label} <span className="fas fa-arrow-right" aria-hidden="true"></span>
              </a>
            )}
            {gallery && <Gallery images={gallery.images} onOpen={onOpen} />}
          </li>
        );
      })}
    </ol>
  );
}

function Education() {
  return (
    <div className="schools">
      {education.map((e) => (
        <article key={e.school} className="school">
          <div className="badge">{e.badge}</div>
          <h3>{e.school}</h3>
          <p className="degree">{e.degree}</p>
          {e.years && <p className="meta">{e.years}</p>}
          {e.highlights.length > 0 && (
            <ul>
              {e.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          )}
        </article>
      ))}
    </div>
  );
}

function Project({ p }) {
  const [showChart, setShowChart] = useState(false);
  return (
    <article className={`project${showChart ? ' wide' : ''}`}>
      {showChart ? (
        <iframe className="chart" src={asset(p.chart)} title={p.title} />
      ) : (
        p.image && (
          <div className="project-image">
            <img src={asset(p.image)} alt="" loading="lazy" />
          </div>
        )
      )}
      <div className="project-body">
        <h3>{p.title}</h3>
        <p>{p.description}</p>
        {p.tags && (
          <ul className="tags">
            {p.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        )}
        <ul className="actions">
          {p.chart && !showChart && (
            <li>
              <button type="button" className="button small primary" onClick={() => setShowChart(true)}>
                <span className="fas fa-chart-line" aria-hidden="true"></span> Interactive chart
              </button>
            </li>
          )}
          {p.links.map((l) => (
            <li key={l.href}>
              <a className="button small" href={l.href} target="_blank" rel="noopener noreferrer">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function Projects() {
  return (
    <div className="projects">
      {projects.map((p) => (
        <Project key={p.title} p={p} />
      ))}
    </div>
  );
}

export default function App() {
  const { active, pastHero } = useActiveSection();
  const [lightbox, setLightbox] = useState(null);

  const openLightbox = (images, index) => setLightbox({ images, index });
  const closeLightbox = () => setLightbox(null);
  const stepLightbox = (dir) =>
    setLightbox((s) => s && { ...s, index: (s.index + dir + s.images.length) % s.images.length });

  return (
    <div id="top">
      <div id="bg" style={{ backgroundImage: `url(${asset('images/bg.jpg')})` }} />
      <Particles />
      {/* <TopBar visible={pastHero} active={active} /> */}
      <Hero />

      <main id="main">
        <Section id="about" title="About Me">
          <div className="about">
            <img className="about-photo" src={asset(profile.photo)} alt={`${profile.name} working on a float build`} />
            <div>
              <p className="lead">{profile.summary}</p>
              {profile.about.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </div>
        </Section>

        <Section id="experience" title="Experience">
          <Experience onOpen={openLightbox} />
        </Section>

        <Section id="education" title="Education">
          <Education />
        </Section>

        <Section id="projects" title="Projects">
          <Projects />
        </Section>

        <Section id="contact" title="Contact">
          <p>Want to talk finance, projects or opportunities? Reach out on any of these.</p>
          <ul className="icons">
            <li>
              <a href={`mailto:${links.email}`} aria-label="Email">
                <span className="fas fa-envelope" aria-hidden="true"></span>
              </a>
            </li>
            <li>
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <span className="fab fa-linkedin-in" aria-hidden="true"></span>
              </a>
            </li>
            <li>
              <a href={links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <span className="fab fa-github" aria-hidden="true"></span>
              </a>
            </li>
          </ul>
        </Section>
      </main>

      <footer id="footer">
        <p>&copy; {new Date().getFullYear()} {profile.name}</p>
      </footer>

      <Lightbox state={lightbox} onClose={closeLightbox} onStep={stepLightbox} />
    </div>
  );
}
