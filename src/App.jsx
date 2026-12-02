import { useEffect, useMemo, useState } from 'react';

const ASSET = (name) => `${import.meta.env.BASE_URL}images/${name}`;

const icons = {
  arrow: <><path d="M7 17 17 7M7 7h10v10" /></>,
  right: <><path d="M5 12h14M12 5l7 7-7 7" /></>,
  down: <><path d="M12 5v14M19 12l-7 7-7-7" /></>,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></>,
  moon: <><path d="M20.8 13A8.5 8.5 0 0 1 11 3.2 8.5 8.5 0 1 0 20.8 13Z" /></>,
  menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
  close: <><path d="m18 6-12 12M6 6l12 12" /></>,
  github: <><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.7c3 0 6.1-1.5 6.1-6.6a5.1 5.1 0 0 0-1.4-3.5 4.7 4.7 0 0 0-.1-3.5s-1.1-.4-3.7 1.4a12.8 12.8 0 0 0-6.7 0C6.7 1.4 5.6 1.8 5.6 1.8a4.7 4.7 0 0 0-.1 3.5 5.1 5.1 0 0 0-1.4 3.5c0 5.1 3.1 6.6 6.1 6.6a3.4 3.4 0 0 0-.9 2.7V22" /></>,
  linkedin: <><path d="M4 9v11M4 4v.01M9 20v-7a4 4 0 0 1 8 0v7M9 9v11" /><rect x="2" y="2" width="20" height="20" rx="4" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  message: <><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5 9 9 0 0 1-4-.9L3 21l1.9-5.5a9 9 0 0 1-.9-4A8.5 8.5 0 0 1 12.5 3h.5a8.5 8.5 0 0 1 8 8v.5Z" /></>,
  pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  sparkle: <><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" /><path d="m19 16 .9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9L19 16ZM5 2l.7 1.3L7 4l-1.3.7L5 6l-.7-1.3L3 4l1.3-.7L5 2Z" /></>,
  external: <><path d="M14 3h7v7M10 14 21 3" /><path d="M19 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6" /></>,
  code: <><path d="m8 17-5-5 5-5m8 10 5-5-5-5m-2-7-4 14" /></>,
  layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5M3 16l9 5 9-5" /></>,
  heart: <><path d="M20.8 8.7c0 4.2-8.8 10.3-8.8 10.3S3.2 12.9 3.2 8.7A4.7 4.7 0 0 1 12 6.1a4.7 4.7 0 0 1 8.8 2.6Z" /></>,
  pencil: <><path d="m15 5 4 4M4 20l4.5-1 10-10a2.1 2.1 0 0 0-3-3l-10 10L4 20Z" /><path d="M13 7 17 11" /></>,
  bag: <><path d="M5 8h14l1 13H4L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></>,
  eye: <><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" /><circle cx="12" cy="12" r="2.5" /></>,
  users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
};

function Icon({ name, size = 18, className = '' }) {
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[name] || icons.sparkle}</svg>;
}

