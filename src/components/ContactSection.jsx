import React from 'react';
import { Mail, FileText, Download, ArrowUpRight } from 'lucide-react';

const ContactSection = () => {
  return (
    <section id="contact" className="py-16 sm:py-20 border-t border-[#e4e8e4]/70 dark:border-[#1d352d]/70">
      <div className="portfolio-container">
        <div className="surface-card p-7 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="section-eyebrow">06 / Contact &amp; Resume</p>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0b2e23] dark:text-[#edf3f0]">
                Let’s build something high-impact together.
              </h2>
              <p className="text-sm sm:text-base text-[#4b5f58] dark:text-[#a8beb6] leading-relaxed max-w-xl">
                Open to <strong className="font-semibold text-[#0b2e23] dark:text-[#edf3f0]">Senior Full-Stack / Product Engineer</strong> and{' '}
                <strong className="font-semibold text-[#0b2e23] dark:text-[#edf3f0]">Forward Deployed / Enterprise Solutions Engineer</strong> roles—remote across the US &amp; EMEA or hybrid in Vienna / Graz. Dual US &amp; EU work authorization with zero sponsorship friction.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-3">
              <a
                href="mailto:spencerj921@gmail.com"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0b2e23] text-white dark:bg-[#6ac9a2] dark:text-[#071f17] font-semibold text-sm hover:opacity-90 transition-opacity"
              >
                <Mail className="w-4 h-4" />
                spencerj921@gmail.com
              </a>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href="/assets/Spencer_Johnson_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#dce7e1] dark:border-[#234338] text-xs sm:text-sm font-medium text-[#0b2e23] dark:text-[#edf3f0] hover:bg-[#eef4f1] dark:hover:bg-[#162d25] transition-colors"
                >
                  <FileText className="w-4 h-4 text-[#10996d] dark:text-[#6ac9a2]" />
                  Resume (PDF)
                </a>
                <a
                  href="/assets/Spencer_Johnson_Resume.docx"
                  download
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#dce7e1] dark:border-[#234338] text-xs sm:text-sm font-medium text-[#0b2e23] dark:text-[#edf3f0] hover:bg-[#eef4f1] dark:hover:bg-[#162d25] transition-colors"
                >
                  <Download className="w-4 h-4 text-[#10996d] dark:text-[#6ac9a2]" />
                  Resume (DOCX)
                </a>
              </div>

              <div className="flex items-center justify-center gap-5 pt-2 text-xs font-medium text-[#4b5f58] dark:text-[#9bb3aa]">
                <a
                  href="https://www.linkedin.com/in/spencer-johnson-02662492/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#10996d] dark:hover:text-[#6ac9a2] transition-colors"
                >
                  LinkedIn
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://github.com/Spekachu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#10996d] dark:hover:text-[#6ac9a2] transition-colors"
                >
                  GitHub
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
