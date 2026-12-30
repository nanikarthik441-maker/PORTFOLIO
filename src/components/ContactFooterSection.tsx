import { Award, Download, FileText, Mail, Phone } from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';
import { ContactButton } from './ui/ActionButtons';
import { FadeIn } from './ui/FadeIn';

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

export function ContactFooterSection({ onOpenResume }: { onOpenResume: () => void }) {
  const year = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="relative z-10 border-t border-white/10 bg-[#0C0C0C] px-5 py-20 sm:px-8 sm:py-28 md:px-10"
    >
      <div className="mx-auto max-w-6xl">
        {/* Certifications strip */}
        <FadeIn y={24} className="mb-20">
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.22em] text-[#BBCCD7]/70">
            Certifications
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {RESUME_DATA.certifications.map((cert, i) => (
              <div
                key={cert}
                className={`flex items-start gap-3 rounded-2xl border border-white/12 bg-white/[0.02] p-5 ${
                  i === 0 ? 'sm:col-span-2' : ''
                }`}
              >
                <Award className="mt-0.5 h-5 w-5 shrink-0 text-[#BBCCD7]" aria-hidden="true" />
                <p className="text-sm font-light leading-relaxed text-[#D7E2EA]/85">{cert}</p>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Contact headline */}
        <FadeIn y={30} className="flex flex-col items-center text-center">
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight"
            style={{ fontSize: 'clamp(2.8rem, 10vw, 130px)' }}
          >
            Contact
          </h2>
          <p className="mt-5 max-w-xl text-base font-light text-[#D7E2EA]/75 sm:text-lg">
            {RESUME_DATA.location} · Open to web development, full-stack learning, and AI projects.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <ContactButton href={`mailto:${RESUME_DATA.email}`} label="Email Me" />
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 border-[#D7E2EA]/80 px-6 py-3 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] transition-all duration-200 hover:bg-[#D7E2EA]/10 active:scale-[0.98] sm:px-9 sm:py-3.5 sm:text-sm md:px-10 md:py-4 md:text-base"
            >
              <FileText className="h-4 w-4" />
              <span>View Resume</span>
            </button>
            <a
              href={`${import.meta.env.BASE_URL}Nakka_Karthik_Resume.docx`}
              download="Nakka_Karthik_Resume.docx"
              className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/25 bg-white/[0.04] px-6 py-3 text-xs font-medium uppercase tracking-widest text-[#BBCCD7] transition-all duration-200 hover:border-white/50 hover:bg-white/[0.08] sm:px-7 sm:py-3.5 sm:text-sm md:py-4"
            >
              <Download className="h-4 w-4" />
              <span>.DOCX</span>
            </a>
          </div>
        </FadeIn>

        {/* Verified clickable links from resume */}
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <a
            href={`mailto:${RESUME_DATA.email}`}
            className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.02] p-4 transition-colors hover:border-[#D7E2EA]/50"
          >
            <Mail className="h-5 w-5 shrink-0 text-[#BBCCD7]" />
            <span className="truncate text-sm text-[#D7E2EA]">{RESUME_DATA.email}</span>
          </a>

          <a
            href={RESUME_DATA.phoneHref}
            className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.02] p-4 transition-colors hover:border-[#D7E2EA]/50"
          >
            <Phone className="h-5 w-5 shrink-0 text-[#BBCCD7]" />
            <span className="text-sm text-[#D7E2EA]">{RESUME_DATA.phoneDisplay}</span>
          </a>

          <a
            href={RESUME_DATA.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.02] p-4 transition-colors hover:border-[#D7E2EA]/50"
          >
            <GitHubIcon className="h-5 w-5 shrink-0 text-[#BBCCD7]" />
            <span className="truncate text-sm text-[#D7E2EA]">GitHub</span>
          </a>

          <a
            href={RESUME_DATA.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.02] p-4 transition-colors hover:border-[#D7E2EA]/50"
          >
            <LinkedInIcon className="h-5 w-5 shrink-0 text-[#BBCCD7]" />
            <span className="truncate text-sm text-[#D7E2EA]">LinkedIn</span>
          </a>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs uppercase tracking-widest text-[#D7E2EA]/60">
          <span>
            {RESUME_DATA.fullName} © {year}
          </span>
          <span>B.Tech (ECE) · Narsimha Reddy Engineering College</span>
        </div>
      </div>
    </footer>
  );
}