const clientProjects = [
  {
    id: 'fillit', name: 'Fillit Vitamins', type: 'Wellness & supplements', image: 'fillit-home.webp',
    images: ['fillit-home.webp', 'fillit-product.webp'], role: 'Solo developer',
    summary: 'A complete Shopify storefront implementation built around reusable Liquid sections and product-specific content.',
    contribution: 'I independently developed the storefront. A key part of the work was making product-page sections flexible: each product could display its own content through Shopify metafields and metaobjects, while the same section structures could also be reused with static content on the homepage.',
    highlights: ['Developed reusable Shopify Liquid sections', 'Configured product-specific content with metafields and metaobjects', 'Reused section structures for both dynamic product content and static homepage content', 'Implemented homepage, product, collection, login, contact and other page templates', 'Translated the supplied Figma layouts into responsive storefront experiences'],
    stack: ['Shopify Liquid', 'Metafields', 'Metaobjects', 'JavaScript', 'CSS'],
    website: 'https://fillitvitamins.com/', featured: true,
  },
  {
    id: 'jonathan', name: 'Jonathan Y', type: 'Furniture & home decor', image: 'jonathan-y.webp',
    images: ['jonathan-y.webp'], role: 'Collaborative project',
    summary: 'A furniture and home-decor storefront presented as part of my collaborative Shopify client work.',
    contribution: 'I worked with a team on Shopify storefront development. This project is included as a live client-work reference; my contributions across the group of collaborative stores included product experiences and reusable storefront components.',
    highlights: ['Collaborative Shopify storefront development', 'Product-page and storefront component work across client projects', 'Reusable frontend implementation'],
    stack: ['Shopify', 'Liquid', 'JavaScript', 'CSS'], website: 'https://jonathany.com/',
  },
  {
    id: 'happimess', name: 'Happimess', type: 'Home & cleaning', image: 'happimess.webp',
    images: ['happimess.webp'], role: 'Collaborative project',
    summary: 'A home, organization and cleaning storefront included in my Shopify client-work experience.',
    contribution: 'I contributed as part of a team rather than developing the entire website independently. The project represents the kind of reusable Shopify storefront work I have handled across client stores.',
    highlights: ['Collaborative Shopify development', 'Reusable storefront and product components across client work', 'Responsive frontend implementation'],
    stack: ['Shopify', 'Liquid', 'JavaScript', 'CSS'], website: 'https://happimess.com/',
  },
  {
    id: 'eyely', name: 'Eyely', type: 'Home furnishings', image: 'eyely.webp',
    images: ['eyely.webp'], role: 'Collaborative project',
    summary: 'A home-furnishings storefront included in my collaborative Shopify development experience.',
    contribution: 'I worked with a team on the storefront. The image shown is a visual reference to the live project; my broader client contributions include product media, variant interactions, cart drawers, product cards and collection experiences.',
    highlights: ['Collaborative Shopify storefront work', 'Frontend implementation across shared client projects', 'Responsive storefront components'],
    stack: ['Shopify', 'Liquid', 'JavaScript', 'CSS'], website: 'https://www.eyely.com/',
  },
  {
    id: 'licker', name: 'The Licker Store', type: 'Pet products', image: 'licker-store.webp',
    images: ['licker-store.webp'], role: 'Collaborative project',
    summary: 'An early Shopify client project in the pet-products space.',
    contribution: 'This was the first website I worked on. I contributed as part of a team, gaining practical experience with Shopify storefront development and reusable frontend components.',
    highlights: ['Early collaborative Shopify project', 'Practical storefront development experience', 'Reusable frontend component work across client stores'],
    stack: ['Shopify', 'Liquid', 'JavaScript', 'CSS'], website: 'https://thelickerstore.com/',
  },
  {
    id: 'gshot', name: 'GShot', type: 'Beauty & skincare', image: 'gshot.webp',
    images: ['gshot.webp'], role: 'Collaborative project',
    summary: 'A Hebrew-language storefront included in my collaborative Shopify client work.',
    contribution: 'I worked with a team on this Shopify project. The supplied screenshot shows its right-to-left storefront presentation; this entry is a visual reference to the website, not a claim that I designed the brand or independently built the entire store.',
    highlights: ['Collaborative Shopify development', 'Experience working with an RTL storefront context', 'Frontend implementation as part of a team'],
    stack: ['Shopify', 'Liquid', 'JavaScript', 'CSS'], website: 'http://gshot.co.il/',
  },
];

