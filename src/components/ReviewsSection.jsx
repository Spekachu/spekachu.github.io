import React, { useState } from 'react';
import { Quote, ChevronDown } from 'lucide-react';

const REVIEWS = [
  {
    name: 'Peter Chiariello',
    initials: 'PC',
    role: 'Program Director & Business Transformation Specialist · Xerox',
    badge: 'Fortune 500 Client Executive',
    date: 'Sep 2024',
    highlight:
      'Spencer is an exceptionally talented problem solver with a unique blend of technical expertise and business acumen... a creative solution designer who always finds innovative ways to address challenges and deliver results.',
    content: [
      'I am delighted to recommend Spencer for roles in PRM and CRM technical account management or solution architecture. Over the past several years, Spencer has been our dedicated PRM and Partner Portal technical account manager, and I have had the pleasure of working closely with him for the last two years.',
      'Spencer is an exceptionally talented problem solver with a unique blend of technical expertise and business acumen. He consistently asks critical and insightful questions, demonstrating his ability to quickly grasp complex concepts and apply them effectively. His eagerness to help and proactive approach make him an invaluable asset to our team.',
      "One of Spencer's standout qualities is his accountability. He holds himself to the highest standards and consistently meets his commitments, even when juggling multiple priorities. His ability to manage his workload efficiently while maintaining a high level of quality is truly impressive.",
      'Moreover, Spencer is a creative solution designer who always finds innovative ways to address challenges and deliver results. His dedication to getting things done, coupled with his technical skills and business insight, makes him an outstanding candidate for any technical account management or consulting role.',
      'In summary, I strongly recommend Spencer. His skills, work ethic, and positive attitude will undoubtedly make him a valuable addition to any organization.',
    ],
  },
  {
    name: 'Jared Park',
    initials: 'JP',
    role: 'Manager · Impartner',
    badge: 'Direct Engineering / TAM Manager',
    date: 'Sep 2024',
    highlight:
      'Spencer is a very talented full-stack developer who has the unique ability to also be customer facing. Spencer managed our largest enterprise account and I repeatedly received unprompted messages from that customer praising his impact.',
    content: [
      'Spencer is a very talented full-stack developer who has the unique ability to also be customer facing. As a technical account manager on my team, Spencer managed our largest enterprise account who was a key strategic account for us. He was loved by all in that account and I repeatedly received unprompted messages from that customer praising Spencer for his impact on their organization as they worked with him to build out our solution in a way that supported their business objectives.',
      'Spencer is a person of integrity and takes great pride in his work. He is a self-starter, and will always go the extra mile to make a customer happy and successful. Not to mention, his skills as a developer are top notch.',
      'It should be noted that the TAM role he operated in for this client required him to be proficient in HTML, CSS, C#, .NET, and JavaScript.',
    ],
  },
  {
    name: 'Eva Gillespie-Larsen',
    initials: 'EG',
    role: 'Project Management Lead · PMP, Agile, LSSBB',
    badge: 'Enterprise Project Partner',
    date: 'Sep 2024',
    highlight:
      'Consistently one of the best resources on my team... reliable, detail-oriented, sees and brings attention to risks, technically skilled, and an excellent communicator. The customer loved and trusted Spencer more than anyone else.',
    content: [
      'Spencer and I worked together at Impartner, where he was the technical account manager over our most important and complex customer. We worked together on two separate projects for this customer, where I was the project manager. Spencer was consistently one of the best resources on my team for these projects. He is reliable, detail-oriented, sees and brings attention to risks, technically skilled, and an excellent communicator. The customer also loved and trusted Spencer more than anyone else on the team, due to his consistent excellent performance with them. I would absolutely recommend Spencer to any company and would be thrilled to work with him again anytime, on any project.',
    ],
  },
  {
    name: 'Rosemary Ice',
    initials: 'RI',
    role: 'Staff Product Owner · Certified Scrum Master (CSM)',
    badge: 'Enterprise Product Owner',
    date: 'Nov 2024',
    highlight:
      'As a result of his efforts, we modernized our website and enhanced program compliance through efficient automation. He created reusable code and trained me to update it, enabling our team to become self-sufficient.',
    content: [
      'Spencer served as our dedicated technical account manager for our highly complex project. I found him to be personable, approachable, and professional. I was impressed by his ability to quickly familiarize himself with the project and provide exceptional technical support. As a result of his efforts, we were able to modernize our website and enhance program compliance through efficient automation. He created reusable code and trained me to update it, which enabled me to become self-sufficient. Spencer is an outstanding person, and I truly enjoyed working with him.',
    ],
  },
];

const ReviewsSection = () => {
  const [expanded, setExpanded] = useState({});

  const toggleExpand = (name) => {
    setExpanded((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  return (
    <section id="reviews" className="py-16 sm:py-20 border-t border-[#e4e8e4]/70 dark:border-[#1d352d]/70">
      <div className="portfolio-container">
        <p className="section-eyebrow">03 / Endorsements</p>
        <h2 className="section-title">Trusted by enterprise leaders &amp; teams</h2>
        <p className="mt-3 text-[#4b5f58] dark:text-[#9bb3aa] max-w-2xl">
          Recommendations from client executives, engineering leadership, project managers, and
          product owners across complex enterprise deliveries.
        </p>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {REVIEWS.map((review) => {
            const isOpen = !!expanded[review.name];
            return (
              <article
                key={review.name}
                className="surface-card p-6 sm:p-7 flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="tech-pill">{review.badge}</span>
                    <Quote
                      aria-hidden="true"
                      className="w-5 h-5 text-[#10996d]/45 dark:text-[#6ac9a2]/35 shrink-0"
                    />
                  </div>

                  {!isOpen ? (
                    <p className="text-[#1f352e] dark:text-[#d5e3de] text-sm sm:text-base leading-relaxed font-medium">
                      “{review.highlight}”
                    </p>
                  ) : (
                    <div className="space-y-3 text-[#2b4039] dark:text-[#c7d8d2] text-sm leading-relaxed">
                      {review.content.map((paragraph, idx) => (
                        <p key={idx}>{paragraph}</p>
                      ))}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => toggleExpand(review.name)}
                    className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#10996d] dark:text-[#6ac9a2] hover:opacity-80 transition-opacity"
                  >
                    {isOpen ? 'Show summary quote' : 'Read full letter'}
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </div>

                <div className="pt-4 border-t border-[#e4e8e4] dark:border-[#1d352d] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      aria-hidden="true"
                      className="w-10 h-10 rounded-full bg-[#e6f3ec] dark:bg-[#163329] text-[#0f7a56] dark:text-[#6ac9a2] font-display font-bold text-xs flex items-center justify-center shrink-0"
                    >
                      {review.initials}
                    </div>
                    <div>
                      <p className="font-display font-bold text-sm text-[#0b2e23] dark:text-[#edf3f0]">
                        {review.name}
                      </p>
                      <p className="text-xs text-[#4b5f58] dark:text-[#9bb3aa] leading-snug">
                        {review.role}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
