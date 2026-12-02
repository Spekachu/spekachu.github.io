import React from 'react';

const SKILL_GROUPS = [
  {
    title: 'Frontend & UI/UX',
    subtitle: 'Interfaces, interaction design & visual systems',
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
      'Responsive Design',
      'UI/UX Design',
      'Interactive Prototyping',
    ],
  },
  {
    title: 'Backend & Data',
    subtitle: 'APIs, relational databases & web platforms',
    skills: [
      'C# / .NET',
      'ASP.NET',
      'Node.js',
      'Express',
      'SQL',
      'PostgreSQL',
      'REST APIs',
      'PHP',
      'WordPress',
    ],
  },
  {
    title: 'Product, Delivery & Quality',
    subtitle: 'End-to-end product thinking, coordination & testing',
    skills: [
      'Product Development',
      'Project Management',
      'Quality Assurance (QA)',
      'Usability Testing',
      'User-Centered Iteration',
      'Scope & Roadmap Planning',
      'Cross-Functional Collaboration',
      'Technical Documentation',
    ],
  },
  {
    title: 'Engineering & AI Workflow',
    subtitle: 'Architecture, reliability & modern dev tooling',
    skills: [
      'AI-Assisted Engineering',
      'Git & GitHub',
      'Docker',
      'Vite',
      'Component Architecture',
      'Legacy Refactoring',
      'Process Automation',
      'Algorithms & Data Structures',
    ],
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-16 sm:py-20 border-t border-[#e4e8e4]/70 dark:border-[#1d352d]/70">
      <div className="portfolio-container">
        <p className="section-eyebrow">05 / Skills</p>
        <h2 className="section-title">Skills &amp; toolkit</h2>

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
      </div>
    </section>
  );
};

export default SkillsSection;
