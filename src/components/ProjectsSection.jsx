import React from 'react';
import { ExternalLink, ArrowUpRight } from 'lucide-react';

const FEATURED_PROJECTS = [
  {
    badge: 'Multilingual Spatial Atlas · React 18 + Vite PWA',
    title: 'Wayword',
    description:
      'Offline-first spatial vocabulary atlas & sentence studio mapping 2,908 curated words & expressions across 7 languages (EN, DE, FR, ES, IT, PT, JA — with kana & romaji), 21 situational themes, and CEFR constellations (A1–C2). Features an Archipelago Path & compact bird’s-eye view, Draft Mode (live 7-language sentence drafting with 11 per-clause tenses, word drill mode & random sentence generator), hands-free Listening Trail, emoji & hand-drawn SVG doodle stickers, 3-mode spaced-repetition Quiz, 40,712 studio Neural TTS audio clips, and serverless QR/link sync.',
    liveLink: 'https://wayword.spencerj921.workers.dev/',
    imgSrc: '/assets/project-screenshots/wayword.png',
    imgClassName: 'object-left-top',
    altText: 'Wayword interactive spatial vocabulary atlas across 7 languages',
    tags: ['React 18', 'TypeScript', 'Vite 6', 'Offline PWA', '7 Languages', '2,908 Words', 'Draft Grammar Engine', 'Neural TTS Audio', 'Spaced Repetition'],
  },
  {
    badge: '3D Spatial Planning Studio · Angular 19 + Three.js',
    title: 'GuildCraft',
    description:
      'An interactive 3D permaculture and ecological spatial planner modeling 28 species and 19 starter guilds. Features real-time northward solar canopy shade, clickable companion-plant synergy graphs, soil & climate diagnostics, a 12-month harvest calendar, and printable top-down SVG blueprints.',
    liveLink: 'https://spekachu.github.io/GuildCraft/',
    repoLink: 'https://github.com/Spekachu/GuildCraft',
    imgSrc: '/assets/project-screenshots/guildcraft.jpg',
    altText: 'GuildCraft 3D watercolor permaculture garden planner',
    tags: ['TypeScript', 'Angular 19', 'Three.js', 'Spatial UI/UX', 'SVG Blueprints'],
  },
  {
    badge: 'Bilingual Seasonal Timeline · Product & UX Iteration',
    title: "Forager's Almanac",
    description:
      'A bilingual (EN / DE) 12-month seasonal foraging guide and interactive timeline for Central Europe. Evolved through usability iteration—replacing a dense concentric wheel with an intuitive month-strip, field cards, instant search, look-alike safety warnings, and persistent field tracking.',
    liveLink: 'https://spekachu.github.io/Foragers-Wheel/',
    repoLink: 'https://github.com/Spekachu/Foragers-Wheel',
    imgSrc: '/assets/project-screenshots/foragers-wheel.jpg',
    altText: "Forager's Almanac watercolor botanical field guide illustration",
    tags: ['TypeScript', 'Angular 19', 'UI/UX Redesign', 'Data Visualization', 'EN / DE'],
  },
  {
    badge: 'Interactive 2.5D-in-3D World · Custom WebGL & Audio',
    title: 'Lost Gardens',
    description:
      'An explorable 2.5D-in-3D watercolor paper-cutout food forest built with Angular 19 and Three.js. Engineered custom billboard depth sorting, viewport-edge foreground parting, seasonal ecosystem state, interactive guild quests, and procedural Web Audio woodland synthesis.',
    liveLink: 'https://spekachu.github.io/Lost-Gardens/',
    repoLink: 'https://github.com/Spekachu/Lost-Gardens',
    imgSrc: '/assets/project-screenshots/lost-gardens.jpg',
    altText: 'Lost Gardens watercolor paper-cutout food forest village',
    tags: ['TypeScript', 'Angular 19', 'Three.js', 'Web Audio API', 'State Architecture'],
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-16 sm:py-20 border-t border-[#e4e8e4]/70 dark:border-[#1d352d]/70">
      <div className="portfolio-container">
        <p className="section-eyebrow">04 / Projects</p>
        <h2 className="section-title">Selected product &amp; engineering work</h2>
        <p className="mt-3 text-[#4b5f58] dark:text-[#9bb3aa] max-w-2xl">
          Alongside proprietary enterprise platforms, I design and ship complete 0-to-1 interactive
          applications—owning product concept, UI/UX iteration, architecture, and deployment.
        </p>

        <div className="mt-10 space-y-8">
          {FEATURED_PROJECTS.map((project, idx) => (
            <article
              key={project.title}
              className="surface-card overflow-hidden hover:shadow-cardHover"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`lg:col-span-7 overflow-hidden bg-[#eef4f1] dark:bg-[#0d1c17] group block ${
                    idx % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <img
                    src={project.imgSrc}
                    alt={project.altText}
                    className={`w-full h-full object-cover ${
                      project.imgClassName || 'object-center'
                    } min-h-[240px] group-hover:scale-[1.03] transition-transform duration-300`}
                  />
                </a>

                <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <span className="font-mono text-xs uppercase tracking-wider text-[#10996d] dark:text-[#6ac9a2] font-medium">
                      {project.badge}
                    </span>
                    <h3 className="font-display text-2xl font-bold text-[#0b2e23] dark:text-[#edf3f0]">
                      {project.title}
                    </h3>
                    <p className="text-sm text-[#4b5f58] dark:text-[#a8beb6] leading-relaxed">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.tags.map((tag) => (
                        <span key={tag} className="tech-pill">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0b2e23] text-white dark:bg-[#6ac9a2] dark:text-[#071f17] text-sm font-medium hover:opacity-90 transition-opacity"
                    >
                      Live App
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    {project.repoLink && (
                      <a
                        href={project.repoLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#dce7e1] dark:border-[#234338] text-sm font-medium text-[#0b2e23] dark:text-[#edf3f0] hover:bg-[#eef4f1] dark:hover:bg-[#162d25] transition-colors"
                      >
                        Source Code
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
