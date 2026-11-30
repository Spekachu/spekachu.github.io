import React from 'react';
import { ExternalLink, ArrowUpRight } from 'lucide-react';

const FEATURED_PROJECTS = [
  {
    badge: 'Interactive Spatial Planner · Angular 19 + SVG',
    title: 'GuildCraft',
    description:
      'An interactive 2D permaculture yard and food forest guild planner. Drag and place regional species on a 10m × 8m garden grid to see real-time northward shade casting, companion synergy lines, full-sun shade warnings, ecological function coverage, and a live 12-month harvest calendar.',
    liveLink: 'https://spekachu.github.io/GuildCraft/',
    repoLink: 'https://github.com/Spekachu/GuildCraft',
    imgSrc: '/assets/project-screenshots/guildcraft.jpg',
    altText: 'GuildCraft interactive 2D permaculture garden blueprint',
    tags: ['TypeScript', 'Angular 19', 'SVG Spatial Tool', 'Tailwind CSS', 'Data Viz'],
  },
  {
    badge: 'Interactive Data Viz · Angular 19 + Custom SVG',
    title: "Forager's Wheel",
    description:
      'An interactive 12-month radial seasonal foraging almanac for Central Europe and Austria. Explore 18 wild edibles with dual English and German/Austrian names (Bärlauch, Eierschwammerl, Dirndl), filter by habitat and category, inspect look-alike safety warnings and honorable harvest tips, and track species spotted in the wild.',
    liveLink: 'https://spekachu.github.io/Foragers-Wheel/',
    repoLink: 'https://github.com/Spekachu/Foragers-Wheel',
    imgSrc: '/assets/project-screenshots/foragers-wheel.jpg',
    altText: "Forager's Wheel radial seasonal foraging almanac",
    tags: ['TypeScript', 'Angular 19', 'SVG Data Viz', 'Tailwind CSS', 'EN / DE'],
  },
  {
    badge: '2.5D & 3D Permaculture Adventure · Angular + Three.js',
    title: 'Lost Gardens',
    description:
      'An interactive 3D food forest and village adventure built with Modern Angular (Standalone + Signals, zoneless) and Three.js. Step into the boots of a young villager learning from Elders how 7-layer plant guilds share nitrogen, minerals, and shade—toggle 3D Forest Sense overlays, advance seasons, and lead village toddlers on foraging walks.',
    liveLink: 'https://spekachu.github.io/Lost-Gardens/',
    repoLink: 'https://github.com/Spekachu/Lost-Gardens',
    imgSrc: '/assets/project-screenshots/lost-gardens.jpg',
    altText: 'Lost Gardens 3D food forest village diorama',
    tags: ['TypeScript', 'Angular 19', 'Three.js', 'Tailwind CSS', '3D Simulation'],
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
