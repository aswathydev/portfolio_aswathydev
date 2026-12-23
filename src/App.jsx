import React from "react";
import {
  ArrowUpRight, Download, Github, Linkedin, Mail, MapPin,
  Smartphone, Code2, Layers3, Zap, ExternalLink, Menu
} from "lucide-react";

const profile = {
  name: "Aswathy Dev",
  role: "React Native Developer",
  intro: "Building reliable, beautiful and high-performance mobile experiences for iOS and Android.",
  location: "Kochi, Kerala, India",
  email: "aswathydev261@gmail.com",
  github: "https://github.com/aswathydev",
  linkedin: "https://www.linkedin.com/in/aswathydevps/",
  resume: "https://drive.google.com/file/d/1uTeFGco21ysKyr0WMFKx0RAI-pXInxYW/view?usp=sharing", //"/resume.pdf"
};

// Edit these arrays to add your own technologies, work history and projects.
// const skills = [
//   "React Native", "JavaScript", "TypeScript", "iOS", "Swift", "Objective-C",
//   "Redux Toolkit", "Context API", "REST APIs", "Firebase", "AsyncStorage",
//   "React Navigation", "Native Modules", "Git", "Xcode", "Android Studio",
//   "Jest", "Debugging", "Performance Optimization"
// ];

const skills = [
  // Mobile Development
  "React Native",
  "iOS",
  "Android",
  "Native Module Integration",
  "React Navigation",
  "Deep Linking",
  "Push Notifications",
  "Responsive UI Development",
  "Cross-Platform Development",

  // Programming Languages
  "JavaScript",
  "TypeScript",
  "Swift",
  "Objective-C",
  "ES6+",

  // React & State Management
  "React.js",
  "React Hooks",
  "Redux",
  "Redux Toolkit",
  "Context API",
  "State Management",

  // API & Data
  "REST APIs",
  "GraphQL",
  "JSON",
  "AsyncStorage",
  "Keychain",
  "API Integration",
  "Postman",
  "Swagger",

  // Firebase & Third-party Integrations
  "Firebase Authentication",
  "Firebase Analytics",
  "Firebase Crashlytics",
  "Firebase Cloud Messaging",
  "Firebase Realtime Database",
  "Google Sign-In",
  "Facebook Login",
  "Apple Sign-In",
  "Algolia Search",
  "AppsFlyer",
  "Telr Payment Gateway",
  "Sentry",
  "Mixpanel",
  "Google Maps",
  "Google Cloud Vision OCR",

  // iOS & Android
  "Xcode",
  "Android Studio",
  "App Store Deployment",
  "Google Play Deployment",
  "CodePush",
  "OTA Updates",
  "iOS Debugging",
  "Android Debugging",

  // Testing & Performance
  "Jest",
  "Detox",
  "React Native Testing Library",
  "Manual Testing",
  "Debugging",
  "Performance Optimization",
  "Crash Monitoring",
  "Memory Management",

  // Development Tools
  "Claude",
  "Git",
  "Bitbucket",
  "Jira",
  "VS Code",
  "Cursor AI",
  "Flipper",
  "Chrome DevTools",
  "React Native Debugger",

  // MERN Stack - Beginner
  "MongoDB (Beginner)",
  "Express.js (Beginner)",
  "Node.js (Beginner)",
  "Full-Stack Development (Beginner)"
];

