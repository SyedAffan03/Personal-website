import { useEffect, useState } from 'react';
import Network from './Network.jsx';
import { SearchDemo, QuoteDemo } from './Demos.jsx';
import { links, experience, projects, roles, minis, skills, horizon } from './data.js';

const nav = [['about', 'About'], ['experience', 'Experience'], ['projects', 'Projects'], ['mini', 'By role'], ['skills', 'Skills'], ['resume', 'Resume'], ['contact', 'Contact']];
const Tags = ({ list }) => <ul className="tags">{list.map((t) => <li key={t}>{t}</li>)}</ul>;
const Ext = ({ href, children, ...rest }) => <a href={href} target="_blank" rel="noreferrer" {...rest}>{children}</a>;

function Section({ id, title, intro, tone, children }) {
  return (
    <section id={id} className={tone}>
      <div className="wrap reveal">
        <h2>{title}</h2>
        {intro && <p className="intro">{intro}</p>}
        {children}
      </div>
    </section>
  );
}

function ContactForm() {
  const [status, setStatus] = useState('idle');
  const send = async (e) => {
    e.preventDefault();
    const form = e.target;
    setStatus('sending');
    try {
      const res = await fetch('https://formspree.io/f/mayplvqe', { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  };
  return (
    <form onSubmit={send}>
      <label>Name<input name="name" required /></label>
      <label>Email<input name="email" type="email" required /></label>
      <label>Message<textarea name="message" rows="5" required /></label>
      <button className="btn solid" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send message'}</button>
      <p role="status">
        {status === 'sent' && 'Message sent. Thank you.'}
        {status === 'failed' && <>The message did not send. Please email <a href={`mailto:${links.email}`}>{links.email}</a>.</>}
      </p>
    </form>
  );
}

export default function App() {
  const [open, setOpen] = useState(false);
  const [role, setRole] = useState(roles[0]);
  const shown = minis.filter((m) => role === roles[0] || m.roles.includes(role));

  useEffect(() => {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -60px' });
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <header className="top">
        <div className="wrap">
          <a className="brand" href="#home">Engr. Syed Affan</a>
          <button className="menu" aria-expanded={open} onClick={() => setOpen(!open)}>Menu</button>
          <nav className={open ? 'open' : ''}>
            {nav.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
          </nav>
        </div>
      </header>

      <main>
        <div id="home" className="hero">
          <Network />
          <div className="wrap">
            <div className="hero-text">
              <h1><span>Engr. Syed Affan</span> Bin Rehan</h1>
              <p className="title">Full stack developer (MERN) and M.Sc. Artificial Intelligence candidate</p>
              <p>I build web applications, REST APIs and ERP automation, with a computer systems engineering foundation. Based in Istanbul and open to remote work.</p>
              <div className="actions">
                <a className="btn solid" href={links.cv} download>Download CV</a>
                <a className="btn line" href="#projects">See projects</a>
                <a className="btn line" href="#resume">View resume</a>
              </div>
              <p className="social">
                <Ext href={links.github}>GitHub</Ext>
                <Ext href={links.linkedin}>LinkedIn</Ext>
                <a href={`mailto:${links.email}`}>Email</a>
              </p>
            </div>
            <figure><img src="./assets/profile.jpg" width="900" height="1050" alt="Engr. Syed Affan Bin Rehan in a black shirt, arms folded, in an office" /></figure>
          </div>
        </div>

        <Section id="about" title="About me">
          <div className="about">
            <div>
              <p>I work mainly with MongoDB, Express, React and Node.js. During my software internship I automated finance documents in Odoo 17, and I have built web applications with JWT sign-in, role-based access and live dashboards.</p>
              <p>I am now studying machine learning, deep learning and natural language processing at Istanbul Okan University. I am looking for remote full stack, MERN or junior AI/ML work: full time, part time or contract.</p>
            </div>
            <dl>
              <div><dt>About 30%</dt><dd>less manual document processing time after Odoo automation</dd></div>
              <div><dt>UTC+3</dt><dd>overlaps Europe, the Gulf and US East Coast mornings</dd></div>
              <div><dt>Languages</dt><dd>English (fluent), Urdu (native), Turkish (A1 to A2)</dd></div>
            </dl>
          </div>
        </Section>

        <Section id="experience" title="Experience" tone="tint">
          <ol className="timeline">
            {experience.map((e) => (
              <li key={e.org}>
                <p className="when">{e.when}</p>
                <div>
                  <h3>{e.role}</h3>
                  <p className="org">{e.org}</p>
                  <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="projects" title="Projects">
          <div className="grid two">
            {projects.map((p) => (
              <article className="card" key={p.name}>
                <p className="when">{p.label ? `${p.label}, ${p.when}` : p.when}</p>
                <h3>{p.name}</h3>
                <p>{p.text}</p>
                <Tags list={p.stack} />
                {p.repo && (
                  <p className="cardlinks">
                    <Ext href={`https://syedaffan03.github.io/${p.repo}/`}>Live demo</Ext>
                    <Ext href={`${links.github}/${p.repo}`}>Source code</Ext>
                  </p>
                )}
              </article>
            ))}
          </div>
        </Section>

        <Section id="mini" title="Mini projects by role" tone="tint" intro="Small practice builds, each focused on one kind of role. Pick the role you are hiring for.">
          <div className="filters" role="group" aria-label="Filter by role">
            {roles.map((r) => <button key={r} aria-pressed={r === role} onClick={() => setRole(r)}>{r}</button>)}
          </div>
          <div className="grid two">
            {shown.map((m) => (
              <article className="card" key={m.name}>
                <p className="when">{m.roles.join(', ')}</p>
                <h3>{m.name}</h3>
                <p>{m.text}</p>
                <Tags list={m.stack} />
                {m.demo === 'search' && <SearchDemo />}
                {m.demo === 'quote' && <QuoteDemo />}
                <p className="cardlinks"><Ext href={m.href}>Source code</Ext></p>
              </article>
            ))}
          </div>
        </Section>

        <Section id="skills" title="Technical skills">
          <div className="grid three">
            {Object.entries(skills).map(([k, v]) => <div className="card" key={k}><h3>{k}</h3><Tags list={v} /></div>)}
          </div>
        </Section>

        <Section id="focus" title="Where I am heading next" tone="dark" intro="Technologies I am focusing on, and the experience each one builds on.">
          <ul className="horizon">
            {horizon.map((h) => (
              <li key={h.name}><h3>{h.name}</h3><p>{h.text}</p><p className="base">Builds on {h.base}</p></li>
            ))}
          </ul>
        </Section>

        <Section id="education" title="Education and certifications">
          <div className="grid two">
            <article className="card"><p className="when">2026 to present</p><h3>M.Sc. Artificial Intelligence</h3><p>Istanbul Okan University. Thesis track, taught in English: machine learning, deep learning, NLP and AI systems design.</p></article>
            <article className="card"><p className="when">2021 to 2026</p><h3>B.Eng. Computer Systems Engineering</h3><p>Usman Institute of Technology, affiliated with NED University. Software engineering, data structures, databases, networks and embedded systems.</p></article>
          </div>
          <h3 className="sub">Certifications and training</h3>
          <Tags list={['MERN Stack Development', 'Artificial Intelligence Fundamentals', 'Python Programming', 'Digital Freelancing']} />
        </Section>

        <Section id="resume" title="Resume">
          <p className="resume-actions">
            <a className="btn solid" href={links.cv} download="Engr-Syed-Affan-Resume.pdf">Download PDF</a>
          </p>
          <div className="pages">
            {[1, 2].map((n) => <img key={n} src={`./assets/resume-${n}.jpg`} width="1158" height="1637" loading="lazy" alt={`Resume of Engr. Syed Affan Bin Rehan, page ${n} of 2`} />)}
          </div>
        </Section>

        <Section id="contact" title="Contact" tone="tint">
          <div className="about">
            <div>
              <p>Tell me about the role or project and I will reply by email.</p>
              <p><a href={`mailto:${links.email}`}>{links.email}</a><br /><a href={`tel:${links.phone.replaceAll(' ', '')}`}>{links.phone}</a><br />Istanbul, Türkiye</p>
              <p className="cardlinks"><Ext href={links.linkedin}>LinkedIn</Ext><Ext href={links.github}>GitHub</Ext></p>
            </div>
            <ContactForm />
          </div>
        </Section>
      </main>

      <footer><div className="wrap"><p>© {new Date().getFullYear()} Engr. Syed Affan Bin Rehan</p><a href="#home">Back to top</a></div></footer>
    </>
  );
}
