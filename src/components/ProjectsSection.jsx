import React from 'react';
import { ExternalLink, ArrowUpRight } from 'lucide-react';

const FEATURED_PROJECTS = [
  {
    badge: '3D Watercolor Guild Studio · Angular 19 + Three.js',
    title: 'GuildCraft',
    description:
      'An interactive 3D watercolor permaculture and homestead guild planner with 28 hand-painted species and 19 starter guilds. Arrange plants across custom beds to inspect northward canopy shade, clickable companion synergy arcs, soil compatibility, growth maturity, a 12-month harvest calendar, and printable top-down blueprints & nursery lists.',
    liveLink: 'https://spekachu.github.io/GuildCraft/',
    repoLink: 'https://github.com/Spekachu/GuildCraft',
    imgSrc: '/assets/project-screenshots/guildcraft.jpg',
    altText: 'GuildCraft 3D watercolor permaculture garden planner',
    tags: ['TypeScript', 'Angular 19', 'Three.js', 'Tailwind CSS', 'Data Viz'],
  },
  {
    badge: 'Seasonal Field Guide & Timeline · Angular 19',
    title: "Forager's Almanac",
    description:
      'An interactive 12-month seasonal foraging almanac and timeline for Central Europe and Austria. Explore 18 wild edibles with vintage botanical plates, dual English and German/Austrian names (Bärlauch, Eierschwammerl, Dirndl), instant search, look-alike safety warnings, honorable harvest tips, and a personal spotted tracker.',
    liveLink: 'https://spekachu.github.io/Foragers-Wheel/',
    repoLink: 'https://github.com/Spekachu/Foragers-Wheel',
    imgSrc: '/assets/project-screenshots/foragers-wheel.jpg',
    altText: "Forager's Almanac watercolor botanical field guide illustration",
    tags: ['TypeScript', 'Angular 19', '12-Month Timeline', 'Tailwind CSS', 'EN / DE'],
  },
  {
    badge: 'Watercolor Paper-Cutout 3D World · Angular + Three.js',
    title: 'Lost Gardens',
    description:
      'An intimate 2.5D-in-3D watercolor paper-cutout food forest village built with Angular 19 and Three.js. Wander the meadow glade, learn 7-layer plant guilds from the three Elders, toggle Forest Sense overlays, advance seasons, listen to procedural woodland ambience, and lead toddlers Pip & Milo on foraging walks.',
    liveLink: 'https://spekachu.github.io/Lost-Gardens/',
    repoLink: 'https://github.com/Spekachu/Lost-Gardens',
    imgSrc: '/assets/project-screenshots/lost-gardens.jpg',
    altText: 'Lost Gardens watercolor paper-cutout food forest village',
    tags: ['TypeScript', 'Angular 19', 'Three.js', 'Web Audio', 'Tailwind CSS'],
  },
  {
    badge: 'Full-Stack Web App · Language Learning',
    title: 'Word Wanderer',
    description:
      'Interactive visual vocabulary map for language learners across English, German, French, and Spanish. Pan and zoom through curated word maps filtered by CEFR level and part of speech, personalize words with emoji stickers and color highlights, and practice pronunciation with built-in speech synthesis.',
    liveLink: 'https://word-wanderer.onrender.com/',
    repoLink: 'https://github.com/Spekachu/Word-Wanderer',
    imgSrc: '/assets/project-screenshots/word-wanderer.png',
    altText: 'Word Wanderer interactive vocabulary map screenshot',
    tags: ['React', 'Node.js', 'Express', 'Tailwind CSS', 'Web Speech API'],
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-16 sm:py-20 border-t border-[#e4e8e4]/70 dark:border-[#1d352d]/70">
      <div className="portfolio-container">
        <p className="section-eyebrow">04 / Projects</p>
        <h2 className="section-title">Featured projects</h2>
        <p className="mt-3 text-[#4b5f58] dark:text-[#9bb3aa] max-w-2xl">
          Most of my day-to-day engineering lives inside proprietary company platforms. Here are
          personal projects I designed and built from scratch.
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
                    className="w-full h-full object-cover min-h-[240px] group-hover:scale-[1.03] transition-transform duration-300"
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
                      Live Demo
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={project.repoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#dce7e1] dark:border-[#234338] text-sm font-medium text-[#0b2e23] dark:text-[#edf3f0] hover:bg-[#eef4f1] dark:hover:bg-[#162d25] transition-colors"
                    >
                      Source Code
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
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
