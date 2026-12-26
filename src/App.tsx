import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { OverviewPage } from './components/OverviewPage';
import { ProgramDetailView } from './components/ProgramDetailView';
import { CampusView, ProgramsDirectoryView, WorkshopsView } from './components/InstitutionViews';
import { SoundStudio } from './components/SoundStudio';
import { EnquiryView } from './components/EnquiryView';
import ArunachalIntro from './components/ArunachalIntro';
import { SketchCursor } from './components/SketchCursor';
import { InstrumentPreset, PROGRAMS, ProgramItem } from './data/school';

function getHashPath(): string {
  const raw = window.location.hash.replace(/^#/, '');
  return raw && raw.startsWith('/') ? raw : '/';
}

const PRESET_TO_PROGRAM_SLUG: Record<InstrumentPreset, string> = {
  piano: 'piano-keyboard',
  guitar: 'guitar',
  drums: 'drums-percussion',
  pad: 'vocals-musicianship',
};

export default function App() {
  const [path, setPath] = useState<string>(() => getHashPath());
  const [studioPreset, setStudioPreset] = useState<InstrumentPreset>('piano');
  const [enquiryProgramSlug, setEnquiryProgramSlug] = useState<string>(PROGRAMS[0].slug);

  useEffect(() => {
    const onHashChange = () => {
      setPath(getHashPath());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((route: string) => {
    const normalized = route.startsWith('#') ? route.slice(1) : route;
    window.location.hash = normalized;
    setPath(normalized || '/');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleAuditionProgram = useCallback(
    (program: ProgramItem) => {
      setStudioPreset(program.preset);
      navigate('#/studio');
    },
    [navigate],
  );

  const handleEnquireForPreset = useCallback(
    (preset: InstrumentPreset) => {
      setEnquiryProgramSlug(PRESET_TO_PROGRAM_SLUG[preset] || PROGRAMS[0].slug);
      navigate('#/enquire');
    },
    [navigate],
  );

  const handleEnquireForSlug = useCallback(
    (slug: string) => {
      setEnquiryProgramSlug(slug);
      navigate('#/enquire');
    },
    [navigate],
  );

  const renderView = () => {
    if (path === '/programs') {
      return (
        <ProgramsDirectoryView
          onNavigate={navigate}
          onAuditionProgram={handleAuditionProgram}
        />
      );
    }

    if (path.startsWith('/programs/')) {
      const slug = path.replace('/programs/', '').replace(/\/$/, '');
      const matched = PROGRAMS.find((p) => p.slug === slug);
      if (matched) {
        return (
          <ProgramDetailView
            program={matched}
            onNavigate={navigate}
            onAudition={handleAuditionProgram}
            onEnquire={handleEnquireForSlug}
          />
        );
      }
    }

    if (path === '/studio') {
      return (
        <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:px-10 lg:py-24 animate-page-enter">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#C8A25A]">
              Interactive Audio Preview
            </p>
            <h1 className="mt-3 font-display text-4xl sm:text-5xl text-[#F2ECE1]">
              Audition tones, chords & rhythm
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#B0A899]">
              Every note and drum hit is synthesized live in your browser via the Web Audio API. Switch voicings to explore piano, guitar, vocal pad, or percussion textures.
            </p>
          </div>
          <SoundStudio initialPreset={studioPreset} onEnquire={handleEnquireForPreset} />
        </div>
      );
    }

    if (path === '/workshops') {
      return <WorkshopsView onNavigate={navigate} />;
    }

    if (path === '/campus') {
      return <CampusView onNavigate={navigate} />;
    }

    if (path === '/enquire') {
      return <EnquiryView initialProgramSlug={enquiryProgramSlug} />;
    }

    return (
      <OverviewPage
        onNavigate={navigate}
        onAuditionProgram={handleAuditionProgram}
        onEnquireForPreset={handleEnquireForPreset}
      />
    );
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#111110] text-[#F2ECE1]">
      <ArunachalIntro />
      <Header currentPath={path} onNavigate={navigate} />
      <main className="flex-1">{renderView()}</main>
      <Footer onNavigate={navigate} />
      <SketchCursor />
    </div>
  );
}
