import { ArrowRight, ArrowUpRight, Play } from 'lucide-react';
import {
  InstrumentPreset,
  PROGRAMS,
  ProgramItem,
  VERIFIED_SCHOOL,
  WORKSHOPS,
} from '../data/school';
import { MediaPlate } from './MediaPlate';
import { SoundStudio } from './SoundStudio';
import { MagneticButton } from './MagneticButton';

interface OverviewPageProps {
  onNavigate: (route: string) => void;
  onEnquireForPreset: (preset: InstrumentPreset) => void;
  onAuditionProgram: (program: ProgramItem) => void;
}

export function OverviewPage({
  onNavigate,
  onEnquireForPreset,
  onAuditionProgram,
}: OverviewPageProps) {
  const handleNav = (e: React.MouseEvent, route: string) => {
    e.preventDefault();
    onNavigate(route);
  };

  const featuredWorkshop = WORKSHOPS[0];

  return (
    <div className="animate-page-enter">
      {/* Full-Bleed Conservatory Hero */}
      <section className="relative min-h-[78vh] max-h-[820px] flex items-end overflow-hidden border-b border-[rgba(242,236,225,0.12)] bg-[#0E0E0D]">
        <img
          src={VERIFIED_SCHOOL.heroImage}
          alt="Intimate dark recital studio with an ebony grand piano lit by a warm brass floor lamp"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        {/* Measured scrim ensuring >= 4.5:1 text contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#111110]/94 via-[#111110]/70 to-[#111110]/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#111110] via-transparent to-[#111110]/30"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 pb-16 pt-28 sm:px-8 sm:pb-20 lg:px-10 lg:pb-24">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#C8A25A]">
              Itanagar · Arunachal Pradesh
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.75rem,6vw,5rem)] font-medium leading-[1.02] tracking-[-0.01em] text-[#F2ECE1]">
              Learn, Play, Inspire.
            </h1>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#D8D0C2] max-w-xl">
              Western and contemporary music instruction at {VERIFIED_SCHOOL.name}—cultivating musicianship in piano, guitar, drums, and voice for learners across the capital region.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <MagneticButton
                href="#/programs"
                variant="primary"
                onClick={(e) => handleNav(e, '#/programs')}
                className="min-h-[48px] px-7 py-3 text-xs font-semibold tracking-[0.03em]"
              >
                Explore Programs
              </MagneticButton>
              <a
                href="#/studio"
                onClick={(e) => handleNav(e, '#/studio')}
                className="inline-flex min-h-[48px] items-center gap-2 text-xs font-semibold tracking-[0.02em] text-[#F2ECE1] hover:text-[#C8A25A] transition-colors whitespace-nowrap"
              >
                <Play className="h-3.5 w-3.5 text-[#C8A25A]" aria-hidden="true" />
                Open Sound Studio
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Operational Utility Ribbon */}
      <section
        aria-label="Campus location and hours"
        className="border-b border-[rgba(242,236,225,0.12)] bg-[#161614]"
      >
        <div className="mx-auto flex max-w-[1280px] flex-col gap-3 px-5 py-4 text-xs text-[#B0A899] sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-medium text-[#F2ECE1]">{VERIFIED_SCHOOL.addressLine1}</span>
            <span aria-hidden="true" className="text-[#8B8375]">·</span>
            <span>{VERIFIED_SCHOOL.addressLine2}, Itanagar</span>
            <span aria-hidden="true" className="text-[#8B8375]">·</span>
            <span>{VERIFIED_SCHOOL.hoursLabel} (Approx. 11:00 AM – 8:00 PM)</span>
          </div>
          <a
            href={VERIFIED_SCHOOL.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-[#C8A25A] hover:text-[#D9B771] whitespace-nowrap"
          >
            {VERIFIED_SCHOOL.instagramHandle}
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Programs Showcase */}
      <section className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#C8A25A]">
              Core Disciplines
            </p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl text-[#F2ECE1]">
              Craft across four foundational studios
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#B0A899] max-w-sm">
            Guided training structured for hobbyists, young learners, and dedicated instrumentalists developing technique and performance confidence.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
          {PROGRAMS.map((program) => (
            <article key={program.slug} className="group flex flex-col">
              <a
                href={`#/programs/${program.slug}`}
                onClick={(e) => handleNav(e, `#/programs/${program.slug}`)}
                className="block focus:outline-none"
              >
                <MediaPlate
                  src={program.image}
                  alt={program.imageAlt}
                  title={program.title}
                  subtitle={program.subtitle}
                  variant={program.image ? 'photo' : 'acoustic'}
                  aspectClass="aspect-[4/3]"
                />
              </a>

              <div className="mt-5 flex flex-1 flex-col justify-between border-b border-[rgba(242,236,225,0.12)] pb-6">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#8B8375]">
                    <span className="font-mono-tabular text-[#C8A25A]">{program.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{program.subtitle}</span>
                  </div>
                  <h3 className="mt-2 font-display text-3xl text-[#F2ECE1] group-hover:text-[#C8A25A] transition-colors">
                    <a
                      href={`#/programs/${program.slug}`}
                      onClick={(e) => handleNav(e, `#/programs/${program.slug}`)}
                    >
                      {program.title}
                    </a>
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#B0A899] max-w-lg">
                    {program.summary}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium">
                  <a
                    href={`#/programs/${program.slug}`}
                    onClick={(e) => handleNav(e, `#/programs/${program.slug}`)}
                    className="inline-flex items-center gap-1.5 text-[#F2ECE1] hover:text-[#C8A25A] transition-colors"
                  >
                    View curriculum
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onAuditionProgram(program)}
                    className="inline-flex items-center gap-1.5 text-[#B0A899] hover:text-[#C8A25A] transition-colors"
                  >
                    Audition sound
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Interactive Sound Studio Section */}
      <section className="border-y border-[rgba(242,236,225,0.12)] bg-[#141412]">
        <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
          <SoundStudio embedded onEnquire={onEnquireForPreset} />
        </div>
      </section>

      {/* Verified Workshop Chronicle & Mentorship Transparency */}
      <section className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#C8A25A]">
              {featuredWorkshop.index} · Public Archive
            </p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl text-[#F2ECE1]">
              {featuredWorkshop.title}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#B0A899] max-w-2xl">
              {featuredWorkshop.details}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <MagneticButton
                href={featuredWorkshop.destinationUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                className="min-h-[44px] px-6 py-2.5 text-xs font-semibold"
              >
                {featuredWorkshop.destinationLabel}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>
              <a
                href="#/workshops"
                onClick={(e) => handleNav(e, '#/workshops')}
                className="text-xs font-medium text-[#B0A899] hover:text-[#F2ECE1] underline underline-offset-4 transition-colors"
              >
                View workshop archive & ethos
              </a>
            </div>
          </div>

          <div className="border-t border-[rgba(242,236,225,0.12)] pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:pl-10 lg:pt-0">
            <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#8B8375]">
              Teaching & Faculty Policy
            </p>
            <blockquote className="mt-4 font-display text-2xl italic leading-snug text-[#F2ECE1]">
              “Serious musicianship begins with patient listening, steady pulse, and room to grow at your own pace.”
            </blockquote>
            <p className="mt-5 text-sm leading-relaxed text-[#B0A899]">
              To maintain complete accuracy, individual faculty portraits, biographies, and current instructor schedules are not fabricated on this site. Connect directly via Instagram DM or visit our Kime Paka Colony studio to meet current mentors.
            </p>
            <a
              href={VERIFIED_SCHOOL.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#C8A25A] hover:text-[#D9B771] transition-colors"
            >
              Message {VERIFIED_SCHOOL.instagramHandle}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Quiet Closing Band */}
      <section className="border-t border-[rgba(242,236,225,0.12)] bg-[#161614]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-8 px-5 py-16 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10 lg:py-20">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl sm:text-4xl text-[#F2ECE1]">
              Start a conversation with the studio
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#B0A899]">
              Prepare an enquiry message for {VERIFIED_SCHOOL.instagramHandle} or find directions to Sector C, Kime Paka Colony, Itanagar.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <MagneticButton
              href="#/enquire"
              variant="primary"
              onClick={(e) => handleNav(e, '#/enquire')}
              className="min-h-[46px] px-7 py-2.5 text-xs font-semibold"
            >
              Compose Enquiry
            </MagneticButton>
            <MagneticButton
              href="#/campus"
              variant="secondary"
              onClick={(e) => handleNav(e, '#/campus')}
              className="min-h-[46px] px-6 py-2.5 text-xs font-semibold"
            >
              Campus & Directions
            </MagneticButton>
          </div>
        </div>
      </section>
    </div>
  );
}