const experience = [
  {
    period: "2025 — Present",
    role: "React Native Developer",
    company: "Tridenta Right Remote Team",
    description: "Developing and maintaining cross-platform mobile applications for iOS and Android. Working on feature development, API integrations, bug fixing, performance improvements and release support.",
    tags: ["React Native", "TypeScript", "Redux", "REST APIs"]
  },
  {
    period: "2019 — 2025",
    role: "Senior Software Engineer",
    company: "ISPG Technologies Pvt. Ltd",
    description: "Developing and maintaining cross-platform mobile applications for iOS and Android. Working on feature development, API integrations, bug fixing, performance improvements and release support.",
    tags: ["React Native", "TypeScript", "Redux", "REST APIs"]
  },
  {
    period: "2014 - 2019",
    role: "Senior iPhone Developer",
    company: "Reubro International",
    description: "Developing and maintaining cross-platform mobile applications for iOS and Android. Working on feature development, API integrations, bug fixing, performance improvements and release support.",
    tags: ["React Native", "TypeScript", "Redux", "REST APIs"]
  },
  {
    period: "2012 — 2014",
    role: "iOS Developer",
    company: "Meridian Reservation Systems",
    description: "Built and maintained native iOS applications using Swift and Objective-C. Collaborated with design and backend teams to deliver stable, user-friendly mobile experiences.",
    tags: ["Swift", "Objective-C", "UIKit", "iOS"]
  },
  {
    period: "2011 — 2012",
    role: "Junior iOS Developer",
    company: "Argent Development Pvt. Ltd",
    description: "Built and maintained native iOS applications using Swift and Objective-C. Collaborated with design and backend teams to deliver stable, user-friendly mobile experiences.",
    tags: ["Swift", "Objective-C", "UIKit", "iOS"]
  }
];