const experiments = [
  {
    name: 'Shopify Discount Preview', status: 'Prototype', type: 'Shopify experiment',
    description: 'A custom Shopify experiment that surfaces automatically applied discounts on product cards and product pages, so shoppers can see a discounted price before adding an item to the cart.',
    tags: ['Shopify', 'JavaScript', 'Discounts'],
    icon: 'bag',
  },
  {
    name: 'TradingView-style Interface', status: 'In progress', type: 'Frontend exploration',
    description: 'A charting-interface demo exploring the structure, interactions and visual behavior of a familiar trading platform interface. Built as an ongoing learning and implementation experiment.',
    tags: ['React', 'React Router', 'AI-assisted development'],
    icon: 'layers',
  },
];

const skillGroups = [
  { title: 'Shopify development', items: ['Liquid', 'Theme architecture', 'Metafields & metaobjects', 'Shopify Admin API', 'Shopify CLI', 'Shopify Functions'] },
  { title: 'Frontend', items: ['JavaScript', 'HTML & CSS', 'Tailwind CSS', 'Responsive UI', 'CSS animations', 'Dynamic interactions'] },
  { title: 'Libraries & tools', items: ['Swiper', 'Slick', 'Judge.me', 'Loox', 'Okendo', 'Yotpo', 'Visually I/O'] },
  { title: 'Exploring', items: ['React', 'React Router', 'Node.js', 'Express.js', 'AI-assisted workflows'] },
];

