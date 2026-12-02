import { useEffect, useState } from 'react';

const ASSET = (name) => `${import.meta.env.BASE_URL}images/${name}`;

// Experience is counted from the first day at Biterscode, so it stays current without edits.
const CAREER_START = new Date(2024, 11, 1); // 1 December 2024 (months are 0-based)

function getExperience(start = CAREER_START, now = new Date()) {
  let months = (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth());
  if (now.getDate() < start.getDate()) months -= 1;
  months = Math.max(months, 0);
  const years = Math.floor(months / 12);
  const rest = months % 12;
  const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
  const parts = [];
  if (years) parts.push(plural(years, 'year'));
  if (rest || !years) parts.push(plural(rest, 'month'));
  return { years, months: rest, totalMonths: months, label: parts.join(' ') };
}

const experience = getExperience();

const icons = {
  arrow: <><path d="M7 17 17 7M7 7h10v10" /></>,
  right: <><path d="M5 12h14M12 5l7 7-7 7" /></>,
  up: <><path d="M12 19V5M5 12l7-7 7 7" /></>,
  calendar: <><rect x="3.5" y="5" width="17" height="15.5" rx="2.5" /><path d="M8 3v4M16 3v4M3.5 10h17" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  grad: <><path d="m2 9 10-5 10 5-10 5L2 9Z" /><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5M22 9v6" /></>,
  down: <><path d="M12 5v14M19 12l-7 7-7-7" /></>,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></>,
  moon: <><path d="M20.8 13A8.5 8.5 0 0 1 11 3.2 8.5 8.5 0 1 0 20.8 13Z" /></>,
  menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
  close: <><path d="m18 6-12 12M6 6l12 12" /></>,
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

const brandIcons = {
  github: "M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57L9 21.07c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.08-.74.09-.73.09-.73 1.2.09 1.83 1.24 1.83 1.24 1.07 1.83 2.81 1.3 3.5 1 .1-.78.42-1.3.76-1.6-2.67-.31-5.47-1.34-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.2.69.82.57A12 12 0 0 0 12 .3",
  linkedin: "M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z",
};

function Icon({ name, size = 18, className = '' }) {
  if (brandIcons[name]) return <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={brandIcons[name]} /></svg>;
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

const apps = [
  { name: 'Judge.me', type: 'Reviews', domain: 'judge.me', color: '#2fb7a3' },
  { name: 'Loox', type: 'Photo reviews', domain: 'loox.io', color: '#111111' },
  { name: 'Okendo', type: 'Reviews & UGC', domain: 'okendo.io', color: '#4f46e5' },
  { name: 'Yotpo', type: 'Reviews & loyalty', domain: 'yotpo.com', color: '#1876f0' },
  { name: 'Visually I/O', type: 'CRO', domain: 'visually.io', color: '#7c3aed' },
];

function AppIcon({ app }) {
  const [failed, setFailed] = useState(false);
  return <span className="band-app-icon" style={failed ? { background: app.color, color: '#fff' } : undefined}>{failed ? app.name[0] : <img src={`https://www.google.com/s2/favicons?domain=${app.domain}&sz=128`} alt="" width="30" height="30" loading="lazy" onError={() => setFailed(true)} />}</span>;
}

const skillLogos = {
  Liquid: 'liquid', 'Shopify CLI': 'shopify', 'Metafields & metaobjects': 'shopify', 'Shopify Admin API': 'shopify', 'Shopify Functions': 'shopify',
  JavaScript: 'javascript', HTML: 'html5', CSS: 'css', 'Tailwind CSS': 'tailwindcss',
  Swiper: 'swiper', Slick: null,
  React: 'react', 'React Router': 'reactrouter', 'Node.js': 'nodedotjs', 'Express.js': 'express',
};
const monoLogos = ['express'];

function SkillLogo({ name }) {
  const slug = skillLogos[name];
  const [failed, setFailed] = useState(false);
  if (slug === 'liquid') return <svg className="skill-logo" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4a8fd8" d="M12 2.5c-.3 0-.5.1-.7.4C9.6 5.3 5.5 11 5.5 14.8a6.5 6.5 0 0 0 13 0C18.5 11 14.4 5.3 12.7 2.9c-.2-.3-.4-.4-.7-.4Z" /><path fill="#fff" opacity=".55" d="M9.2 14.2c.4 0 .7.3.7.7a2.4 2.4 0 0 0 2.4 2.4c.4 0 .7.3.7.7s-.3.7-.7.7a3.8 3.8 0 0 1-3.8-3.8c0-.4.3-.7.7-.7Z" /></svg>;
  if (!slug || failed) return <span className="skill-logo skill-logo-letter" aria-hidden="true">{name[0]}</span>;
  return <img className={monoLogos.includes(slug) ? 'skill-logo skill-logo-mono' : 'skill-logo'} src={`https://cdn.simpleicons.org/${slug}`} alt="" width="16" height="16" loading="lazy" onError={() => setFailed(true)} />;
}

const skillGroups = [
  { title: 'Shopify', level: 'Daily work', icon: 'bag', note: 'Custom themes, sections and store features built with Shopify CLI.', items: ['Liquid', 'Shopify CLI', 'Metafields & metaobjects', 'Shopify Admin API', 'Shopify Functions'] },
  { title: 'Frontend', level: 'Daily work', icon: 'code', note: 'Turning designs into responsive, animated storefront layouts.', items: ['JavaScript', 'HTML', 'CSS', 'Tailwind CSS'] },
  { title: 'Sliders', level: 'Comfortable', icon: 'layers', note: 'Swiper is my go-to; I started out with Slick.', items: ['Swiper', 'Slick'] },
  { title: 'Knowledge', level: 'Learning', icon: 'sparkle', note: 'Used for custom apps, tools and side projects.', items: ['React', 'React Router', 'Node.js', 'Express.js'] },
];

function useReveal() {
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
  }, []);
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading" data-reveal>
      <div className="section-heading-top">
        <span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span>
        
      </div>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function ProjectCard({ project, onClick, index = 0, size = '' }) {
  return (
    <button className={`project-card ${project.featured ? 'project-card-featured' : size}`} onClick={() => onClick(project)} data-reveal style={{ '--reveal-delay': `${Math.min(index * 70, 350)}ms` }}>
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
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const [activeProject, setActiveProject] = useState(null);
  useReveal();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('nayan-theme', theme); } catch { /* Storage can be unavailable in private contexts. */ }
  }, [theme]);

  const visibleProjects = clientProjects;

  const closeModal = () => setActiveProject(null);
  const scrollToWork = () => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <div className="site-shell">
      <div className="announcement-strip"><span className="announcement-sparkle"><Icon name="sparkle" size={13} /></span>Currently working at Biterscode · Open to selected freelance projects<span className="announcement-dot" /></div>
      <div className="header-bar">
      <header className="site-header">
        <a className="brand-mark" href="#home" aria-label="Nayan Shiyal home"><span className="brand-symbol">N<span>.</span></span><span className="brand-name">nayan shiyal</span></a>
        <nav className="nav-links" aria-label="Main navigation">
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a><a href="#expertise" onClick={() => setMenuOpen(false)}>Expertise</a><a href="#work" onClick={() => setMenuOpen(false)}>Work</a><a href="#journey" onClick={() => setMenuOpen(false)}>Journey</a>
        </nav>
        <div className="header-actions">
          <button className="theme-toggle icon-button" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}><Icon name={theme === 'light' ? 'moon' : 'sun'} size={18} /></button>
          <a href="#contact" className="header-contact icon-button" aria-label="Contact me" title="Contact me"><Icon name="mail" size={18} /></a>
          <button className="menu-toggle icon-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}><Icon name={menuOpen ? 'close' : 'menu'} size={20} /></button>
        </div>
      </header>
      {menuOpen && <nav className="mobile-nav" aria-label="Mobile navigation"><a href="#about" onClick={() => setMenuOpen(false)}>About <Icon name="right" /></a><a href="#expertise" onClick={() => setMenuOpen(false)}>Expertise <Icon name="right" /></a><a href="#work" onClick={() => setMenuOpen(false)}>Selected work <Icon name="right" /></a><a href="#journey" onClick={() => setMenuOpen(false)}>Journey <Icon name="right" /></a><a href="#contact" onClick={() => setMenuOpen(false)}>Contact <Icon name="right" /></a></nav>}
      </div>

      <main>
        <section className="hero-section section-wrap" id="home">
          <div className="hero-copy" data-reveal>
            <div className="availability-pill"><span className="availability-pulse" />Available for selected freelance work</div>
            <p className="hero-pretitle">HEY, I'M NAYAN <span className="wave">✳</span></p>
            <h1>Thoughtful<br /><span className="hero-outline">storefronts.</span><br />Crafted with <span className="hero-script">code.</span></h1>
            <p className="hero-description">I'm a Shopify & frontend developer who turns visual ideas into considered, functional digital experiences.</p>
            <div className="hero-actions"><button className="button button-primary" onClick={scrollToWork}>Explore my work <Icon name="right" size={16} /></button></div>
          </div>
          <div className="hero-visual" data-reveal>
            <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
            <div className="hero-art-frame"><img src={ASSET('hero-illustration.webp')} alt="Illustration of a creative developer at a desk with a laptop, sketchbook and floating interface panels" fetchPriority="high" /></div>
            <div className="float-note note-code"><span className="float-note-icon purple-icon"><Icon name="code" size={17} /></span><span><strong>Build with purpose</strong><small>Thoughtful details matter</small></span></div>
            <div className="float-note note-design"><span className="float-note-icon lime-icon"><Icon name="pencil" size={17} /></span><span><strong>Think visually</strong><small>Design meets development</small></span></div>
            <div className="hero-sticker"><span>CURIOUS<br />BY NATURE</span><Icon name="sparkle" size={20} /></div>
            <div className="hero-visual-caption"><span>THE CREATIVE PROCESS</span><span>Observe · Imagine · Build</span></div>
          </div>
        </section>

        <section className="intro-band">
          <div className="intro-band-inner" data-reveal><span className="intro-star">✳</span><p>I care about the <em>details</em> people notice — and the thoughtful decisions they never have to.</p><span className="intro-band-index">A QUALITY-FIRST APPROACH</span></div>
        </section>

        <section className="content-section section-wrap about-section" id="about">
          <SectionHeading eyebrow="A LITTLE ABOUT ME" title={<>A creative eye.<br /><span className="heading-muted">A developer's mindset.</span></>} />
          <div className="about-bento">
            <div className="bento-intro about-lead" data-reveal>
              <p className="large-copy">I'm Nayan, a <span className="text-highlight">Shopify Developer</span> specializing in Liquid, JavaScript and custom e-commerce experiences.</p>
              <p>At <b>Biterscode</b> since December 2024, I build scalable storefronts and custom sections with simple, understandable settings. I chose frontend because I love painting and drawing, so new layouts and animations are the part I enjoy most.</p>
              <a className="about-linkedin" href="https://www.linkedin.com/in/nayanshiyal2005/" target="_blank" rel="noreferrer"><Icon name="linkedin" size={18} /> Connect on LinkedIn <Icon name="external" size={15} /></a>
            </div>
            <div className="about-stat bento-stat bento-stat-lime" data-reveal><span className="stat-icon"><Icon name="clock" size={20} /></span><strong>{experience.years >= 1 ? experience.years : experience.totalMonths}<span>{experience.years >= 1 ? (experience.years === 1 ? 'yr' : 'yrs') : 'mos'}</span></strong><small>Shopify Developer at Biterscode</small></div>
            <div className="about-stat bento-stat" data-reveal style={{ '--reveal-delay': '80ms' }}><span className="stat-icon"><Icon name="grad" size={20} /></span><strong>73.55<span>%</span></strong><small>BCA, First Class with Distinction</small></div>
            <blockquote className="about-promise bento-promise" data-reveal>
              <span className="about-promise-icon"><Icon name="heart" size={22} /></span>
              <strong>Perfect work, not fast partial work.</strong>
              <span>I may take a little more time than other developers, but what I deliver is complete, tested and working properly.</span>
            </blockquote>
          </div>

          <div className="about-process" data-reveal>
            <span className="eyebrow"><span className="eyebrow-dot" />HOW I WORK</span>
            <ol className="process-steps">
              <li><span className="process-num">01</span><h4>Observe first</h4><p>I study a reference site and turn every interaction into precise notes.</p></li>
              <li><span className="process-num">02</span><h4>Build with AI</h4><p>I use AI tools, skills and plugins to implement those notes accurately.</p></li>
              <li><span className="process-num">03</span><h4>Keep it simple</h4><p>Settings and content that store owners can understand.</p></li>
            </ol>
          </div>

          <div className="about-band" data-reveal>
            <div className="band-side">
              <span className="eyebrow"><span className="eyebrow-dot" />APPS &amp; CUSTOM BUILDS</span>
              <h3>The tools around the storefront.</h3>
              <p>Review and CRO apps I've integrated on client stores, plus custom features I've built with AI.</p>
            </div>
            <div className="band-main">
              <ul className="band-apps">
                {apps.map((app) => <li key={app.name}><AppIcon app={app} /><span className="band-app-name">{app.name}</span><span className="band-app-type">{app.type}</span></li>)}
              </ul>
              <ol className="band-builds">
                <li><span>01</span>Discounted prices shown on product cards &amp; pages</li>
                <li><span>02</span>Custom discounts with <b>Shopify Functions</b></li>
                <li><span>03</span><b>Admin API</b> tools for products, files &amp; collections</li>
              </ol>
            </div>
          </div>

          <div className="about-hobbies-row" data-reveal>
            <div className="hobbies-intro"><span className="eyebrow"><span className="eyebrow-dot" />OUTSIDE THE EDITOR</span><p>When I'm not building storefronts.</p></div>
            <ul className="hobbies-list">{[['🎨', 'Painting & drawing'], ['🎬', 'Anime & movies'], ['🌿', 'Exploring nature'], ['🎮', 'Games with kids'], ['🌾', 'Farming']].map(([emoji, label]) => <li key={label}><span className="hobby-emoji" aria-hidden="true">{emoji}</span><span className="hobby-label">{label}</span></li>)}</ul>
          </div>
        </section>

        <section className="content-section skills-section" id="expertise">
          <div className="section-wrap">
            <SectionHeading eyebrow="WHAT I BRING TO THE TABLE" title={<>My kind of <span className="heading-muted">toolkit.</span></>} description="A practical set of tools for building flexible Shopify storefronts and expressive frontend interfaces." />
            <div className="skills-grid">
              {skillGroups.map((group, index) => <article className="skill-card" data-reveal key={group.title} style={{ '--reveal-delay': `${index * 80}ms` }}><div className="skill-card-top"><span className="skill-card-icon"><Icon name={group.icon} size={20} /></span><div><h3>{group.title}</h3><span className={group.level === 'Daily work' ? 'skill-level skill-level-core' : 'skill-level'}>{group.level}</span></div></div><p className="skill-note">{group.note}</p><div className="tag-list">{group.items.map((item) => <span className="skill-tag skill-tag-logo" key={item}><SkillLogo name={item} />{item}</span>)}</div></article>)}
            </div>
            <div className="integration-note" data-reveal><div className="integration-symbol"><Icon name="sparkle" size={21} /></div><p><strong>AI is part of my workflow, not a substitute for thinking.</strong> I use AI tools with clear references, detailed instructions and careful review to explore ideas and accelerate implementation.</p></div>
          </div>
        </section>

        <section className="content-section work-section section-wrap" id="work">
          <SectionHeading eyebrow="SELECTED WORK" title={<>A few things I've <span className="heading-muted">helped build.</span></>} description="A mix of independent storefront development and collaborative client projects. Open a project to explore the screenshots and implementation notes." />
          <div className="projects-grid">{visibleProjects.map((project, index) => { const rank = visibleProjects.filter((p) => !p.featured).indexOf(project); return <ProjectCard key={project.id} project={project} onClick={setActiveProject} index={index} size={project.featured ? '' : rank < 2 ? 'project-card-wide' : 'project-card-small'} />; })}</div>
          <div className="collaboration-note" data-reveal><span className="collab-icon"><Icon name="users" size={18} /></span><p><strong>Good work is often shared work.</strong> Except for Fillit Vitamins, these client websites were developed collaboratively. I don't claim full ownership of stores where I worked as part of a team.</p></div>
          <div className="contribution-strip" data-reveal><span className="eyebrow"><span className="eyebrow-dot" />ACROSS COLLABORATIVE CLIENT PROJECTS</span><div className="contribution-items"><span>Product media galleries</span><span>Variant-driven media</span><span>Product information</span><span>Cart drawers</span><span>Product cards</span><span>Collection filters</span><span>Headers & navigation</span><span>Recently viewed & recommendations</span><span>Wishlist experiences</span></div></div>
        </section>

        <section className="content-section lab-section">
          <div className="section-wrap">
            <SectionHeading eyebrow="THE CREATIVE CORNER" title={<>Things I build <span className="heading-muted">to explore.</span></>} description="Experiments, prototypes and learning projects that help me understand new patterns and solve interesting problems." />
            <div className="experiments-grid">{experiments.map((experiment, index) => <article className="experiment-card" data-reveal key={experiment.name} style={{ '--reveal-delay': `${index * 100}ms` }}><div className="experiment-top"><span className="experiment-icon"><Icon name={experiment.icon} size={24} /></span><span className="experiment-status">{experiment.status === 'In progress' && <i />}{experiment.status}</span></div><span className="experiment-type">{experiment.type}</span><h3>{experiment.name}</h3><p>{experiment.description}</p><div className="tag-list">{experiment.tags.map((tag) => <span className="skill-tag" key={tag}>{tag}</span>)}</div></article>)}</div>
            <p className="lab-footnote" data-reveal><Icon name="pencil" size={15} /> I keep this space selective — only experiments that help explain what I'm learning or how I approach a problem.</p>
          </div>
        </section>

        <section className="content-section journey-section section-wrap" id="journey">
          <SectionHeading eyebrow="THE JOURNEY SO FAR" title={<>Learning, building <span className="heading-muted">and refining.</span></>} />
          <div className="journey-grid">
            <article className="journey-card" data-reveal>
              <div className="journey-card-head">
                <span className="journey-icon"><Icon name="bag" size={22} /></span>
                <div><span className="journey-kind">EXPERIENCE</span><h3>Biterscode</h3></div>
                <span className="journey-total"><Icon name="calendar" size={15} />{experience.label}</span>
              </div>
              <ol className="role-list">
                <li className="role role-current">
                  <span className="role-dot" />
                  <div className="role-top"><h4>Shopify Developer</h4><span className="role-badge">CURRENT</span></div>
                  <span className="role-date">Jun 2025 — Present</span>
                  <p>Building Shopify storefronts, custom theme sections and frontend features across different client stores, with reusable components and simple settings.</p>
                </li>
                <li className="role">
                  <span className="role-dot" />
                  <div className="role-top"><h4>Shopify Developer Intern</h4><span className="role-badge role-badge-soft">6 MONTHS</span></div>
                  <span className="role-date">Dec 2024 — May 2025</span>
                  <p>Started on 1 December 2024, during my last semester of college. Learned Liquid, theme structure and real client workflows, then moved into a full-time developer role at the same company.</p>
                </li>
              </ol>
            </article>
            <article className="journey-card" data-reveal style={{ '--reveal-delay': '100ms' }}>
              <div className="journey-card-head">
                <span className="journey-icon journey-icon-lime"><Icon name="pencil" size={22} /></span>
                <div><span className="journey-kind">EDUCATION</span><h3>Bachelor of Computer Applications</h3></div>
              </div>
              <p className="edu-school">SMT K.B. Parekh College of Computer Science, Mahuva</p>
              <span className="role-date">Completed Mar — May 2025</span>
              <div className="edu-score">
                <div className="edu-score-main"><strong>73.55<span>%</span></strong><small>Overall score</small></div>
                <div className="edu-facts">
                  
                  <span><b>Grade A+</b></span>
                  <span><b>First Class</b> with Distinction</span>
                </div>
              </div>
            </article>
          </div>
        </section>
      </main>

      <footer className="contact-section" id="contact">
        <div className="section-wrap contact-wrap">
          <div className="contact-copy" data-reveal><span className="eyebrow"><span className="eyebrow-dot" />HAVE SOMETHING IN MIND?</span><h2>Let's make<br /><span>something</span><br />thoughtful.</h2><p>Have a Shopify project, a frontend challenge or an opportunity in mind? Tell me a little about it. I'd love to hear what you're working on.</p><div className="contact-availability"><span className="availability-pulse" />Open to selected freelance projects alongside my full-time role.</div></div>
          <div className="contact-card" data-reveal><div className="contact-card-top"><span>CONTACT</span><Icon name="sparkle" size={22} /></div><div className="contact-method"><span className="contact-method-icon"><Icon name="mail" size={19} /></span><div><small>EMAIL ME</small><a href="mailto:hikup2005@gmail.com">hikup2005@gmail.com</a></div><Icon name="right" size={17} /></div><div className="contact-method"><span className="contact-method-icon whatsapp-icon"><Icon name="message" size={19} /></span><div><small>WHATSAPP</small><a href="https://wa.me/919016623269" target="_blank" rel="noreferrer">+91 90166 23269</a></div><Icon name="external" size={16} /></div><div className="contact-divider" /><div className="contact-socials"><a href="https://www.linkedin.com/in/nayanshiyal2005/" target="_blank" rel="noreferrer"><Icon name="linkedin" size={18} className="brand-linkedin" /> LinkedIn <Icon name="external" size={14} /></a><a href="https://github.com/shiyalnayan2005" target="_blank" rel="noreferrer"><Icon name="github" size={18} className="brand-github" /> GitHub <Icon name="external" size={14} /></a></div><div className="contact-card-bottom"><span><Icon name="pin" size={14} /> Surat, Gujarat, India</span><span>English · Open to conversations</span></div></div>
        </div>
        <div className="section-wrap footer-bottom"><a className="footer-brand" href="#home" aria-label="Nayan Shiyal home">N<span>.</span></a><p>Designed with curiosity. Built with care.</p><span>© {new Date().getFullYear()} Nayan Shiyal. All rights reserved.</span></div>
      </footer>
      <button className={showTop ? 'back-top is-shown' : 'back-top'} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top" tabIndex={showTop ? 0 : -1}><Icon name="up" size={20} /></button>
      <ProjectModal project={activeProject} onClose={closeModal} />
    </div>
  );
}

export default App;