const projects = [
  {
    number: "01",
    name: "Healthcare Mobile Application",
    type: "HEALTHCARE · IOS & ANDROID",
    description: "A cross-platform healthcare application with user authentication, appointment and service flows, API integrations and a polished mobile experience.",
    tags: ["React Native", "TypeScript", "REST API", "Firebase"],
    link: "#contact"
  },
  {
    number: "02",
    name: "E-commerce Mobile Application",
    type: "E-COMMERCE · MOBILE",
    description: "A mobile shopping experience featuring product discovery, cart and checkout flows, account management and third-party payment integrations.",
    tags: ["React Native", "Redux", "Payments", "Deep Linking"],
    link: "#contact"
  },
  {
    number: "03",
    name: "Personal Learning App",
    type: "PERSONAL PROJECT · MOBILE",
    description: "A simple learning-focused mobile app concept with locally stored content and an intuitive interface designed for everyday use.",
    tags: ["React Native", "AsyncStorage", "UI Development"],
    link: "#contact"
  }
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}>AD<span>.</span></a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
          <Menu size={21} />
        </button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {["About", "Skills", "Experience", "Projects", "Contact"].map((item) =>
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>
          )}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability"><span className="pulse" /> OPEN TO OPPORTUNITIES</div>
            <p className="hero-kicker">HELLO, I'M</p>
            <h1>{profile.name}<span className="accent">.</span></h1>
            <h2 className="hero-role">{profile.role}</h2>
            <p className="hero-intro">{profile.intro}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
              <a className="button button-ghost" href={profile.resume} download><Download size={16} /> Download CV</a>
            </div>
            <div className="social-row">
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
              <a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={18} /></a>
              <span className="location"><MapPin size={14} /> {profile.location}</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <div className="visual-card">
              <div className="code-window">
                <div className="window-dots"><i /><i /><i /><span>mobile.dev</span></div>
                <div className="code-lines">
                  <p><span className="code-purple">const</span> developer = {"{"}</p>
                  <p className="indent"><span className="code-blue">focus</span>: <span className="code-green">'Mobile apps'</span>,</p>
                  <p className="indent"><span className="code-blue">platforms</span>: [<span className="code-green">'iOS'</span>, <span className="code-green">'Android'</span>],</p>
                  <p className="indent"><span className="code-blue">passion</span>: <span className="code-green">'Clean code'</span>,</p>
                  <p className="indent"><span className="code-blue">stack</span>: <span className="code-green">'React Native'</span></p>
                  <p>{"};"}</p>
                  <p className="code-comment">// Turning ideas into apps.</p>
                </div>
              </div>
              <div className="floating-icon icon-phone"><Smartphone size={23} /></div>
              <div className="floating-icon icon-code"><Code2 size={22} /></div>
              <div className="floating-icon icon-layers"><Layers3 size={21} /></div>
            </div>
            <div className="visual-caption"><span /> CRAFTING MOBILE EXPERIENCES</div>
          </div>
          <a className="scroll-cue" href="#about">SCROLL TO EXPLORE <span>↓</span></a>
        </section>

        <section className="section-wrap content-section" id="about">
          <SectionHeading eyebrow="01 / ABOUT ME" title="Engineering with purpose." />
          <div className="about-grid">
            <div className="about-lead">
              <span className="quote-mark">“</span>
              <h3>I enjoy turning complex problems into simple, thoughtful mobile experiences.</h3>
            </div>
            <div className="about-copy">
              <p>I'm a mobile application developer with experience building and supporting applications across iOS and Android. My background includes native iOS development and cross-platform development using React Native.</p>
              <p>I enjoy working on practical product features, integrating APIs, improving app quality and solving issues that make applications more reliable and easier to use.</p>
              <div className="stat-row">
                <div><strong>14<span>+</span></strong><small>Years in software</small></div>
                <div><strong>9</strong><small>Years iOS background</small></div>
                <div><strong>4</strong><small>Years React Native</small></div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-wrap content-section" id="skills">
          <SectionHeading eyebrow="02 / EXPERTISE" title="Tools of my trade." description="Technologies and tools I use to build, test and maintain mobile applications." />
          <div className="skill-layout">
            <div className="skill-feature">
              <div className="skill-feature-icon"><Zap size={24} /></div>
              <h3>Mobile-first<br />development.</h3>
              <p>From native foundations to cross-platform delivery, focused on quality and maintainability.</p>
            </div>
            <div className="skill-cloud">
              {skills.map((skill, index) => <span className="skill-chip" key={skill}><i>{String(index + 1).padStart(2, "0")}</i>{skill}</span>)}
            </div>
          </div>
        </section>

        <section className="section-wrap content-section" id="experience">
          <SectionHeading eyebrow="03 / CAREER" title="Where I've worked." description="A little about my professional journey and the work I've contributed to." />
          <div className="timeline">
            {experience.map((job) => (
              <article className="timeline-item" key={job.role}>
                <div className="timeline-period">{job.period}</div>
                <div className="timeline-marker"><span /></div>
                <div className="timeline-content">
                  <h3>{job.role}</h3><h4>{job.company}</h4>
                  <p>{job.description}</p>
                  <div className="tag-row">{job.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-wrap content-section" id="projects">
          <SectionHeading eyebrow="04 / SELECTED WORK" title="Things I've helped build." description="A selection of mobile application work and personal projects." />
          <div className="project-grid">
            {projects.map(project => (
              <article className="project-card" key={project.number}>
                <div className="project-top"><span>{project.number} / PROJECT</span><a href={project.link} aria-label={`Learn about ${project.name}`}><ArrowUpRight size={19} /></a></div>
                <div className="project-art"><div className="app-tile"><Smartphone size={36} /></div><div className="art-lines"><i /><i /><i /></div><span className="art-orbit" /></div>
                <p className="project-type">{project.type}</p>
                <h3>{project.name}</h3>
                <p className="project-description">{project.description}</p>
                <div className="tag-row">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <span className="eyebrow">05 / GET IN TOUCH</span>
            <h2>Have a mobile idea?<br /><span>Let's build it.</span></h2>
            <p>I'm open to discussing React Native opportunities, collaborations and interesting projects.</p>
            <a className="button button-primary" href={`mailto:${profile.email}`}>Start a conversation <ArrowUpRight size={17} /></a>
            <div className="contact-details">
              <a href={`mailto:${profile.email}`}><Mail size={16} /> {profile.email}</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn <ExternalLink size={13} /></a>
              <a href={profile.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub <ExternalLink size={13} /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="brand" href="#home">AD<span>.</span></a>
        <p>Designed & built with care.</p>
        <span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
      </footer>
    </div>
  );
}

export default App;