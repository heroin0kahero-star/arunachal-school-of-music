import { ArrowLeft, ArrowRight, Play } from 'lucide-react';
import { PROGRAMS, ProgramItem } from '../data/school';
import { MediaPlate } from './MediaPlate';
import { MagneticButton } from './MagneticButton';

interface ProgramDetailViewProps {
  program: ProgramItem;
  onNavigate: (route: string) => void;
  onAudition: (program: ProgramItem) => void;
  onEnquire: (slug: string) => void;
}

export function ProgramDetailView({
  program,
  onNavigate,
  onAudition,
  onEnquire,
}: ProgramDetailViewProps) {
  const otherPrograms = PROGRAMS.filter((p) => p.slug !== program.slug);

  return (
    <div className="mx-auto max-w-[1280px] px-5 py-12 sm:px-8 lg:px-10 lg:py-20 animate-page-enter">
      <button
        type="button"
        onClick={() => onNavigate('#/programs')}
        className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.08em] uppercase text-[#B0A899] hover:text-[#F2ECE1] transition-colors"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        All Programs
      </button>

      {/* Split Hero */}
      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
        <div className="flex flex-col justify-between lg:col-span-6">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#C8A25A]">
              {program.index} · {program.subtitle}
            </p>
            <h1 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl text-[#F2ECE1] leading-[1.06]">
              {program.title}
            </h1>
            <p className="mt-6 text-base leading-relaxed text-[#B0A899] max-w-xl">
              {program.description}
            </p>
            <p className="mt-4 text-xs tracking-[0.06em] text-[#8B8375]">
              {program.audiences}
            </p>
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <MagneticButton
              variant="primary"
              onClick={() => onEnquire(program.slug)}
              className="min-h-[46px] px-6 py-2.5 text-xs font-semibold tracking-[0.02em]"
            >
              Enquire About {program.shortTitle}
            </MagneticButton>
            <MagneticButton
              variant="secondary"
              onClick={() => onAudition(program)}
              className="min-h-[46px] px-6 py-2.5 text-xs font-semibold"
            >
              <Play className="h-3.5 w-3.5 text-[#C8A25A] group-hover:text-[#111110] transition-colors" aria-hidden="true" />
              Audition {program.presetLabel}
            </MagneticButton>
          </div>
        </div>

        <div className="lg:col-span-6">
          <MediaPlate
            src={program.image}
            alt={program.imageAlt}
            title={program.title}
            subtitle={program.subtitle}
            variant={program.image ? 'photo' : 'acoustic'}
            aspectClass="aspect-[4/3] lg:h-full lg:aspect-auto"
          />
          <p className="mt-2.5 text-xs italic font-display text-[#8B8375]">
            {program.plateCaption}
          </p>
        </div>
      </div>

      {/* Curriculum Focus Areas */}
      <section className="mt-20 border-t border-[rgba(242,236,225,0.12)] pt-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8B8375]">
              Curriculum Structure
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl text-[#F2ECE1]">
              Core areas of study
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#B0A899]">
              Specific lesson pacing, repertoire, and batch schedules are tailored with your instructor upon enrolment.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-8">
            {program.focusAreas.map((item, idx) => (
              <div
                key={item.heading}
                className="border-t border-[rgba(242,236,225,0.12)] pt-5"
              >
                <p className="font-mono-tabular text-xs text-[#C8A25A]">0{idx + 1}</p>
                <h3 className="mt-2 font-display text-2xl text-[#F2ECE1]">{item.heading}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#B0A899]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Progression Track */}
      <section className="mt-20 border-t border-[rgba(242,236,225,0.12)] pt-14">
        <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8B8375]">
          Learning Progression
        </p>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {program.progression.map((step, i) => (
            <div
              key={step.stage}
              className="border border-[rgba(242,236,225,0.1)] bg-[#181816] p-6"
            >
              <p className="text-xs font-medium tracking-[0.1em] uppercase text-[#C8A25A]">
                Stage 0{i + 1} · {step.stage}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#B0A899]">{step.summary}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Other Disciplines */}
      <section className="mt-20 border-t border-[rgba(242,236,225,0.12)] pt-14">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-3xl text-[#F2ECE1]">Explore other disciplines</h2>
          <a
            href="#/programs"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('#/programs');
            }}
            className="text-xs font-medium text-[#C8A25A] hover:text-[#D9B771] whitespace-nowrap"
          >
            View all four
          </a>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {otherPrograms.map((item) => (
            <a
              key={item.slug}
              href={`#/programs/${item.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`#/programs/${item.slug}`);
              }}
              className="group flex flex-col justify-between border border-[rgba(242,236,225,0.1)] bg-[#181816] p-6 hover:border-[#C8A25A]/70 transition-colors"
            >
              <div>
                <p className="text-xs text-[#8B8375]">
                  {item.index} · {item.subtitle}
                </p>
                <h3 className="mt-2 font-display text-2xl text-[#F2ECE1] group-hover:text-[#C8A25A] transition-colors">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#B0A899] leading-relaxed">{item.summary}</p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-[#C8A25A]">
                View syllabus
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