function useReveal(refreshKey) {
  useEffect(() => {
    const nodes = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      nodes.forEach((node) => node.classList.add('is-visible'));
      return undefined;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [refreshKey]);
}

function SectionHeading({ eyebrow, title, description, number }) {
  return (
    <div className="section-heading" data-reveal>
      <div className="section-heading-top">
        <span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span>
        {number && <span className="section-number">{number}</span>}
      </div>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function ProjectCard({ project, onClick, index = 0 }) {
  return (
    <button className={`project-card ${project.featured ? 'project-card-featured' : ''}`} onClick={() => onClick(project)} data-reveal style={{ '--reveal-delay': `${Math.min(index * 70, 350)}ms` }}>
      <span className="project-image-wrap">
        <img src={ASSET(project.image)} alt={`${project.name} storefront screenshot`} loading="lazy" />
        <span className="project-image-overlay"><span>View case study <Icon name="arrow" size={17} /></span></span>
        {project.featured && <span className="project-featured-label"><Icon name="sparkle" size={13} /> Featured case study</span>}
      </span>
      <span className="project-card-copy">
        <span className="project-card-topline"><span>{project.type}</span><Icon name="arrow" size={17} /></span>
        <strong>{project.name}</strong>
        <span className="project-card-summary">{project.summary}</span>
      </span>
    </button>
  );
}

function ProjectModal({ project, onClose }) {
  const [activeImage, setActiveImage] = useState(0);
  useEffect(() => {
    if (!project) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event) => { if (event.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);
  useEffect(() => setActiveImage(0), [project]);
  if (!project) return null;
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
        <div className="modal-topbar">
          <span className="modal-kicker"><span className="eyebrow-dot" />PROJECT / CASE STUDY</span>
          <button className="icon-button modal-close" onClick={onClose} aria-label="Close project details"><Icon name="close" size={19} /></button>
        </div>
        <div className="modal-content">
          <div className="modal-heading-row">
            <div>
              <span className="modal-category">{project.type}</span>
              <h2 id="project-modal-title">{project.name}<span className="title-period">.</span></h2>
              <p className="modal-role">{project.role}</p>
            </div>
            <a className="button button-dark modal-live-link" href={project.website} target="_blank" rel="noreferrer">Visit live site <Icon name="external" size={16} /></a>
          </div>
          <p className="modal-intro">{project.contribution}</p>
          <div className="modal-gallery">
            <div className="modal-main-image">
              <img src={ASSET(project.images[activeImage])} alt={`${project.name} screenshot ${activeImage + 1}`} />
              <span className="image-count">0{activeImage + 1} / 0{project.images.length}</span>
            </div>
            {project.images.length > 1 && <div className="modal-thumbnails">{project.images.map((image, index) => <button className={activeImage === index ? 'thumb active' : 'thumb'} key={image} onClick={() => setActiveImage(index)} aria-label={`Show screenshot ${index + 1}`}><img src={ASSET(image)} alt="" /></button>)}</div>}
          </div>
          <div className="modal-details-grid">
            <div className="modal-details-main">
              <span className="eyebrow"><span className="eyebrow-dot" />WHAT I WORKED ON</span>
              <h3>Implementation notes</h3>
              <ul className="highlight-list">{project.highlights.map((item) => <li key={item}><span className="list-check"><Icon name="right" size={13} /></span>{item}</li>)}</ul>
            </div>
            <aside className="modal-stack-card">
              <span className="eyebrow"><span className="eyebrow-dot" />TOOLKIT</span>
              <div className="tag-list">{project.stack.map((item) => <span className="skill-tag" key={item}>{item}</span>)}</div>
              <div className="modal-project-note"><Icon name="sparkle" size={17} /><span>{project.featured ? 'Independently developed storefront.' : 'Collaborative client project. Contributions are described at the portfolio level where feature-by-feature attribution is not confirmed.'}</span></div>
            </aside>
          </div>
          <div className="modal-footer"><span>Thanks for taking a closer look.</span><button className="text-link" onClick={onClose}>Back to all work <Icon name="right" size={16} /></button></div>
        </div>
      </section>
    </div>
  );
}

function App() {
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('nayan-theme') || 'light'; } catch { return 'light'; }
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [workFilter, setWorkFilter] = useState('All work');
  useReveal(workFilter);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('nayan-theme', theme); } catch { /* Storage can be unavailable in private contexts. */ }
  }, [theme]);

  const visibleProjects = useMemo(() => {
    if (workFilter === 'Featured') return clientProjects.filter((project) => project.featured);
    if (workFilter === 'Client work') return clientProjects.filter((project) => !project.featured);
    return clientProjects;
  }, [workFilter]);

  const closeModal = () => setActiveProject(null);
  const scrollToWork = () => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <div className="site-shell">
      <div className="announcement-strip"><span className="announcement-sparkle"><Icon name="sparkle" size={13} /></span>Currently working at Biterscode · Open to selected freelance projects<span className="announcement-dot" /></div>
      <header className="site-header">
        <a className="brand-mark" href="#home" aria-label="Nayan Shiyal home"><span className="brand-symbol">N<span>.</span></span><span className="brand-name">nayan shiyal</span></a>
        <nav className="nav-links" aria-label="Main navigation">
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a><a href="#expertise" onClick={() => setMenuOpen(false)}>Expertise</a><a href="#work" onClick={() => setMenuOpen(false)}>Work <span className="nav-count">06</span></a><a href="#journey" onClick={() => setMenuOpen(false)}>Journey</a>
        </nav>
        <div className="header-actions">
          <button className="theme-toggle icon-button" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}><Icon name={theme === 'light' ? 'moon' : 'sun'} size={18} /></button>
          <a href="#contact" className="header-contact">Let's talk <Icon name="arrow" size={15} /></a>
          <button className="menu-toggle icon-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}><Icon name={menuOpen ? 'close' : 'menu'} size={20} /></button>
        </div>
      </header>
      {menuOpen && <nav className="mobile-nav" aria-label="Mobile navigation"><a href="#about" onClick={() => setMenuOpen(false)}>About <Icon name="right" /></a><a href="#expertise" onClick={() => setMenuOpen(false)}>Expertise <Icon name="right" /></a><a href="#work" onClick={() => setMenuOpen(false)}>Selected work <Icon name="right" /></a><a href="#journey" onClick={() => setMenuOpen(false)}>Journey <Icon name="right" /></a><a href="#contact" onClick={() => setMenuOpen(false)}>Contact <Icon name="right" /></a></nav>}

      <main>
        <section className="hero-section section-wrap" id="home">
          <div className="hero-copy" data-reveal>
            <div className="availability-pill"><span className="availability-pulse" />Available for selected freelance work</div>
            <p className="hero-pretitle">HEY, I'M NAYAN <span className="wave">✳</span></p>
            <h1>Thoughtful<br /><span className="hero-outline">storefronts.</span><br />Crafted with <span className="hero-script">code.</span></h1>
            <p className="hero-description">I'm a Shopify & frontend developer who turns visual ideas into considered, functional digital experiences.</p>
            <div className="hero-actions"><button className="button button-primary" onClick={scrollToWork}>Explore my work <Icon name="arrow" size={16} /></button><a className="button button-quiet" href="mailto:hikup2005@gmail.com">Start a conversation <Icon name="right" size={16} /></a></div>
            <div className="hero-meta"><span><Icon name="pin" size={15} /> Surat, Gujarat, India</span><span className="hero-meta-divider" /><span>Shopify · Frontend · Creative thinking</span></div>
          </div>
          <div className="hero-visual" data-reveal>
            <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
            <div className="hero-art-frame"><img src={ASSET('hero-illustration.webp')} alt="Illustration of a creative developer at a desk with a laptop, sketchbook and floating interface panels" fetchPriority="high" /></div>
            <div className="float-note note-code"><span className="float-note-icon purple-icon"><Icon name="code" size={17} /></span><span><strong>Build with purpose</strong><small>Thoughtful details matter</small></span></div>
            <div className="float-note note-design"><span className="float-note-icon lime-icon"><Icon name="pencil" size={17} /></span><span><strong>Think visually</strong><small>Design meets development</small></span></div>
            <div className="hero-sticker"><span>CURIOUS<br />BY NATURE</span><Icon name="sparkle" size={20} /></div>
            <div className="hero-visual-caption"><span>01 / THE CREATIVE PROCESS</span><span>Observe · Imagine · Build</span></div>
          </div>
          <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><span className="scroll-line" /></a>
        </section>

        <section className="intro-band">
          <div className="intro-band-inner" data-reveal><span className="intro-star">✳</span><p>I care about the <em>details</em> people notice — and the thoughtful decisions they never have to.</p><span className="intro-band-index">A QUALITY-FIRST APPROACH</span></div>
        </section>

        <section className="content-section section-wrap about-section" id="about">
          <SectionHeading eyebrow="A LITTLE ABOUT ME" title={<>A creative eye.<br /><span className="heading-muted">A developer's mindset.</span></>} number="02" />
          <div className="about-grid">
            <div className="about-lead" data-reveal><p className="large-copy">I found my way into frontend development through a love of <span className="text-highlight">painting, drawing and visual design.</span></p><p>Layouts, motion and the small details that make an interface feel right are what keep me curious. That creative interest led me to Shopify, where I get to bring visual ideas to life through practical storefront experiences.</p><p>I enjoy studying how a website works, understanding the behavior behind each interaction, and turning those observations into clear implementation notes and thoughtful code.</p></div>
            <div className="about-side" data-reveal>
              <div className="about-principle"><span className="principle-number">01</span><div><strong>Observe before building</strong><p>Understand the design, behavior and details before choosing an implementation.</p></div><Icon name="eye" size={21} /></div>
              <div className="about-principle"><span className="principle-number">02</span><div><strong>Make it reusable</strong><p>Build flexible sections and understandable settings that are easier to manage.</p></div><Icon name="layers" size={21} /></div>
              <div className="about-principle"><span className="principle-number">03</span><div><strong>Finish with care</strong><p>Prioritize reliable behavior and a polished result over rushing out partial work.</p></div><Icon name="heart" size={21} /></div>
              <div className="about-hobbies"><span className="eyebrow"><span className="eyebrow-dot" />OUTSIDE THE EDITOR</span><div className="hobby-pills"><span>Painting & drawing</span><span>Anime & movies</span><span>Nature walks</span><span>Games with kids</span><span>Farming dreams</span></div></div>
            </div>
          </div>
        </section>

        <section className="content-section skills-section" id="expertise">
          <div className="section-wrap">
            <SectionHeading eyebrow="WHAT I BRING TO THE TABLE" title={<>My kind of <span className="heading-muted">toolkit.</span></>} description="A practical set of tools for building flexible Shopify storefronts and expressive frontend interfaces." number="03" />
            <div className="skills-grid">
              {skillGroups.map((group, index) => <article className="skill-card" data-reveal key={group.title} style={{ '--reveal-delay': `${index * 80}ms` }}><div className="skill-card-top"><span className="skill-index">0{index + 1}</span><span className="skill-card-icon"><Icon name={['bag', 'code', 'layers', 'sparkle'][index]} size={20} /></span></div><h3>{group.title}</h3><div className="tag-list">{group.items.map((item) => <span className="skill-tag" key={item}>{item}</span>)}</div></article>)}
            </div>
            <div className="integration-note" data-reveal><div className="integration-symbol"><Icon name="sparkle" size={21} /></div><p><strong>AI is part of my workflow, not a substitute for thinking.</strong> I use AI tools with clear references, detailed instructions and careful review to explore ideas and accelerate implementation.</p></div>
          </div>
        </section>

        <section className="content-section work-section section-wrap" id="work">
          <SectionHeading eyebrow="SELECTED WORK" title={<>A few things I've <span className="heading-muted">helped build.</span></>} description="A mix of independent storefront development and collaborative client projects. Open a project to explore the screenshots and implementation notes." number="04" />
          <div className="work-toolbar" data-reveal><div className="work-count"><span className="work-count-number">06</span><span>CLIENT STOREFRONTS</span></div><div className="filter-tabs" role="group" aria-label="Filter projects">{['All work', 'Featured', 'Client work'].map((filter) => <button key={filter} className={workFilter === filter ? 'filter-tab active' : 'filter-tab'} onClick={() => setWorkFilter(filter)}>{filter}</button>)}</div></div>
          <div className="projects-grid">{visibleProjects.map((project, index) => <ProjectCard key={project.id} project={project} onClick={setActiveProject} index={index} />)}</div>
          <div className="collaboration-note" data-reveal><span className="collab-icon"><Icon name="users" size={18} /></span><p><strong>Good work is often shared work.</strong> Except for Fillit Vitamins, these client websites were developed collaboratively. I don't claim full ownership of stores where I worked as part of a team.</p></div>
          <div className="contribution-strip" data-reveal><span className="eyebrow"><span className="eyebrow-dot" />ACROSS COLLABORATIVE CLIENT PROJECTS</span><div className="contribution-items"><span>Product media galleries</span><span>Variant-driven media</span><span>Product information</span><span>Cart drawers</span><span>Product cards</span><span>Collection filters</span><span>Headers & navigation</span><span>Recently viewed & recommendations</span><span>Wishlist experiences</span></div></div>
        </section>

        <section className="content-section lab-section">
          <div className="section-wrap">
            <SectionHeading eyebrow="THE CREATIVE CORNER" title={<>Things I build <span className="heading-muted">to explore.</span></>} description="Experiments, prototypes and learning projects that help me understand new patterns and solve interesting problems." number="05" />
            <div className="experiments-grid">{experiments.map((experiment, index) => <article className="experiment-card" data-reveal key={experiment.name} style={{ '--reveal-delay': `${index * 100}ms` }}><div className="experiment-top"><span className="experiment-icon"><Icon name={experiment.icon} size={24} /></span><span className="experiment-status">{experiment.status === 'In progress' && <i />}{experiment.status}</span></div><span className="experiment-type">{experiment.type}</span><h3>{experiment.name}</h3><p>{experiment.description}</p><div className="tag-list">{experiment.tags.map((tag) => <span className="skill-tag" key={tag}>{tag}</span>)}</div></article>)}</div>
            <p className="lab-footnote" data-reveal><Icon name="pencil" size={15} /> I keep this space selective — only experiments that help explain what I'm learning or how I approach a problem.</p>
          </div>
        </section>

        <section className="content-section journey-section section-wrap" id="journey">
          <SectionHeading eyebrow="THE JOURNEY SO FAR" title={<>Learning, building <span className="heading-muted">and refining.</span></>} number="06" />
          <div className="timeline">
            <article className="timeline-item" data-reveal><div className="timeline-marker"><span /></div><div className="timeline-date">DEC 2024 — PRESENT <span className="timeline-current">CURRENT</span></div><div className="timeline-content"><div className="timeline-title-row"><div><h3>Shopify Developer</h3><p className="timeline-place">Biterscode · Surat, Gujarat, India</p></div><span className="timeline-type">Professional experience</span></div><p>Working on Shopify storefront development, custom theme experiences and frontend implementations. This role has helped me work across different stores, product experiences and reusable components.</p></div></article>
            <article className="timeline-item" data-reveal><div className="timeline-marker"><span /></div><div className="timeline-date">2025</div><div className="timeline-content"><div className="timeline-title-row"><div><h3>Bachelor of Computer Applications</h3><p className="timeline-place">SMT K.B. Parekh College of Computer Science · Mahuva</p></div><span className="timeline-type">Education</span></div><p>Completed my BCA with 1,677 out of 2,280 marks, earning 73.55%, Grade A+ and First Class with Distinction.</p><div className="education-score"><strong>73.55%</strong><span>OVERALL</span><b>FIRST CLASS WITH DISTINCTION</b></div></div></article>
          </div>
        </section>

        <section className="content-section contact-section" id="contact">
          <div className="section-wrap contact-wrap">
            <div className="contact-copy" data-reveal><span className="eyebrow"><span className="eyebrow-dot" />HAVE SOMETHING IN MIND?</span><h2>Let's make<br /><span>something</span><br />thoughtful.</h2><p>Have a Shopify project, a frontend challenge or an opportunity in mind? Tell me a little about it. I'd love to hear what you're working on.</p><div className="contact-availability"><span className="availability-pulse" />Open to selected freelance projects alongside my full-time role.</div></div>
            <div className="contact-card" data-reveal><div className="contact-card-top"><span>CONTACT / 07</span><Icon name="sparkle" size={22} /></div><div className="contact-method"><span className="contact-method-icon"><Icon name="mail" size={19} /></span><div><small>EMAIL ME</small><a href="mailto:hikup2005@gmail.com">hikup2005@gmail.com</a></div><Icon name="arrow" size={17} /></div><div className="contact-method"><span className="contact-method-icon whatsapp-icon"><Icon name="message" size={19} /></span><div><small>WHATSAPP</small><a href="https://wa.me/919016623269" target="_blank" rel="noreferrer">+91 90166 23269</a></div><Icon name="external" size={16} /></div><div className="contact-divider" /><div className="contact-socials"><a href="https://www.linkedin.com/in/nayanshiyal2005/" target="_blank" rel="noreferrer"><Icon name="linkedin" size={18} /> LinkedIn <Icon name="arrow" size={14} /></a><a href="https://github.com/shiyalnayan2005" target="_blank" rel="noreferrer"><Icon name="github" size={18} /> GitHub <Icon name="arrow" size={14} /></a></div><div className="contact-card-bottom"><span><Icon name="pin" size={14} /> Surat, Gujarat, India</span><span>English · Open to conversations</span></div></div>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap"><a className="footer-brand" href="#home">N<span>.</span></a><p>Designed with curiosity. Built with care.</p><span>© {new Date().getFullYear()} Nayan Shiyal</span><a href="#home" className="back-top">BACK TO TOP <Icon name="arrow" size={14} /></a></footer>
      <ProjectModal project={activeProject} onClose={closeModal} />
    </div>
  );
}

export default App;
