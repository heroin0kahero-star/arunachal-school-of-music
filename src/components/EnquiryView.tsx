import { FormEvent, useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, MapPin } from 'lucide-react';
import { PROGRAMS, VERIFIED_SCHOOL } from '../data/school';
import { MagneticButton } from './MagneticButton';

interface EnquiryViewProps {
  initialProgramSlug?: string;
}

interface FormState {
  studentName: string;
  ageGroup: string;
  programSlug: string;
  experience: string;
  preferredTime: string;
  note: string;
}

interface FormErrors {
  studentName?: string;
  programSlug?: string;
  note?: string;
}

export function EnquiryView({ initialProgramSlug }: EnquiryViewProps) {
  const [form, setForm] = useState<FormState>({
    studentName: '',
    ageGroup: 'Adult / Young Adult',
    programSlug: initialProgramSlug || PROGRAMS[0].slug,
    experience: 'Complete Beginner',
    preferredTime: 'Late Afternoon / Evening',
    note: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialProgramSlug && PROGRAMS.some((p) => p.slug === initialProgramSlug)) {
      setForm((prev) => ({ ...prev, programSlug: initialProgramSlug }));
    }
  }, [initialProgramSlug]);

  const selectedProgram = PROGRAMS.find((p) => p.slug === form.programSlug) || PROGRAMS[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};

    if (form.studentName.trim().length < 2) {
      nextErrors.studentName = 'Please enter the student or guardian name.';
    }
    if (!form.programSlug) {
      nextErrors.programSlug = 'Please choose an instrument or discipline.';
    }
    if (form.note.trim().length > 0 && form.note.trim().length < 8) {
      nextErrors.note = 'Please add a short question or leave this note blank.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setPreparedMessage(null);
      return;
    }

    const lines = [
      `Hello Arunachal School of Music,`,
      ``,
      `I would like to enquire about classes at your Itanagar studio:`,
      `• Name: ${form.studentName.trim()}`,
      `• Age Group: ${form.ageGroup}`,
      `• Program: ${selectedProgram.title}`,
      `• Experience: ${form.experience}`,
      `• Preferred Window: ${form.preferredTime}`,
    ];

    if (form.note.trim()) {
      lines.push(`• Message: ${form.note.trim()}`);
    }

    lines.push(
      ``,
      `Could you please share current batch availability, instructor details, and fee structure? Thank you!`,
    );

    setPreparedMessage(lines.join('\n'));
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = preparedMessage;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    }
  };

  return (
    <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:px-10 lg:py-24 animate-page-enter">
      <div className="max-w-2xl">
        <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#C8A25A]">
          Direct Enquiry Composer
        </p>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl text-[#F2ECE1]">
          Begin your musical enquiry
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#B0A899]">
          Because we publish only verified contact destinations, this form prepares a structured message you can copy and send directly to {VERIFIED_SCHOOL.instagramHandle} on Instagram DM—or bring in person to our Itanagar studio.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-6 border border-[rgba(242,236,225,0.12)] bg-[#181816] p-6 sm:p-8 lg:col-span-7"
        >
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <label
                htmlFor="studentName"
                className="block text-xs font-medium tracking-[0.06em] uppercase text-[#B0A899]"
              >
                Student or Parent Name *
              </label>
              <input
                id="studentName"
                type="text"
                value={form.studentName}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, studentName: e.target.value }));
                  if (errors.studentName) setErrors((prev) => ({ ...prev, studentName: undefined }));
                }}
                placeholder="Full name"
                className="mt-2 h-11 w-full rounded-[2px] border border-[rgba(242,236,225,0.18)] bg-[#111110] px-3.5 text-sm text-[#F2ECE1] placeholder:text-[#6E675B] focus:border-[#C8A25A] focus:outline-none"
              />
              {errors.studentName && (
                <p className="mt-1.5 text-xs text-[#E5A27B]" role="alert">
                  {errors.studentName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="ageGroup"
                className="block text-xs font-medium tracking-[0.06em] uppercase text-[#B0A899]"
              >
                Age Group
              </label>
              <select
                id="ageGroup"
                value={form.ageGroup}
                onChange={(e) => setForm((prev) => ({ ...prev, ageGroup: e.target.value }))}
                className="mt-2 h-11 w-full rounded-[2px] border border-[rgba(242,236,225,0.18)] bg-[#111110] px-3 text-sm text-[#F2ECE1] focus:border-[#C8A25A] focus:outline-none"
              >
                <option>Child (Under 12)</option>
                <option>Teen (12–17)</option>
                <option>Adult / Young Adult</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <label
                htmlFor="programSlug"
                className="block text-xs font-medium tracking-[0.06em] uppercase text-[#B0A899]"
              >
                Program of Interest *
              </label>
              <select
                id="programSlug"
                value={form.programSlug}
                onChange={(e) => setForm((prev) => ({ ...prev, programSlug: e.target.value }))}
                className="mt-2 h-11 w-full rounded-[2px] border border-[rgba(242,236,225,0.18)] bg-[#111110] px-3 text-sm text-[#F2ECE1] focus:border-[#C8A25A] focus:outline-none"
              >
                {PROGRAMS.map((program) => (
                  <option key={program.slug} value={program.slug}>
                    {program.title}
                  </option>
                ))}
              </select>
              {errors.programSlug && (
                <p className="mt-1.5 text-xs text-[#E5A27B]" role="alert">
                  {errors.programSlug}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="experience"
                className="block text-xs font-medium tracking-[0.06em] uppercase text-[#B0A899]"
              >
                Current Level
              </label>
              <select
                id="experience"
                value={form.experience}
                onChange={(e) => setForm((prev) => ({ ...prev, experience: e.target.value }))}
                className="mt-2 h-11 w-full rounded-[2px] border border-[rgba(242,236,225,0.18)] bg-[#111110] px-3 text-sm text-[#F2ECE1] focus:border-[#C8A25A] focus:outline-none"
              >
                <option>Complete Beginner</option>
                <option>Some Self-Taught Practice</option>
                <option>Intermediate Player</option>
                <option>Advancing / Performance Focus</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="preferredTime"
              className="block text-xs font-medium tracking-[0.06em] uppercase text-[#B0A899]"
            >
              Preferred Schedule Window
            </label>
            <select
              id="preferredTime"
              value={form.preferredTime}
              onChange={(e) => setForm((prev) => ({ ...prev, preferredTime: e.target.value }))}
              className="mt-2 h-11 w-full rounded-[2px] border border-[rgba(242,236,225,0.18)] bg-[#111110] px-3 text-sm text-[#F2ECE1] focus:border-[#C8A25A] focus:outline-none"
            >
              <option>Late Morning (11 AM – 1 PM)</option>
              <option>Early Afternoon (1 PM – 4 PM)</option>
              <option>Late Afternoon / Evening</option>
              <option>Weekend Preference</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="note"
              className="block text-xs font-medium tracking-[0.06em] uppercase text-[#B0A899]"
            >
              Optional Note or Musical Goals
            </label>
            <textarea
              id="note"
              rows={4}
              value={form.note}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, note: e.target.value }));
                if (errors.note) setErrors((prev) => ({ ...prev, note: undefined }));
              }}
              placeholder="Share songs you enjoy, whether you own an instrument, or any question about classes."
              className="mt-2 w-full rounded-[2px] border border-[rgba(242,236,225,0.18)] bg-[#111110] p-3.5 text-sm text-[#F2ECE1] placeholder:text-[#6E675B] focus:border-[#C8A25A] focus:outline-none"
            />
            {errors.note && (
              <p className="mt-1.5 text-xs text-[#E5A27B]" role="alert">
                {errors.note}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
            <MagneticButton
              type="submit"
              variant="primary"
              className="min-h-[44px] px-6 py-2.5 text-xs font-semibold tracking-[0.02em]"
            >
              Prepare Instagram Message
            </MagneticButton>
            <span className="text-xs text-[#8B8375]">No data is stored on any server.</span>
          </div>
        </form>

        {/* Preview & Verified Destinations */}
        <aside className="space-y-8 lg:col-span-5">
          {preparedMessage ? (
            <div className="border border-[#C8A25A]/50 bg-[#1A1916] p-6 sm:p-8 animate-page-enter">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#C8A25A]">
                  Ready to Send
                </p>
                <span className="text-xs text-[#B0A899]">Verified Channel</span>
              </div>
              <pre className="mt-4 whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#F2ECE1] bg-[#111110] p-4 border border-[rgba(242,236,225,0.1)]">
                {preparedMessage}
              </pre>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <MagneticButton
                  variant="primary"
                  onClick={handleCopy}
                  className="min-h-[44px] flex-1 px-4 py-2 text-xs font-semibold"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      Copied to Clipboard
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      Copy Message
                    </>
                  )}
                </MagneticButton>
                <MagneticButton
                  href={VERIFIED_SCHOOL.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                  className="min-h-[44px] flex-1 px-4 py-2 text-xs font-semibold"
                >
                  Open Instagram DM
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </MagneticButton>
              </div>
            </div>
          ) : (
            <div className="border border-[rgba(242,236,225,0.12)] bg-[#181816] p-6 sm:p-8">
              <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#8B8375]">
                How Enquiries Work
              </p>
              <ol className="mt-4 space-y-4 text-sm text-[#B0A899]">
                <li className="border-b border-[rgba(242,236,225,0.08)] pb-4">
                  <span className="font-display text-lg text-[#F2ECE1] mr-2">01.</span>
                  Select your instrument, age group, and preferred window.
                </li>
                <li className="border-b border-[rgba(242,236,225,0.08)] pb-4">
                  <span className="font-display text-lg text-[#F2ECE1] mr-2">02.</span>
                  Copy the formatted message with one click.
                </li>
                <li>
                  <span className="font-display text-lg text-[#F2ECE1] mr-2">03.</span>
                  Send it directly via Instagram DM to confirm live batches, fees, and instructor availability.
                </li>
              </ol>
            </div>
          )}

          <div className="border-t border-[rgba(242,236,225,0.12)] pt-6 space-y-5">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A25A]" aria-hidden="true" />
              <div className="text-sm leading-relaxed text-[#B0A899]">
                <p className="text-[#F2ECE1] font-medium">{VERIFIED_SCHOOL.addressLine1}</p>
                <p>{VERIFIED_SCHOOL.addressLine2} · {VERIFIED_SCHOOL.cityState}</p>
                <p className="mt-1 text-xs text-[#8B8375]">{VERIFIED_SCHOOL.hoursDetail}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <a
                href={VERIFIED_SCHOOL.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#C8A25A] hover:text-[#D9B771] transition-colors"
              >
                {VERIFIED_SCHOOL.instagramHandle}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={VERIFIED_SCHOOL.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#B0A899] hover:text-[#F2ECE1] transition-colors"
              >
                {VERIFIED_SCHOOL.websiteDisplay}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={VERIFIED_SCHOOL.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#B0A899] hover:text-[#F2ECE1] transition-colors"
              >
                Google Maps
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
