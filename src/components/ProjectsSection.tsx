import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  BookOpen,
  CloudSun,
  Cpu,
  Flame,
  GraduationCap,
  Mic,
  Send,
  Sparkles,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { RESUME_DATA, type ResumeProject } from '../data/resumeData';
import { LiveProjectButton } from './ui/ActionButtons';
import { FadeIn } from './ui/FadeIn';

function SimpleProjectPreview({ project }: { project: ResumeProject }) {
  if (project.id === 'svr-kitchen') {
    return (
      <div className="flex h-full w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0D0D10] shadow-inner">
        {/* Browser bar */}
        <div className="flex items-center gap-2 border-b border-white/[0.08] bg-white/[0.02] px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          </div>
          <span className="ml-2 truncate rounded-full bg-white/[0.05] px-3 py-0.5 font-mono text-[10px] text-[#BBCCD7]/65">
            svr-kitchen-equipments.workers.dev
          </span>
        </div>

        {/* Simple, clean commercial website preview */}
        <div className="flex flex-1 flex-col justify-between gap-5 p-5 sm:p-6">
          <div className="space-y-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.16em] text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Live Website
            </span>
            <h4 className="text-xl font-bold tracking-tight text-[#D7E2EA] sm:text-2xl">
              SVR Kitchen Equipments
            </h4>
            <p className="max-w-sm text-xs font-light leading-relaxed text-[#D7E2EA]/60">
              Stainless steel commercial ranges, ovens, and kitchen setups built for durability.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
            {[
              { label: 'Ranges', icon: Flame },
              { label: 'Cookware', icon: UtensilsCrossed },
              { label: 'Pro Setup', icon: Sparkles },
            ].map(({ label, icon: ItemIcon }) => (
              <div
                key={label}
                className="flex flex-col items-center justify-center gap-2 rounded-xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] px-2 py-4 text-center transition-colors duration-200 hover:border-[#FFB273]/40"
              >
                <ItemIcon className="h-5 w-5 text-[#FFB273]" />
                <span className="text-[11px] font-medium text-[#D7E2EA]/85">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (project.id === 'portfolio-website') {
    return (
      <div className="flex h-full w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0D0D10]">
        <div className="flex items-center justify-between border-b border-white/[0.08] bg-white/[0.02] px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          </div>
          <div className="flex gap-3 text-[9px] font-medium uppercase tracking-[0.16em] text-[#BBCCD7]/55">
            <span>About</span>
            <span>Skills</span>
            <span>Work</span>
          </div>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
          <p className="hero-heading text-2xl font-black uppercase tracking-tight sm:text-3xl">
            Hi, I&apos;m Karthik
          </p>
          <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#BBCCD7]/30 bg-gradient-to-br from-[#7621B0]/35 via-[#181A22] to-[#0C0C0C] text-lg font-bold tracking-wider text-[#D7E2EA] shadow-[0_0_32px_rgba(118,33,176,0.28)]">
            NK
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 text-[10px] uppercase tracking-wider text-[#BBCCD7]">
              Web Dev
            </span>
            <span className="rounded-full bg-gradient-to-r from-[#B600A8] to-[#7621B0] px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-white">
              Contact
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (project.id === 'lms-system') {
    return (
      <div className="flex h-full w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0D0D10]">
        <div className="flex items-center justify-between border-b border-white/[0.08] bg-white/[0.02] px-4 py-2.5">
          <span className="inline-flex items-center gap-2 text-[11px] font-medium text-[#D7E2EA]/85">
            <GraduationCap className="h-4 w-4 text-[#BBCCD7]" />
            Learning Dashboard
          </span>
          <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[9px] uppercase tracking-widest text-[#BBCCD7]/70">
            Overview
          </span>
        </div>

        <div className="flex flex-1 flex-col justify-between gap-4 p-5 sm:p-6">
          <div className="grid grid-cols-3 gap-2.5">
            {[
              { label: 'Courses', value: 'Active', icon: BookOpen },
              { label: 'Modules', value: 'Tracked', icon: GraduationCap },
              { label: 'UI', value: 'Clean', icon: Sparkles },
            ].map(({ label, value, icon: StatIcon }) => (
              <div
                key={label}
                className="rounded-xl border border-white/10 bg-white/[0.03] p-3"
              >
                <StatIcon className="h-3.5 w-3.5 text-[#BBCCD7]/70" />
                <p className="mt-2 text-xs font-semibold text-[#D7E2EA]">{value}</p>
                <p className="text-[10px] text-[#BBCCD7]/55">{label}</p>
              </div>
            ))}
          </div>

          <div className="flex h-28 items-end gap-2.5 rounded-xl border border-white/10 bg-white/[0.02] p-4">
            {[38, 62, 48, 82, 58, 94, 70].map((h, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-1.5" style={{ height: '100%' }}>
                <div className="mt-auto w-full rounded-t-md transition-all" style={{ height: `${h}%` }}>
                  <div
                    className={`h-full w-full rounded-t-md ${
                      i === 5
                        ? 'bg-gradient-to-t from-[#7621B0] via-[#B600A8]/80 to-[#D7E2EA]'
                        : i === 3
                          ? 'bg-[#BBCCD7]/45'
                          : 'bg-white/15'
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (project.id === 'aetheris-weather') {
    return (
      <div className="flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#7DD3FC]/20 bg-gradient-to-br from-[#0F2230] via-[#0D131A] to-[#0C0C0C] p-5 sm:p-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#7DD3FC]/80">
              AI Forecast UI
            </p>
            <h4 className="mt-1 text-xl font-bold text-[#D7E2EA] sm:text-2xl">
              Partly Cloudy
            </h4>
            <p className="mt-0.5 text-xs font-light text-[#BBCCD7]/65">
              Real-time weather API interface
            </p>
          </div>
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#7DD3FC]/25 bg-[#7DD3FC]/10 text-[#7DD3FC]">
            <CloudSun className="h-8 w-8" />
          </div>
        </div>

        <div className="grid grid-cols-5 gap-2 pt-4">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((day, i) => (
            <div
              key={day}
              className={`flex flex-col items-center gap-2 rounded-xl border px-1.5 py-3 text-center ${
                i === 2
                  ? 'border-[#7DD3FC]/40 bg-[#7DD3FC]/12 text-[#D7E2EA]'
                  : 'border-white/10 bg-white/[0.03] text-[#BBCCD7]/70'
              }`}
            >
              <span className="text-[10px] uppercase tracking-wider">{day}</span>
              <CloudSun className="h-4 w-4" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Jarvis AI Intelligence — sleek simple assistant chat interface
  return (
    <div className="flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0D0D10] p-5 sm:p-6">
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D96BFF]/40 bg-[#7621B0]/25 text-[#E5B8FF]">
            <Cpu className="h-4 w-4" />
          </span>
          <div>
            <p className="text-xs font-semibold text-[#D7E2EA]">Jarvis Assistant</p>
            <p className="text-[10px] text-emerald-300/85">Interactive AI Mode</p>
          </div>
        </div>
        <Mic className="h-4 w-4 text-[#BBCCD7]/60" />
      </div>

      <div className="my-4 space-y-3">
        <div className="ml-auto max-w-[82%] rounded-2xl rounded-br-sm border border-white/12 bg-white/[0.06] px-3.5 py-2.5 text-xs text-[#D7E2EA]">
          Summarize today&apos;s tasks and weather.
        </div>
        <div className="max-w-[86%] rounded-2xl rounded-bl-sm border border-[#B600A8]/30 bg-gradient-to-br from-[#7621B0]/25 to-[#161220] px-3.5 py-2.5 text-xs leading-relaxed text-[#D7E2EA]/90">
          Ready to help with quick queries, smart commands, and interactive responses.
        </div>
      </div>

      <div className="flex items-center justify-between rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-[11px] text-[#BBCCD7]/55">
        <span>Ask Jarvis anything...</span>
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-r from-[#B600A8] to-[#7621B0] text-white">
          <Send className="h-3 w-3" />
        </span>
      </div>
    </div>
  );
}

function ProjectVisual({
  project,
  slot,
  heightStyle,
}: {
  project: ResumeProject;
  slot: 'topLeft' | 'bottomLeft' | 'rightTall';
  heightStyle?: string;
}) {
  const paletteMap: Record<ResumeProject['id'], string> = {
    'svr-kitchen': 'from-[#2A1A14] via-[#151214] to-[#0C0C0C]',
    'portfolio-website': 'from-[#22142F] via-[#12161E] to-[#0C0C0C]',
    'lms-system': 'from-[#14232E] via-[#10151C] to-[#0C0C0C]',
    'aetheris-weather': 'from-[#122633] via-[#10161E] to-[#0C0C0C]',
    'jarvis-ai': 'from-[#26162E] via-[#141724] to-[#0C0C0C]',
  };

  const IconMap = {
    'svr-kitchen': UtensilsCrossed,
    'portfolio-website': Sparkles,
    'lms-system': GraduationCap,
    'aetheris-weather': CloudSun,
    'jarvis-ai': Cpu,
  };
  const Icon = IconMap[project.id];

  if (slot === 'rightTall') {
    return (
      <div
        className={`relative flex h-full min-h-[270px] w-full flex-col overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br p-4 sm:min-h-[340px] sm:rounded-[40px] sm:p-5 md:rounded-[48px] md:p-6 ${paletteMap[project.id]}`}
      >
        <SimpleProjectPreview project={project} />
      </div>
    );
  }

  return (
    <div
      style={heightStyle ? { height: heightStyle } : undefined}
      className={`relative flex w-full flex-col justify-between overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br p-5 sm:rounded-[40px] md:rounded-[48px] md:p-7 ${paletteMap[project.id]}`}
    >
      {/* Ambient subtle glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-20%] left-[-10%] h-40 w-40 rounded-full bg-[#BBCCD7]/14 blur-3xl"
      />

      <div className="relative flex items-center justify-between">
        <span className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#D7E2EA]/80">
          {slot === 'topLeft' ? project.tags[0] : project.tags[1] ?? project.category}
        </span>
        <Icon className="h-5 w-5 text-[#BBCCD7]/85" aria-hidden="true" />
      </div>

      <div className="relative space-y-2">
        <p className="line-clamp-2 text-sm font-light leading-relaxed text-[#D7E2EA]/80 sm:text-base">
          {slot === 'topLeft' ? project.bullets[0] : project.bullets[1] ?? project.summary}
        </p>
      </div>
    </div>
  );
}

function StickyProjectCard({
  project,
  index,
  totalCards,
  onOpenDetails,
}: {
  project: ResumeProject;
  index: number;
  totalCards: number;
  onOpenDetails: (p: ResumeProject) => void;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'start start'],
  });

  const targetScale = 1 - (totalCards - 1 - index) * 0.025;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  const actionHref = project.url ?? project.githubUrl;
  const actionLabel = project.url
    ? 'Live Project'
    : project.githubUrl
      ? 'GitHub Project'
      : 'Project Details';

  return (
    <div ref={containerRef} className="h-[85vh]">
      <motion.article
        style={{ scale, top: `calc(4.5rem + ${index * 20}px)` }}
        className="sticky rounded-[40px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 shadow-2xl sm:rounded-[50px] sm:p-6 md:rounded-[60px] md:p-8"
      >
        {/* Top row */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4 sm:mb-7">
          <div className="flex items-center gap-4 sm:gap-8">
            <span
              className="font-black leading-none text-[#D7E2EA]"
              style={{ fontSize: 'clamp(2.6rem, 7.5vw, 96px)' }}
            >
              {project.number}
            </span>
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#BBCCD7]/70 sm:text-sm">
                {project.category}
              </p>
              <h3
                className="font-semibold uppercase leading-tight text-[#D7E2EA]"
                style={{ fontSize: 'clamp(1.2rem, 2.8vw, 2.5rem)' }}
              >
                {project.name}
              </h3>
            </div>
          </div>

          <LiveProjectButton
            href={actionHref}
            label={actionLabel}
            onClick={actionHref ? undefined : () => onOpenDetails(project)}
          />
        </div>

        {/* Bottom 2-column 40% / 60% visual grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-6">
          <div className="flex flex-col gap-4 md:col-span-5 md:gap-5">
            <ProjectVisual
              project={project}
              slot="topLeft"
              heightStyle="clamp(130px, 16vw, 230px)"
            />
            <ProjectVisual
              project={project}
              slot="bottomLeft"
              heightStyle="clamp(160px, 22vw, 320px)"
            />
          </div>

          <div className="md:col-span-7">
            <ProjectVisual project={project} slot="rightTall" />
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export function ProjectsSection() {
  const [selected, setSelected] = useState<ResumeProject | null>(null);

  return (
    <section
      id="projects"
      className="relative z-10 -mt-10 rounded-t-[40px] bg-[#0C0C0C] px-5 pt-20 pb-12 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:pt-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:pt-28"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading mb-14 text-center font-black uppercase leading-none tracking-tight sm:mb-20"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Project
        </h2>
      </FadeIn>

      <div className="mx-auto max-w-6xl">
        {RESUME_DATA.projects.map((project, idx) => (
          <StickyProjectCard
            key={project.id}
            project={project}
            index={idx}
            totalCards={RESUME_DATA.projects.length}
            onOpenDetails={setSelected}
          />
        ))}
      </div>

      {/* Interactive Project Details Modal (no invented external URLs) */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-5 backdrop-blur-md"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelected(null);
          }}
        >
          <div className="w-full max-w-xl rounded-[32px] border-2 border-[#D7E2EA]/80 bg-[#0C0C0C] p-7 sm:p-9">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#BBCCD7]/70">
                  {selected.number} · {selected.category}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1 text-2xl font-bold uppercase text-[#D7E2EA] sm:text-3xl"
                >
                  {selected.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project details"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D7E2EA]/40 text-[#D7E2EA] hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-4 text-base font-light leading-relaxed text-[#D7E2EA]/85">
              {selected.summary}
            </p>

            <ul className="mt-5 list-disc space-y-2 pl-5 text-sm font-light leading-relaxed text-[#D7E2EA]/80">
              {selected.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-2">
              {selected.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-xs uppercase tracking-wider text-[#BBCCD7]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
