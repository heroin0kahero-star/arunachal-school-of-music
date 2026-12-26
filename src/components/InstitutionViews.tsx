import { ArrowRight, ArrowUpRight, Clock, Instagram, MapPin, Youtube } from 'lucide-react';
import { PROGRAMS, ProgramItem, VERIFIED_SCHOOL, WORKSHOPS } from '../data/school';
import { MediaPlate } from './MediaPlate';
import { MagneticButton } from './MagneticButton';

interface ProgramsDirectoryProps {
  onNavigate: (route: string) => void;
  onAuditionProgram: (program: ProgramItem) => void;
}

export function ProgramsDirectoryView({
  onNavigate,
  onAuditionProgram,
}: ProgramsDirectoryProps) {
  return (
    <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:px-10 lg:py-24 animate-page-enter">
      <div className="max-w-2xl">
        <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#C8A25A]">
          Programs Directory
        </p>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl text-[#F2ECE1]">
          Music instruction across four core disciplines
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#B0A899]">
          Each track accommodates complete beginners, dedicated hobbyists, and advancing players in Itanagar. Exact batch availability and tuition details are shared directly upon enquiry.
        </p>
      </div>

      <div className="mt-16 divide-y divide-[rgba(242,236,225,0.12)] border-y border-[rgba(242,236,225,0.12)]">
        {PROGRAMS.map((program) => (
          <article
            key={program.slug}
            className="grid grid-cols-1 gap-8 py-12 lg:grid-cols-12 lg:items-center"
          >
            <div className="lg:col-span-5">
              <a
                href={`#/programs/${program.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`#/programs/${program.slug}`);
                }}
                className="group block"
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
            </div>

            <div className="lg:col-span-7 lg:pl-6">
              <p className="text-xs text-[#8B8375]">
                <span className="font-mono-tabular text-[#C8A25A]">{program.index}</span>
                <span aria-hidden="true" className="mx-2">·</span>
                <span>{program.audiences}</span>
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl text-[#F2ECE1]">
                {program.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#B0A899] max-w-xl">
                {program.description}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 text-sm text-[#D8D0C2]">
                {program.focusAreas.map((f) => (
                  <div key={f.heading} className="border-t border-[rgba(242,236,225,0.08)] pt-2.5">
                    {f.heading}
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-6">
                <MagneticButton
                  href={`#/programs/${program.slug}`}
                  variant="primary"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`#/programs/${program.slug}`);
                  }}
                  className="min-h-[44px] px-6 py-2.5 text-xs font-semibold"
                >
                  Open Syllabus
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </MagneticButton>
                <button
                  type="button"
                  onClick={() => onAuditionProgram(program)}
                  className="text-xs font-semibold text-[#B0A899] hover:text-[#C8A25A] underline underline-offset-4 transition-colors"
                >
                  Audition {program.presetLabel}
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export function WorkshopsView({ onNavigate }: { onNavigate: (route: string) => void }) {
  return (
    <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:px-10 lg:py-24 animate-page-enter">
      <div className="max-w-2xl">
        <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#C8A25A]">
          Workshops & Community Archive
        </p>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl text-[#F2ECE1]">
          Live sessions and guest artistry
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#B0A899]">
          Alongside daily instrument classes, Arunachal School of Music hosts focused learning sessions documented on its official public channels.
        </p>
      </div>

      <div className="mt-14 space-y-10">
        {WORKSHOPS.map((w) => (
          <article
            key={w.id}
            className="grid grid-cols-1 gap-8 border border-[rgba(242,236,225,0.12)] bg-[#181816] p-8 lg:grid-cols-12 lg:p-10"
          >
            <div className="lg:col-span-4 flex flex-col justify-between">
              <div>
                <p className="font-mono-tabular text-xs text-[#C8A25A]">{w.index}</p>
                <p className="mt-2 text-xs uppercase tracking-[0.1em] text-[#8B8375]">
                  {w.channelLabel}
                </p>
              </div>
              <div className="mt-6 lg:mt-0 border-t border-[rgba(242,236,225,0.1)] pt-4 text-sm text-[#B0A899]">
                Guest Artist: <span className="text-[#F2ECE1]">{w.leadArtist}</span>
              </div>
            </div>

            <div className="lg:col-span-8 lg:border-l lg:border-[rgba(242,236,225,0.1)] lg:pl-10">
              <h2 className="font-display text-3xl sm:text-4xl text-[#F2ECE1]">{w.title}</h2>
              <p className="mt-4 text-base leading-relaxed text-[#B0A899]">{w.summary}</p>
              <p className="mt-3 text-sm leading-relaxed text-[#8B8375]">{w.details}</p>

              <div className="mt-8 flex flex-wrap items-center gap-6">
                <MagneticButton
                  href={w.destinationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  className="min-h-[44px] px-6 py-2.5 text-xs font-semibold"
                >
                  {w.destinationLabel}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </MagneticButton>
                <a
                  href={VERIFIED_SCHOOL.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F2ECE1] hover:text-[#C8A25A] transition-colors"
                >
                  Follow updates on {VERIFIED_SCHOOL.instagramHandle}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      <section className="mt-16 border-t border-[rgba(242,236,225,0.12)] pt-12 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <h3 className="font-display text-2xl sm:text-3xl text-[#F2ECE1]">
            Looking for upcoming recital or workshop dates?
          </h3>
          <p className="mt-2 text-sm text-[#B0A899]">
            Live announcements, student highlights, and authorised session photography are published on the school’s official Instagram feed.
          </p>
        </div>
        <MagneticButton
          variant="secondary"
          onClick={() => onNavigate('#/enquire')}
          className="min-h-[44px] px-6 py-2.5 text-xs font-semibold self-start md:self-auto"
        >
          Send an Enquiry
        </MagneticButton>
      </section>
    </div>
  );
}

export function CampusView({ onNavigate }: { onNavigate: (route: string) => void }) {
  return (
    <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:px-10 lg:py-24 animate-page-enter">
      <div className="max-w-2xl">
        <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#C8A25A]">
          Campus & Official Destinations
        </p>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl text-[#F2ECE1]">
          Visit the studio in Itanagar
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#B0A899]">
          Situated in the capital region serving both Itanagar and Naharlagun, every channel listed below points strictly to verified public destinations for Arunachal School of Music.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="border border-[rgba(242,236,225,0.12)] bg-[#181816] p-8 lg:col-span-6 space-y-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium tracking-[0.12em] uppercase text-[#C8A25A]">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              Verified Address
            </div>
            <p className="mt-3 font-display text-3xl text-[#F2ECE1]">
              {VERIFIED_SCHOOL.addressLine1}
            </p>
            <p className="mt-1 text-base text-[#B0A899]">
              {VERIFIED_SCHOOL.addressLine2} · {VERIFIED_SCHOOL.cityState}
            </p>
          </div>

          <div className="border-t border-[rgba(242,236,225,0.1)] pt-6">
            <div className="flex items-center gap-2 text-xs font-medium tracking-[0.12em] uppercase text-[#8B8375]">
              <Clock className="h-4 w-4 text-[#C8A25A]" aria-hidden="true" />
              Operating Hours
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-[#B0A899]">
              {VERIFIED_SCHOOL.hoursDetail}
            </p>
          </div>

          <div className="flex flex-wrap gap-4 pt-2">
            <MagneticButton
              href={VERIFIED_SCHOOL.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              className="min-h-[44px] px-6 py-2.5 text-xs font-semibold"
            >
              Open in Google Maps
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
            <MagneticButton
              variant="secondary"
              onClick={() => onNavigate('#/enquire')}
              className="min-h-[44px] px-6 py-2.5 text-xs font-semibold"
            >
              Prepare Enquiry Message
            </MagneticButton>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-6">
          {[
            {
              icon: Instagram,
              label: 'Official Instagram',
              handle: VERIFIED_SCHOOL.instagramHandle,
              description: 'Primary channel for direct messages, student clips, and current announcements.',
              url: VERIFIED_SCHOOL.instagramUrl,
            },
            {
              icon: Youtube,
              label: 'Official YouTube Channel',
              handle: VERIFIED_SCHOOL.youtubeHandle,
              description: 'Public archive featuring workshops including the Jazz Workshop by Takar Nabam.',
              url: VERIFIED_SCHOOL.youtubeUrl,
            },
          ].map((dest) => {
            const Icon = dest.icon;
            return (
              <a
                key={dest.label}
                href={dest.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start justify-between gap-4 border border-[rgba(242,236,225,0.12)] bg-[#181816] p-6 hover:border-[#C8A25A]/70 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <Icon className="mt-1 h-5 w-5 shrink-0 text-[#C8A25A]" aria-hidden="true" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.1em] text-[#8B8375]">
                      {dest.label}
                    </p>
                    <p className="mt-1 font-display text-2xl text-[#F2ECE1] group-hover:text-[#C8A25A] transition-colors">
                      {dest.handle}
                    </p>
                    <p className="mt-1.5 text-sm text-[#B0A899]">{dest.description}</p>
                  </div>
                </div>
                <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[#8B8375] group-hover:text-[#C8A25A]" aria-hidden="true" />
              </a>
            );
          })}
        </div>
      </div>

      <p className="mt-12 border-t border-[rgba(242,236,225,0.1)] pt-6 text-xs leading-relaxed text-[#8B8375] max-w-3xl">
        Audit notice: {VERIFIED_SCHOOL.disclosureNote}
      </p>
    </div>
  );
}
