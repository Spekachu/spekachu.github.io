import React, { useState } from 'react';
import { Calendar, MapPin, ExternalLink, ChevronDown } from 'lucide-react';

const EXPERIENCE_LIST = [
  {
    company: 'Ruth IT Solutions',
    link: 'https://ruth.careers',
    role: 'Full-Stack Software Engineer · Frontend Architecture Lead',
    date: "Nov '24 — Present",
    location: 'Graz, Austria',
    tags: ['TypeScript', 'Angular', 'C# / .NET', 'REST APIs', 'SQL', 'AI Workflow'],
    bullets: [
      {
        lead: 'End-to-End Frontend Leadership',
        text: 'Own frontend product engineering from UX research and interactive prototyping through production deployment, continuously shipping intuitive ways for recruiting teams to explore candidate and vacancy data.',
      },
      {
        lead: 'Interactive Matching Platform & Angular Migration',
        text: 'Designed and built a custom interactive TypeScript data-visualization application to evaluate candidate-to-vacancy matching algorithms, then architected its migration into modern Angular.',
      },
      {
        lead: 'Psychometric Data & Reporting Pipelines',
        text: 'Engineered full-stack features across C#/.NET, TypeScript, REST APIs, and SQL converting complex psychometric assessment datasets into structured, decision-ready analytical reports.',
      },
      {
        lead: 'Legacy Modernization & AI-Accelerated Delivery',
        text: 'Modernized legacy platform modules, optimized large-dataset rendering performance, and embedded AI-assisted engineering workflows across prototyping, refactoring, and QA.',
      },
    ],
  },
  {
    company: 'Impartner',
    link: 'https://impartner.com',
    role: 'Full-Stack Developer & Enterprise Technical Account Manager',
    date: "Oct '20 — Sep '24",
    location: 'Salt Lake City, UT & Graz, Austria',
    tags: ['JavaScript', 'C# / ASP.NET', 'REST APIs', 'Enterprise Solutions', 'UI/UX', 'Automation'],
    bullets: [
      {
        lead: 'Flagship Fortune-500 Technical Lead (Xerox)',
        text: "Served as dedicated technical lead and solution designer for Impartner's largest, most complex strategic enterprise account, partnering directly with client directors, product owners, and PMP project managers.",
      },
      {
        lead: 'Sole Frontend & UX Owner',
        text: 'Directed UX/UI architecture, responsive component systems, and modernization of legacy C# / ASP.NET applications across high-visibility enterprise Partner Relationship Management (PRM) portals.',
      },
      {
        lead: 'Workflow Automation (10+ Hours/Week Saved)',
        text: 'Designed and deployed 5+ automated portal workflows and custom validation forms that eliminated manual back-office bottlenecks, saving internal and customer teams 10+ hours per week while improving compliance.',
      },
      {
        lead: 'Enterprise API Integrations & Client Enablement',
        text: 'Built and integrated REST APIs to synchronize partner and CRM data across enterprise ecosystems, authoring comprehensive documentation and training client product owners for self-sufficiency.',
      },
    ],
  },
  {
    company: 'Scorpion',
    link: 'https://scorpion.co',
    role: 'Frontend Web Developer',
    date: "Mar '16 — Nov '17",
    location: 'Valencia, CA, USA',
    tags: ['JavaScript', 'HTML5', 'CSS / SCSS', 'Component Systems', 'Internal Tools'],
    bullets: [
      {
        lead: 'Modular Component Architecture (50% Faster Delivery)',
        text: 'Promoted rapidly into core engineering based on performance; architected reusable master templates and modular UI components that accelerated new client page builds by 50%.',
      },
      {
        lead: 'Internal No-Code Visual Prototyping Tool',
        text: 'Designed and built a drag-and-drop visual mockup builder enabling project managers to assemble interactive landing-page prototypes directly from the component library without writing code.',
      },
    ],
  },
];

const ExperienceSection = () => {
  const [expanded, setExpanded] = useState({ 0: true, 1: true, 2: true });

  const toggleItem = (idx) => {
    setExpanded((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <section id="experience" className="py-16 sm:py-20 border-t border-[#e4e8e4]/70 dark:border-[#1d352d]/70">
      <div className="portfolio-container">
        <p className="section-eyebrow">02 / Experience</p>
        <h2 className="section-title">Professional track record</h2>

        <div className="mt-10 relative space-y-6 before:hidden sm:before:block before:absolute before:left-[11px] before:top-3 before:bottom-3 before:w-px before:bg-[#dce7e1] dark:before:bg-[#1d352d]">
          {EXPERIENCE_LIST.map((item, idx) => {
            const isOpen = !!expanded[idx];
            return (
              <div key={item.company} className="relative sm:pl-10">
                <span
                  aria-hidden="true"
                  className={`hidden sm:block absolute left-[5px] top-7 w-[13px] h-[13px] rounded-full border-2 transition-colors ${
                    idx === 0
                      ? 'bg-[#10996d] dark:bg-[#6ac9a2] border-[#f8f9f7] dark:border-[#091411]'
                      : 'bg-[#f8f9f7] dark:bg-[#091411] border-[#9bb3aa] dark:border-[#396254]'
                  }`}
                />

                <div className="surface-card overflow-hidden">
                  <div className="p-6 sm:p-7">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-display text-xl font-bold text-[#0b2e23] dark:text-[#edf3f0]">
                            <a
                              href={item.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 hover:text-[#10996d] dark:hover:text-[#6ac9a2] transition-colors"
                            >
                              {item.company}
                              <ExternalLink className="w-4 h-4 opacity-70" />
                            </a>
                          </h3>
                        </div>
                        <p className="text-base font-medium text-[#10996d] dark:text-[#6ac9a2] mt-0.5">
                          {item.role}
                        </p>
                      </div>

                      <div className="flex flex-col sm:items-end gap-1 font-mono text-xs text-[#4b5f58] dark:text-[#9bb3aa]">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5" />
                          {item.date}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5" />
                          {item.location}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 mt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {item.tags.map((tag) => (
                          <span key={tag} className="tech-pill">
                            {tag}
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleItem(idx)}
                        aria-expanded={isOpen}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#4b5f58] dark:text-[#9bb3aa] hover:text-[#0b2e23] dark:hover:text-[#edf3f0] transition-colors"
                      >
                        {isOpen ? 'Hide details' : 'Show details'}
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    </div>

                    {isOpen && (
                      <ul className="mt-5 pt-5 border-t border-[#e4e8e4] dark:border-[#1d352d] space-y-3 text-sm sm:text-base text-[#4b5f58] dark:text-[#a8beb6] leading-relaxed">
                        {item.bullets.map((bullet) => (
                          <li key={bullet.lead} className="flex gap-3">
                            <span
                              aria-hidden="true"
                              className="mt-2 w-1.5 h-1.5 rounded-full bg-[#10996d] dark:bg-[#6ac9a2] shrink-0"
                            />
                            <span>
                              <strong className="font-semibold text-[#0b2e23] dark:text-[#edf3f0]">
                                {bullet.lead}:{' '}
                              </strong>
                              {bullet.text}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
