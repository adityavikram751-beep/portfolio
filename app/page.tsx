import Image from "next/image";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/Reveal";
import { ThemeToggle } from "@/components/ThemeToggle";

const skills = [
  "Next.js",
  "React.js",
  "TypeScript",
  "Redux Toolkit",
  "Tailwind CSS",
  "Node.js",
  "RESTful APIs",
  "SEO",
  "Performance",
  "Responsive UI",
];

const metrics = [
  { figure: "200+", label: "APIs orchestrated" },
  { figure: "8+", label: "ERP modules" },
  { figure: "25%", label: "Faster load time" },
];

const projects = [
  {
    title: "Skavo ERP",
    description: "Enterprise-grade ERP experience across CRM, HRMS, Finance and Inventory.",
    stack: "NEXT.JS / REDUX / RBAC",
  },
  {
    title: "IFBB E-Learning",
    description: "Course platform with Razorpay enrolment and automatic certificate generation.",
    stack: "NEXT.JS / RAZORPAY / AXIOS",
  },
  {
    title: "Ayodhyawale.com",
    description: "Travel booking and e-commerce platform designed for discovery and SEO.",
    stack: "SSR / SEO / COMMERCE",
  },
];

const footerSkills = [
  "JavaScript (ES6+)",
  "TypeScript",
  "Next.js",
  "React Hooks",
  "Redux Toolkit",
  "Tailwind CSS",
  "Node.js",
  "Express.js",
  "REST APIs",
  "Git & GitHub",
  "MySQL",
  "Agile",
];

