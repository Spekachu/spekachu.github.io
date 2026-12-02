import React from 'react';
import { Award, ExternalLink } from 'lucide-react';

const SKILL_GROUPS = [
  {
    title: 'Frontend & UI/UX Architecture',
    subtitle: 'Interactive interfaces, data visualization & design systems',
    skills: [
      'TypeScript',
      'Angular',
      'React',
      'Next.js',
      'JavaScript (ES6+)',
      'Three.js',
      'HTML5',
      'CSS3 / SCSS',
      'Tailwind CSS',
      'UI/UX Design',
      'Interactive Prototyping',
      'Responsive Systems',
    ],
  },
  {
    title: 'Backend, APIs & Data',
    subtitle: 'Full-stack services, enterprise integrations & relational data',
    skills: [
      'C# / .NET',
      'ASP.NET',
      'Node.js',
      'Express',
      'REST API Design',
      'SQL',
      'SQL Server (SSMS)',
      'PostgreSQL',
      'Legacy Modernization',
    ],
  },
  {
    title: 'Product, Solutions & Quality',
    subtitle: 'Customer-facing architecture, delivery & usability rigor',
    skills: [
      'Product Development',
      'Enterprise Solutions Architecture',
      'Technical Account Leadership',
      'Project Management',
      'Quality Assurance (QA)',
      'Usability Testing',
      'Workflow Automation',
      'Technical Documentation',
    ],
  },
  {
    title: 'Engineering & AI Workflow',
    subtitle: 'Modern dev velocity, modular architecture & foundations',
    skills: [
      'AI-Assisted Engineering',
      'Git & GitHub',
      'Docker',
      'Vite',
      'Component Architecture',
      'Performance Optimization',
      'Algorithms & Data Structures',
      'Cross-Functional Agile',
    ],
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-16 sm:py-20 border-t border-[#e4e8e4]/70 dark:border-[#1d352d]/70">
      <div className="portfolio-container">
        <p className="section-eyebrow">05 / Skills</p>
        <h2 className="section-title">Technical &amp; product toolkit</h2>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILL_GROUPS.map((group) => (
            <div key={group.title} className="surface-card p-6 sm:p-7">
              <h3 className="font-display text-lg font-bold text-[#0b2e23] dark:text-[#edf3f0]">
                {group.title}
              </h3>
              <p className="text-sm text-[#4b5f58] dark:text-[#9bb3aa] mt-1">
                {group.subtitle}
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li key={skill} className="tech-pill">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-6 surface-card p-5 sm:px-7 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="p-2.5 rounded-xl bg-[#eef4f1] dark:bg-[#162d25] text-[#10996d] dark:text-[#6ac9a2] shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <p className="font-display font-bold text-sm sm:text-base text-[#0b2e23] dark:text-[#edf3f0]">
                Mastering Algorithms &amp; Data Structures in JavaScript
              </p>
              <p className="text-xs sm:text-sm text-[#4b5f58] dark:text-[#9bb3aa]">
                CodeSignal Verified Engineering Path · Algorithmic problem solving &amp; complexity optimization
              </p>
            </div>
          </div>

          <a
            href="https://learn.codesignal.com/certificates/cm0ezx2je001khgzalxcunriy/course-paths/10"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#10996d] dark:text-[#6ac9a2] hover:underline"
          >
            Verify Credential
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
