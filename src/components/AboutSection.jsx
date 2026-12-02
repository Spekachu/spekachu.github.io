import React from 'react';
import { Layers, Cpu, Users } from 'lucide-react';

const PILLARS = [
  {
    icon: Layers,
    title: 'End-to-End Frontend & Product Ownership',
    text: 'Leading UI/UX research, interactive prototyping, and production architecture across TypeScript, Angular, React, and Three.js—turning dense datasets into intuitive visual tools.',
  },
  {
    icon: Cpu,
    title: 'Pragmatic Full-Stack & Workflow Automation',
    text: 'Shipping resilient C# / .NET, Node.js, REST API, and SQL backends, modernizing legacy enterprise systems, and automating manual bottlenecks (saving 10+ hrs/week).',
  },
  {
    icon: Users,
    title: 'Fortune-500 Enterprise Solutions Leadership',
    text: 'Four years as dedicated technical lead and solution designer on Impartner’s largest strategic account (Xerox), aligning directly with directors, PMs, and product owners.',
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-16 sm:py-20 border-t border-[#e4e8e4]/70 dark:border-[#1d352d]/70">
      <div className="portfolio-container">
        <p className="section-eyebrow">01 / About</p>
        <h2 className="section-title">How I deliver impact</h2>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-6">
            <p className="font-display text-xl sm:text-2xl font-semibold leading-snug text-[#0b2e23] dark:text-[#edf3f0]">
              Bridging{' '}
              <span className="text-[#10996d] dark:text-[#6ac9a2]">
                senior product engineering
              </span>{' '}
              with{' '}
              <span className="text-[#10996d] dark:text-[#6ac9a2]">
                executive-level customer trust
              </span>
              .
            </p>

            <p className="text-sm sm:text-base text-[#4b5f58] dark:text-[#a8beb6] leading-relaxed">
              Originally from <strong className="font-medium text-[#0b2e23] dark:text-[#edf3f0]">Los Angeles</strong> and
              now based in <strong className="font-medium text-[#0b2e23] dark:text-[#edf3f0]">Austria</strong> with my
              wife and son, I thrive in high-ownership engineering and customer-facing product roles
              where technical execution meets real business outcomes across US and European time zones.
            </p>

            <div className="surface-card p-5 space-y-3 text-sm">
              <div className="flex justify-between gap-4 border-b border-[#e4e8e4]/70 dark:border-[#1d352d]/70 pb-2.5">
                <span className="text-[#4b5f58] dark:text-[#9bb3aa]">Location</span>
                <span className="font-medium text-[#0b2e23] dark:text-[#edf3f0] text-right">
                  Graz / Vienna, AT · Remote
                </span>
              </div>
              <div className="flex justify-between gap-4 border-b border-[#e4e8e4]/70 dark:border-[#1d352d]/70 pb-2.5">
                <span className="text-[#4b5f58] dark:text-[#9bb3aa]">Work Rights</span>
                <span className="font-medium text-[#0b2e23] dark:text-[#edf3f0] text-right">
                  US Citizen + EU Permit
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#4b5f58] dark:text-[#9bb3aa]">Languages</span>
                <span className="font-medium text-[#0b2e23] dark:text-[#edf3f0] text-right">
                  English (Native) · German (B1)
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.title} className="surface-card p-6 sm:p-7 flex gap-4 items-start">
                  <div className="p-2.5 rounded-xl bg-[#eef4f1] dark:bg-[#162d25] text-[#10996d] dark:text-[#6ac9a2] shrink-0 mt-0.5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-base sm:text-lg font-bold text-[#0b2e23] dark:text-[#edf3f0]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm sm:text-base text-[#4b5f58] dark:text-[#a8beb6] leading-relaxed">
                      {pillar.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
