import { useState, type FormEvent } from "react";
import QuotationForm from "./components/QuotationForm"; 
import ContactForm from "./components/ContactForm";

type Service = {
  title: string;
  description: string;
  image: string;
  accent: string;
};

type Project = {
  title: string;
  category: string;
  description: string;
  image: string;
  tag: string;
};

const services: Service[] = [
  {
    title: "Web Development",
    description:
      "Responsive business websites, landing pages and online stores designed to help your business grow online.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=85",
    accent: "from-orange-500/20",
  },
  {
    title: "Custom Software",
    description:
      "Tailored software solutions that simplify daily operations, automate tasks and support business growth.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=85",
    accent: "from-violet-500/20",
  },
  {
    title: "Mobile Applications",
    description:
      "Useful mobile experiences that connect your business with customers wherever they are.",
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=900&q=85",
    accent: "from-sky-500/20",
  },
  {
    title: "POS & Business Systems",
    description:
      "Practical systems for managing sales, inventory and everyday business activities more efficiently.",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=85",
    accent: "from-emerald-500/20",
  },
];

const technologies = [
  "React",
  "TypeScript",
  "Java",
  "Spring Boot",
  "Node.js",
  "Express",
  "MongoDB",
  "MySQL",
  "Git",
  "REST APIs",
];

const approaches = [
  {
    title: "Agile Development",
    description:
      "We break projects into manageable stages, share progress regularly and adapt to changing requirements.",
    symbol: "↗",
  },
  {
    title: "Test-Driven Quality",
    description:
      "We test features throughout development to identify issues early and build reliable software.",
    symbol: "✓",
  },
  {
    title: "CI/CD & Delivery",
    description:
      "We aim to automate testing and deployment so updates can be delivered more consistently.",
    symbol: "∞",
  },
];

const projects: Project[] = [
  {
    title: "Business Website",
    category: "Web Development",
    description:
      "A modern online presence for a growing business, with clear services and contact options.",
    image:
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1000&q=85",
    tag: "Website Concept",
  },
  {
    title: "Business Dashboard",
    category: "Custom Software",
    description:
      "A dashboard concept for viewing business activity, records and useful performance information.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=85",
    tag: "Software Concept",
  },
  {
    title: "Mobile App Experience",
    category: "Mobile Applications",
    description:
      "A mobile-first concept focused on simple navigation and a smooth user experience.",
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1000&q=85",
    tag: "App Concept",
  },
];

const questions = [
  {
    question: "How long does a website project take?",
    answer:
      "The timeline depends on the size and features of the project. A simple website may take a few weeks, while a larger system can take longer. We will discuss the expected timeline before development begins.",
  },
  {
    question: "How much does custom software cost?",
    answer:
      "The cost depends on the features, complexity and time required. Share your requirements with us and we can discuss a suitable solution and quotation.",
  },
  {
    question: "Do you provide maintenance and support?",
    answer:
      "Maintenance and support can be discussed based on your project needs, including updates, bug fixes and improvements after launch.",
  },
  {
    question: "What technologies do you use?",
    answer:
      "Our planned technology stack includes React, TypeScript, Java, Spring Boot, Node.js and MongoDB. The final technologies depend on the project requirements.",
  },
  {
    question: "Can you help with an existing project?",
    answer:
      "Yes. You can contact us with details about your existing website or software and we can discuss the improvements or additional features you need.",
  },
  {
    question: "Do you provide UI/UX design?",
    answer:
      "We can help plan user-friendly layouts and interfaces as part of the website or software development process.",
  },
  {
    question: "Do you sign NDAs?",
    answer:
      "Confidentiality requirements can be discussed before sharing sensitive project information.",
  },
];

function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="service-card group">
      <div className="service-image">
        <img
          src={service.image}
          alt={service.title}
          loading="lazy"
        />
        <div
          className={`absolute inset-0 bg-gradient-to-br ${service.accent} to-transparent`}
        />
        <span className="service-arrow">↗</span>
      </div>

      <div className="p-6 md:p-7">
        <h3 className="text-xl font-semibold text-white md:text-2xl">
          {service.title}
        </h3>
        <p className="mt-3 leading-7 text-slate-400">
          {service.description}
        </p>
      </div>
    </article>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card group">
      <div className="project-image">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
        />
        <span className="project-tag">{project.tag}</span>
      </div>

      <div className="p-6">
        <p className="text-sm text-orange-400">
          {project.category}
        </p>
        <h3 className="mt-2 text-2xl font-semibold text-white">
          {project.title}
        </h3>
        <p className="mt-3 leading-7 text-slate-400">
          {project.description}
        </p>
      </div>
    </article>
  );
}

