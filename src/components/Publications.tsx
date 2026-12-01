import React from 'react';
import SectionHeader from './SectionHeader';
import { ArrowUpRight, BookOpenText, Hourglass } from 'lucide-react';

const SELF = 'Rezwan Ahmad Nayreed';

const publications = [
  {
    title: 'CES: A Validated, Reproducible, and Scalable Simulator for the Edge-Cloud Continuum',
    authors: ['Nam Do', SELF, 'Henna Kokkonen', 'Hassan Mehmood', 'Vu Truong', 'Lauri Lovén'],
    status: 'Preprint, arXiv:2611.41387',
    contribution: 'Conceptualization, Software, Investigation, Writing (review & editing)',
    link: {
      label: 'arXiv',
      url: 'https://arxiv.org/abs/2611.41387',
    },
  },
];

const Publications = () => {
  return (
    <section id="publications" className="py-16 md:py-24">
      <div className="max-w-3xl mx-auto px-5 sm:px-6">
        <SectionHeader title="Publications" />

        <div className="space-y-5">
          {publications.map((pub) => (
            <article key={pub.title} className="card-hairline p-4 sm:p-8 md:p-10" data-reveal="scale">
              <div className="flex items-start gap-2 min-[380px]:gap-3 sm:gap-4">
                <div className="w-9 h-9 min-[380px]:w-11 min-[380px]:h-11 rounded-full bg-soft border border-hairline flex items-center justify-center text-ink shrink-0">
                  <BookOpenText size={18} />
                </div>
                {/* From md up, the status pill floats at the right end of the title's last line.
                    On phones it sits below the title, like the date pills on the other cards. */}
                <div className="min-w-0 flex-1 flow-root">
                  <h3 className="inline font-display text-base sm:text-xl font-bold text-ink leading-snug">{pub.title}</h3>
                  <span className="hidden md:inline-flex float-right ml-3 max-w-full items-center justify-center gap-2 font-mono text-xs text-charcoal text-center border border-hairline rounded-full px-3 py-1.5">
                    <Hourglass size={12} className="shrink-0" />
                    {pub.status}
                  </span>
                </div>
              </div>
              <div className="flex flex-col gap-2 mt-4 md:hidden">
                <span className="inline-flex max-w-full items-center justify-center gap-2 font-mono text-xs text-charcoal text-center border border-hairline rounded-full px-3 py-1.5">
                  <Hourglass size={12} className="shrink-0" />
                  {pub.status}
                </span>
              </div>
              <div className="mt-6">
                <p className="text-fade text-[15px] leading-relaxed">
                  {pub.authors.map((author, i) => (
                    <React.Fragment key={author}>
                      {author === SELF ? <strong className="text-ink font-semibold">{author}</strong> : author}
                      {i < pub.authors.length - 1 && ', '}
                    </React.Fragment>
                  ))}
                </p>
                <p className="text-sm text-mute mt-3">
                  <span className="text-charcoal">My role:</span> {pub.contribution}
                </p>
                <a
                  href={pub.link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 mt-4 text-sm font-medium text-ink underline underline-offset-4 decoration-hairline-strong hover:decoration-ink transition-colors"
                >
                  {pub.link.label}
                  <ArrowUpRight
                    size={14}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Publications;
