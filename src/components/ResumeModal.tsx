import { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="resume-print-overlay fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-[28px] border border-white/15 bg-[#0E0F13] shadow-2xl">
        {/* Top toolbar (hidden when printing) */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4 sm:px-6">
          <div>
            <h2
              id="resume-modal-title"
              className="text-sm font-semibold uppercase tracking-[0.2em] text-[#D7E2EA]"
            >
              Resume · {RESUME_DATA.fullName}
            </h2>
            <p className="text-[11px] font-light text-[#BBCCD7]/65">
              Updated 1-page preview · Download original .DOCX or Save as PDF
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={`${import.meta.env.BASE_URL}Nakka_Karthik_Resume.docx`}
              download="Nakka_Karthik_Resume.docx"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.06] px-4 py-2 text-xs font-medium uppercase tracking-wider text-[#D7E2EA] transition-colors hover:bg-white/[0.12]"
            >
              <Download className="h-3.5 w-3.5" />
              Download .DOCX
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#D7E2EA] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#0C0C0C] transition-opacity hover:opacity-90"
            >
              <Printer className="h-3.5 w-3.5" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-[#D7E2EA] transition-colors hover:bg-white/10"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable clean ATS-friendly resume sheet */}
        <div className="overflow-y-auto bg-[#16171C] p-3 sm:p-6">
          <article className="resume-print-sheet mx-auto max-w-[794px] rounded-xl bg-white px-7 py-8 font-sans text-[#141414] shadow-xl sm:px-11 sm:py-10">
            {/* Header */}
            <header className="text-center">
              <h1 className="text-2xl font-extrabold uppercase tracking-wide text-[#0C0C0C] sm:text-3xl">
                {RESUME_DATA.fullName}
              </h1>
              <p className="mt-1 text-sm font-semibold text-[#1E2430]">
                Aspiring Web Developer &nbsp;|&nbsp; AI Enthusiast &nbsp;|&nbsp; B.Tech (ECE) Student
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#3B4252]">
                {RESUME_DATA.location} &nbsp;|&nbsp; {RESUME_DATA.phoneDisplay} &nbsp;|&nbsp;{' '}
                <a href={`mailto:${RESUME_DATA.email}`} className="underline-offset-2 hover:underline">
                  {RESUME_DATA.email}
                </a>
                <br />
                GitHub:{' '}
                <a
                  href={RESUME_DATA.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="underline-offset-2 hover:underline"
                >
                  {RESUME_DATA.githubLabel}
                </a>{' '}
                &nbsp;|&nbsp; LinkedIn:{' '}
                <a
                  href={RESUME_DATA.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="underline-offset-2 hover:underline"
                >
                  {RESUME_DATA.linkedinLabel}
                </a>
              </p>
            </header>

            {/* Professional Summary */}
            <section className="mt-5">
              <h3 className="border-b border-[#141414] pb-0.5 text-xs font-bold uppercase tracking-[0.12em]">
                Professional Summary
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#1F242D]">
                Aspiring web developer and AI enthusiast pursuing a B.Tech in Electronics and
                Communication Engineering at Narsimha Reddy Engineering College, Hyderabad, with
                hands-on internship experience at UPTOSKILLS. Skilled across frontend and backend
                web technologies, databases, version control, and AI productivity tools, focused on
                building responsive web applications and AI-powered projects.
              </p>
            </section>

            {/* Education */}
            <section className="mt-4">
              <h3 className="border-b border-[#141414] pb-0.5 text-xs font-bold uppercase tracking-[0.12em]">
                Education
              </h3>
              <p className="mt-1.5 text-xs font-bold text-[#0C0C0C]">
                {RESUME_DATA.education.degree}
              </p>
              <p className="text-xs text-[#3B4252]">
                {RESUME_DATA.education.institution} &nbsp;|&nbsp; {RESUME_DATA.education.status}
              </p>
            </section>

            {/* Internship Experience */}
            <section className="mt-4">
              <h3 className="border-b border-[#141414] pb-0.5 text-xs font-bold uppercase tracking-[0.12em]">
                Internship Experience
              </h3>
              <p className="mt-1.5 text-xs font-bold text-[#0C0C0C]">
                {RESUME_DATA.internship.role} &nbsp;|&nbsp; {RESUME_DATA.internship.organization}
              </p>
              <ul className="mt-1 list-disc space-y-0.5 pl-5 text-xs leading-relaxed text-[#1F242D]">
                {RESUME_DATA.internship.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </section>

            {/* Technical Skills */}
            <section className="mt-4">
              <h3 className="border-b border-[#141414] pb-0.5 text-xs font-bold uppercase tracking-[0.12em]">
                Technical Skills
              </h3>
              <div className="mt-1.5 space-y-0.5 text-xs leading-relaxed text-[#1F242D]">
                <p>
                  <span className="font-bold">Frontend:</span> HTML, CSS, Bootstrap, JavaScript,
                  React.js
                </p>
                <p>
                  <span className="font-bold">Backend:</span> Node.js, Express.js, Python
                </p>
                <p>
                  <span className="font-bold">Databases:</span> SQL, PostgreSQL
                </p>
                <p>
                  <span className="font-bold">Tools &amp; AI Workflow:</span> Git, GitHub, VS Code,
                  AI Productivity Tools (prompt engineering, debugging, documentation)
                </p>
              </div>
            </section>

            {/* Projects */}
            <section className="mt-4">
              <h3 className="border-b border-[#141414] pb-0.5 text-xs font-bold uppercase tracking-[0.12em]">
                Projects
              </h3>
              <div className="mt-1.5 space-y-2">
                {RESUME_DATA.projects.map((project) => (
                  <div key={project.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-xs font-bold text-[#0C0C0C]">{project.name}</p>
                      {project.url && (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[10px] text-[#3B4252] underline-offset-2 hover:underline"
                        >
                          {project.url.replace(/^https?:\/\//, '')}
                        </a>
                      )}
                    </div>
                    <ul className="list-disc space-y-0.5 pl-5 text-[11.5px] leading-snug text-[#1F242D]">
                      {project.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Certifications */}
            <section className="mt-4">
              <h3 className="border-b border-[#141414] pb-0.5 text-xs font-bold uppercase tracking-[0.12em]">
                Certifications
              </h3>
              <ul className="mt-1.5 list-disc space-y-0.5 pl-5 text-[11.5px] leading-snug text-[#1F242D]">
                {RESUME_DATA.certifications.map((cert) => (
                  <li key={cert}>{cert}</li>
                ))}
              </ul>
            </section>

            {/* Strengths & Interests */}
            <section className="mt-4">
              <h3 className="border-b border-[#141414] pb-0.5 text-xs font-bold uppercase tracking-[0.12em]">
                Strengths
              </h3>
              <p className="mt-1 text-[11.5px] leading-snug text-[#1F242D]">
                {RESUME_DATA.strengths.join('  |  ')}
              </p>
            </section>

            <section className="mt-4">
              <h3 className="border-b border-[#141414] pb-0.5 text-xs font-bold uppercase tracking-[0.12em]">
                Interests
              </h3>
              <p className="mt-1 text-[11.5px] leading-snug text-[#1F242D]">
                {RESUME_DATA.interests.join('  |  ')}
              </p>
            </section>
          </article>
        </div>
      </div>
    </div>
  );
}
