import { ArrowUpRight } from 'lucide-react';
import { PROGRAMS, VERIFIED_SCHOOL } from '../data/school';
import { BrandCrest } from './ArunachalLogo';

interface FooterProps {
  onNavigate: (route: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleNav = (e: React.MouseEvent, route: string) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="border-t border-[rgba(242,236,225,0.12)] bg-[#141412] text-[#B0A899]">
      <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Identity */}
          <div className="md:col-span-5">
            <a
              href="#/"
              onClick={(e) => handleNav(e, '#/')}
              className="group inline-flex flex-col sm:flex-row sm:items-center gap-4"
            >
              <BrandCrest className="h-20 w-20 sm:h-24 sm:w-24 shrink-0 transition-transform duration-200 group-hover:scale-[1.03]" />
              <div>
                <span className="block font-display text-2xl sm:text-3xl text-[#F2ECE1] group-hover:text-[#C8A25A] transition-colors">
                  {VERIFIED_SCHOOL.name}
                </span>
                <span className="mt-1 block font-display text-lg italic text-[#C8A25A]">
                  {VERIFIED_SCHOOL.tagline}
                </span>
              </div>
            </a>
            <address className="mt-6 not-italic text-sm leading-relaxed text-[#B0A899]">
              <p>{VERIFIED_SCHOOL.addressLine1}</p>
              <p>{VERIFIED_SCHOOL.addressLine2}</p>
              <p>{VERIFIED_SCHOOL.cityState}</p>
            </address>
            <p className="mt-4 text-xs leading-relaxed text-[#8B8375] max-w-sm">
              {VERIFIED_SCHOOL.disclosureNote}
            </p>
          </div>

          {/* Programs */}
          <div className="md:col-span-3">
            <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#8B8375]">
              Disciplines
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {PROGRAMS.map((program) => (
                <li key={program.slug}>
                  <a
                    href={`#/programs/${program.slug}`}
                    onClick={(e) => handleNav(e, `#/programs/${program.slug}`)}
                    className="hover:text-[#F2ECE1] transition-colors"
                  >
                    {program.title}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#/studio"
                  onClick={(e) => handleNav(e, '#/studio')}
                  className="hover:text-[#F2ECE1] transition-colors"
                >
                  Interactive Sound Studio
                </a>
              </li>
            </ul>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2">
            <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#8B8375]">
              Institution
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="#/programs"
                  onClick={(e) => handleNav(e, '#/programs')}
                  className="hover:text-[#F2ECE1] transition-colors"
                >
                  All Programs
                </a>
              </li>
              <li>
                <a
                  href="#/workshops"
                  onClick={(e) => handleNav(e, '#/workshops')}
                  className="hover:text-[#F2ECE1] transition-colors"
                >
                  Workshops
                </a>
              </li>
              <li>
                <a
                  href="#/campus"
                  onClick={(e) => handleNav(e, '#/campus')}
                  className="hover:text-[#F2ECE1] transition-colors"
                >
                  Campus & Visit
                </a>
              </li>
              <li>
                <a
                  href="#/enquire"
                  onClick={(e) => handleNav(e, '#/enquire')}
                  className="hover:text-[#F2ECE1] transition-colors"
                >
                  Enquiry Composer
                </a>
              </li>
            </ul>
          </div>

          {/* Verified External Channels */}
          <div className="md:col-span-2">
            <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#8B8375]">
              Official Links
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={VERIFIED_SCHOOL.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#C8A25A] transition-colors"
                >
                  Instagram
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={VERIFIED_SCHOOL.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#C8A25A] transition-colors"
                >
                  YouTube
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={VERIFIED_SCHOOL.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#C8A25A] transition-colors"
                >
                  Official Site
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={VERIFIED_SCHOOL.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#C8A25A] transition-colors"
                >
                  Directions
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-[rgba(242,236,225,0.08)] pt-8 text-xs text-[#8B8375] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {VERIFIED_SCHOOL.name}, Itanagar.</p>
          <p>Sector C, Kime Paka Colony · Bank Tinali</p>
        </div>
      </div>
    </footer>
  );
}