export default function Home() {
  return (
    <div className="landing-shell">
      <div className="aurora aurora-purple" />
      <div className="aurora aurora-orange" />
      <div className="aurora aurora-cyan" />

      <header className="site-header">
        <nav className="container nav" aria-label="Portfolio header">
          <a className="brand" href="#" aria-label="Nandini Tiwari home">
            <span className="brand-orb" />
            Nandini<span>.</span>
          </a>
          <div className="header-status">
            <span />
            Available for opportunities
          </div>
          <div className="header-actions">
            <ThemeToggle />
            <a
              className="icon-link"
              href="https://www.linkedin.com/in/nandini-tiwari-247667231"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6.3 8.4H2.9V21h3.4V8.4ZM4.6 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM21 13.8c0-3.8-2-5.8-4.8-5.8-2.2 0-3.2 1.2-3.8 2.1V8.4H9V21h3.4v-7c0-1.8.4-3.6 2.7-3.6 2.3 0 2.4 2.1 2.4 3.7V21H21v-7.2Z" />
              </svg>
            </a>
            <a
              className="icon-link"
              href="https://github.com/Diplomativend00"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 .9a11.2 11.2 0 0 0-3.5 21.9c.6.1.8-.3.8-.6v-2.1c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.4 1 .1-.8.4-1.3.8-1.6-2.6-.3-5.3-1.3-5.3-5.6 0-1.2.4-2.2 1.2-3-.1-.3-.5-1.5.1-3 0 0 1-.3 3.1 1.2a10.8 10.8 0 0 1 5.7 0C17.1 4.9 18 5.2 18 5.2c.6 1.5.2 2.7.1 3 .8.8 1.2 1.8 1.2 3 0 4.3-2.7 5.3-5.3 5.6.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.2 11.2 0 0 0 12 .9Z" />
              </svg>
            </a>
            {/* Nav Resume — desktop pe dikhega, mobile pe hide */}
            <a className="resume-link resume-nav" href="/resume.pdf" download>
              Resume
            </a>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero container">
          <Reveal className="hero-content">
            <p className="hero-kicker">
              <span />
              Front-End Developer
            </p>
            <h1>
              Digital products
              <span className="gradient-title"> with color, clarity</span>
              <br className="desktop-only" /> and performance.
            </h1>
            <p className="hero-lead">
              Hi, I&apos;m <strong>Nandini Tiwari</strong>. I design and build
              expressive web experiences with Next.js, React, Redux and
              TypeScript for products that need to scale beautifully.
            </p>
            <div className="hero-buttons">
              <a className="action-primary" href="#enquiry">
                Start a project
                <span aria-hidden="true">+</span>
              </a>
              {/* Hero Resume — mobile pe dikhega, desktop pe hide */}
              <a className="resume-link resume-hero" href="/resume.pdf" download>
                Resume
              </a>
            </div>
          </Reveal>

          <Reveal className="hero-visual" delay={110}>
            <div className="image-halo" />
            <div className="profile-card">
              <Image
                src="/profile-professional.png"
                fill
                priority
                sizes="(max-width: 950px) 82vw, 430px"
                alt="Professional portrait of Nandini Tiwari"
                className="profile-image"
              />
              <div className="profile-caption">
                <strong>Nandini Tiwari</strong>
                <span>Pratapgarh, India</span>
              </div>
            </div>
            <div className="floating-chip chip-react">React.js</div>
            <div className="floating-chip chip-next">Next.js</div>
            <div className="floating-chip chip-ui">UI / UX</div>
          </Reveal>
        </section>

        <Reveal className="metrics container">
          {metrics.map((metric) => (
            <article className="metric" key={metric.label}>
              <strong>{metric.figure}</strong>
              <span>{metric.label}</span>
            </article>
          ))}
          <article className="metric metric-copy">
            Enterprise apps, modern commerce and learning platforms.
          </article>
        </Reveal>

        <section className="marquee" aria-label="Core skills">
          <div className="marquee-track">
            {[...skills, ...skills].map((skill, index) => (
              <span key={`${skill}-${index}`}>
                {skill}
                <i />
              </span>
            ))}
          </div>
        </section>
      </main>

      <footer className="mega-footer">
        <div className="container footer-intro">
          <Reveal>
            <p className="footer-label">Portfolio Snapshot</p>
            <h2>
              Ideas into interfaces.
              <br /> Interfaces into impact.
            </h2>
          </Reveal>
          <Reveal className="footer-about" delay={80}>
            I build responsive, scalable applications and data-rich workflows,
            from enterprise ERP panels to polished consumer platforms.
          </Reveal>
        </div>

        <div className="container footer-grid">
          <Reveal className="footer-panel projects-panel">
            <p className="panel-title">Selected Projects</p>
            {projects.map((project) => (
              <article className="footer-project" key={project.title}>
                <span>{project.stack}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </article>
            ))}
          </Reveal>

          <Reveal className="footer-panel skills-panel" delay={90}>
            <p className="panel-title">Skills & Tools</p>
            <div className="footer-tags">
              {footerSkills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
            <div className="career">
              <p className="panel-title">Experience & Education</p>
              <strong>Lead Web Developer</strong>
              <span>Skavo ERP, Qurilo Solutions</span>
              <strong>Front-End Developer</strong>
              <span>Hindustan Aeronautics Limited</span>
              <strong>B.Tech, Computer Science - CGPA 9.0</strong>
              <span>Dr. A.P.J. Abdul Kalam Technical University</span>
            </div>
          </Reveal>

          <Reveal className="footer-panel enquiry-panel" delay={160}>
            <p className="panel-title" id="enquiry">Send An Enquiry</p>
            <h3>Let&apos;s create something memorable.</h3>
            <ContactForm />
          </Reveal>
        </div>

        <div className="container footer-bottom">
          <div>
            <strong>Nandini Tiwari</strong>
            <p>Front-End Developer | Next.js & React</p>
          </div>
          <div className="footer-links">
            <a href="mailto:adityavikram751@gmail.com">adityavikram751@gmail.com</a>
            <a href="tel:+919666041350">+91 96660 41350</a>
            <a href="/resume.pdf" download>Download Resume</a>
          </div>
        </div>
      </footer>
    </div>
  );
}