function App() {
  const [openQuestion, setOpenQuestion] = useState<number | null>(0);

  function handleQuotationSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    alert(
      "Thank you for your enquiry! The form is currently a demo. We will connect it to the LOQO backend and database next."
    );
  }

  return (
    <div className="min-h-screen overflow-hidden bg-[#0b0f19] text-white">
      {/* Navbar */}
      <header className="site-header">
        <nav className="nav-container">
          <a href="#home" className="logo">
            LOQO<span>.</span>
          </a>

          <div className="nav-links">
            <a href="#home">Home</a>
            <a href="#services">Services</a>
            <a href="#portfolio">Portfolio</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </div>

          <a href="#quotation" className="nav-cta">
            Start a Project <span>↗</span>
          </a>
        </nav>
      </header>

      <main>
        {/* Hero */}
        <section id="home" className="hero-section">
          <div className="hero-glow" />

          <div className="hero-content">
            <div className="hero-label">
              <span className="hero-label-dot" />
              SOFTWARE DEVELOPMENT & DIGITAL SOLUTIONS
            </div>

            <h1>
              Turning your ideas into
              <span className="hero-highlight">
                {" "}digital reality.
              </span>
            </h1>

            <p className="hero-description">
              We build modern websites and custom software
              that help businesses grow, work smarter and
              stand out in a digital world.
            </p>

            <div className="hero-buttons">
              <a href="#services" className="button-primary">
                Explore Our Services <span>↗</span>
              </a>
              <a href="#quotation" className="button-secondary">
                Let's Talk
              </a>
            </div>

            <div className="hero-note">
              <span>✦</span>
              Thoughtful design. Practical technology. Real solutions.
            </div>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />

            <div className="visual-glass">
              <div className="visual-top">
                <span className="visual-dot orange" />
                <span className="visual-dot purple" />
                <span className="visual-dot blue" />
                <span className="visual-window-title">
                  loqo / digital studio
                </span>
              </div>

              <div className="visual-code">
                <span className="code-purple">const</span>{" "}
                <span className="code-blue">ideas</span> ={" "}
                <span className="code-orange">"your vision"</span>;
                <br />
                <span className="code-purple">function</span>{" "}
                <span className="code-blue">buildSolution</span>() {"{"}
                <br />
                <span className="code-indent">
                  return <span className="code-green">digitalGrowth</span>;
                </span>
                <br />
                {"}"}
              </div>

              <div className="visual-bottom">
                <div>
                  <span className="visual-small-label">
                    YOUR NEXT IDEA
                  </span>
                  <strong>Starts here.</strong>
                </div>
                <div className="visual-spark">✦</div>
              </div>
            </div>

            <div className="floating-chip chip-top">
              <span>✦</span> Creative ideas
            </div>
            <div className="floating-chip chip-bottom">
              <span>⌘</span> Built with purpose
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="section-container">
          <div className="section-heading">
            <p className="section-eyebrow">OUR SERVICES</p>

            <h2 className="section-title">
              Digital solutions for real-world problems.
            </h2>

            <p className="section-description">
              From a simple business website to a complete
              software system, we help turn your ideas into
              useful digital products.
            </p>
          </div>

          <div className="services-grid">
            {services.map((service) => (
              <ServiceCard
                key={service.title}
                service={service}
              />
            ))}
          </div>
        </section>

        {/* Technologies */}
        <section id="about" className="technology-section">
          <div className="section-container">
            <div className="section-heading centered">
              <p className="section-eyebrow">OUR TECHNOLOGY</p>

              <h2 className="section-title">
                Technologies we use.
              </h2>

              <p className="section-description">
                We choose practical, modern tools to build
                maintainable and scalable digital solutions.
              </p>
            </div>

            <div className="technology-panel">
              <div className="technology-intro">
                <div className="technology-symbol">⌘</div>
                <div>
                  <h3>Built with the right tools.</h3>
                  <p>
                    The technology behind a solution matters.
                    We select tools based on your goals,
                    project requirements and future growth.
                  </p>
                </div>
              </div>

              <div className="technology-list">
                {technologies.map((technology) => (
                  <span
                    className="technology-pill"
                    key={technology}
                  >
                    <span className="technology-pill-dot" />
                    {technology}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Development approach */}
        <section className="section-container">
          <div className="section-heading">
            <p className="section-eyebrow">HOW WE WORK</p>

            <h2 className="section-title">
              Our development approach.
            </h2>

            <p className="section-description">
              We follow structured development practices
              to keep projects organized, tested and focused
              on delivering useful results.
            </p>
          </div>

          <div className="approach-grid">
            {approaches.map((approach) => (
              <article
                className="approach-card"
                key={approach.title}
              >
                <div className="approach-symbol">
                  {approach.symbol}
                </div>

                <h3>{approach.title}</h3>

                <p>{approach.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Portfolio */}
        <section id="portfolio" className="portfolio-section">
          <div className="section-container">
            <div className="section-heading">
              <p className="section-eyebrow">SELECTED CONCEPTS</p>

              <h2 className="section-title">
                Ideas made visual.
              </h2>

              <p className="section-description">
                Explore the types of digital experiences
                we aim to create. These are concept examples,
                not completed client projects.
              </p>
            </div>

            <div className="projects-grid">
              {projects.map((project) => (
                <ProjectCard
                  key={project.title}
                  project={project}
                />
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section-container faq-section">
          <div className="faq-layout">
            <div className="section-heading">
              <p className="section-eyebrow">GOT QUESTIONS?</p>

              <h2 className="section-title">
                A few things you might want to know.
              </h2>

              <p className="section-description">
                Have another question? Send us a message
                and tell us what you're planning to build.
              </p>

              <a href="#contact" className="text-link">
                Contact our team <span>↗</span>
              </a>
            </div>

            <div className="faq-list">
              {questions.map((item, index) => (
                <div className="faq-item" key={item.question}>
                  <button
                    className="faq-question"
                    onClick={() =>
                      setOpenQuestion(
                        openQuestion === index ? null : index
                      )
                    }
                    aria-expanded={openQuestion === index}
                  >
                    <span>{item.question}</span>
                    <span className="faq-toggle">
                      {openQuestion === index ? "−" : "+"}
                    </span>
                  </button>

                  {openQuestion === index && (
                    <p className="faq-answer">{item.answer}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Quotation form */}
        <section id="quotation" className="quotation-section">
          <div className="section-container">
            <div className="quotation-heading">
              <p className="section-eyebrow">LET'S WORK TOGETHER</p>

              <h2 className="section-title">
                Have a project in mind?
              </h2>

              <p className="section-description">
                Tell us a little about your idea. We'll use
                the details to understand what you're looking
                for and discuss the next steps.
              </p>
            </div>

            <form
              className="quotation-form"
              onSubmit={handleQuotationSubmit}
            >
              <div className="form-grid">
                <label className="form-field">
                  <span>Name <b>*</b></span>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your full name"
                    required
                  />
                </label>

                <label className="form-field">
                  <span>Email <b>*</b></span>
                  <input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    required
                  />
                </label>

                <label className="form-field">
                  <span>Phone</span>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+94 XX XXX XXXX"
                  />
                </label>

                <label className="form-field">
                  <span>Project Type <b>*</b></span>
                  <select name="projectType" required defaultValue="">
                    <option value="" disabled>
                      Select project type
                    </option>
                    <option>Web Development</option>
                    <option>Custom Software</option>
                    <option>Mobile Applications</option>
                    <option>POS & Business Systems</option>
                    <option>UI/UX Design</option>
                    <option>Other</option>
                  </select>
                </label>

                <label className="form-field full-width">
                  <span>Budget Range</span>
                  <select name="budget" defaultValue="">
                    <option value="">
                      Select budget range (optional)
                    </option>
                    <option>Under LKR 50,000</option>
                    <option>LKR 50,000 - 150,000</option>
                    <option>LKR 150,000 - 500,000</option>
                    <option>Above LKR 500,000</option>
                    <option>Not sure yet</option>
                  </select>
                </label>

                <label className="form-field full-width">
                  <span>Project Details <b>*</b></span>
                  <textarea
                    name="details"
                    rows={6}
                    placeholder="Describe your project requirements, timeline, and any specific features you need..."
                    required
                  />
                </label>
              </div>

              <button type="submit" className="button-primary form-submit">
                Request Quotation <span>↗</span>
              </button>

              <p className="form-note">
                Your project details will help us understand
                your requirements before we get in touch.
              </p>
            </form>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="contact-section">
          <div className="section-container contact-inner">
            <div>
              <p className="section-eyebrow">GET IN TOUCH</p>
              <h2 className="section-title">
                Let's build something meaningful.
              </h2>
              <p className="section-description">
                Have a question or an idea? We'd love to
                hear what you're working on.
              </p>
            </div>

            <a
              href="#quotation"
              className="button-primary"
            >
              Tell Us About Your Project <span>↗</span>
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="section-container footer-main">
          <div className="footer-brand">
            <a href="#home" className="logo">
              LOQO<span>.</span>
            </a>
            <p>
              Turning ideas into digital solutions.
              We create useful digital experiences
              for businesses and people.
            </p>
          </div>

          <div className="footer-column">
            <h4>Explore</h4>
            <a href="#home">Home</a>
            <a href="#services">Services</a>
            <a href="#portfolio">Portfolio</a>
            <a href="#about">Technologies</a>
          </div>

          <div className="footer-column">
            <h4>Services</h4>
            <a href="#services">Web Development</a>
            <a href="#services">Custom Software</a>
            <a href="#services">Mobile Applications</a>
            <a href="#services">Business Systems</a>
          </div>

          <div className="footer-column">
            <h4>Start a Project</h4>
            <p>Have an idea? Let's discuss it.</p>
            <a href="#quotation" className="footer-link">
              Request a quotation ↗
            </a>
          </div>
        </div>

        <div className="section-container footer-bottom">
          <p>© {new Date().getFullYear()} LOQO. All rights reserved.</p>
          <p>Designed with purpose. Built with care.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
