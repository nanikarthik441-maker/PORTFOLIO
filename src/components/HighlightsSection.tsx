import { useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  ArrowUpRight,
  Briefcase,
  Cpu,
  FileText,
  GraduationCap,
  MapPin,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';
import { FadeIn } from './ui/FadeIn';

const STACK_PILLS = [
  'React.js',
  'JavaScript',
  'HTML & CSS',
  'Bootstrap',
  'Node.js',
  'Express.js',
  'Python',
  'SQL',
  'PostgreSQL',
  'Git & GitHub',
];

function Background3DObjects() {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const smoothX = useSpring(rawX, { stiffness: 75, damping: 22, mass: 0.6 });
  const smoothY = useSpring(rawY, { stiffness: 75, damping: 22, mass: 0.6 });

  const slowLeftX = useTransform(smoothX, [-1, 1], [-18, 18]);
  const slowRightX = useTransform(smoothX, [-1, 1], [22, -22]);
  const slowY = useTransform(smoothY, [-1, 1], [-14, 14]);
  const deepY = useTransform(smoothY, [-1, 1], [20, -20]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const handleMove = (e: MouseEvent) => {
      const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
      rawX.set(Math.max(-1, Math.min(1, nx)));
      rawY.set(Math.max(-1, Math.min(1, ny)));
    };

    const handleLeave = () => {
      rawX.set(0);
      rawY.set(0);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [rawX, rawY]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{ perspective: '1100px' }}
    >
      {/* Ambient diffused light pools that softly glow through the glass cards */}
      <div className="absolute left-[-8%] top-[12%] h-[380px] w-[380px] rounded-full bg-[#7621B0]/18 blur-[130px]" />
      <div className="absolute right-[-6%] top-[24%] h-[360px] w-[360px] rounded-full bg-[#B600A8]/15 blur-[130px]" />
      <div className="absolute bottom-[4%] left-[28%] h-[320px] w-[420px] rounded-full bg-[#BE4C00]/12 blur-[140px]" />

      {/* 3D Chrome Metallic Sphere — top left */}
      <motion.div
        style={{ x: slowLeftX, y: slowY }}
        className="absolute left-[4%] top-[8%] sm:left-[6%]"
      >
        <motion.div
          animate={{ y: [0, -18, 0], rotate: [0, 14, 0] }}
          transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
          className="h-20 w-20 rounded-full border border-white/25 bg-gradient-to-br from-[#EDF4FA] via-[#6D798A] to-[#111319] shadow-[inset_-12px_-14px_26px_rgba(0,0,0,0.85),0_20px_50px_rgba(187,204,215,0.18)] sm:h-28 sm:w-28"
        />
      </motion.div>

      {/* 3D Tilted Double Gyroscope Ring — top right */}
      <motion.div
        style={{ x: slowRightX, y: deepY }}
        className="absolute right-[2%] top-[6%] sm:right-[6%]"
      >
        <div
          className="relative h-32 w-32 sm:h-44 sm:w-44"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <motion.div
            animate={{ rotateX: [64, 72, 64], rotateZ: [0, 360] }}
            transition={{
              rotateZ: { duration: 22, repeat: Infinity, ease: 'linear' },
              rotateX: { duration: 7, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="absolute inset-0 rounded-full border-[5px] border-[#BBCCD7]/35 shadow-[0_0_32px_rgba(187,204,215,0.16)]"
          />
          <motion.div
            animate={{ rotateY: [58, 68, 58], rotateZ: [360, 0] }}
            transition={{
              rotateZ: { duration: 16, repeat: Infinity, ease: 'linear' },
              rotateY: { duration: 6.5, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="absolute inset-4 rounded-full border-[3px] border-[#B600A8]/45 shadow-[0_0_26px_rgba(182,0,168,0.25)]"
          />
          <motion.div
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-[#F0E2FF] via-[#B600A8] to-[#18011F] shadow-[0_0_24px_rgba(182,0,168,0.75)]"
          />
        </div>
      </motion.div>

      {/* 3D Frosted Glass Rounded Cube — mid left */}
      <motion.div
        style={{ x: slowRightX, y: slowY }}
        className="absolute bottom-[28%] left-[2%] hidden sm:block md:left-[5%]"
      >
        <motion.div
          animate={{
            y: [0, 16, 0],
            rotateX: [18, 32, 18],
            rotateY: [-22, 12, -22],
            rotateZ: [-10, 6, -10],
          }}
          transition={{ duration: 9.5, repeat: Infinity, ease: 'easeInOut' }}
          className="h-20 w-20 rounded-3xl border border-white/20 bg-gradient-to-br from-[#7621B0]/45 via-[#B600A8]/20 to-white/[0.04] shadow-[inset_2px_2px_16px_rgba(255,255,255,0.2),0_24px_55px_rgba(118,33,176,0.28)] backdrop-blur-md md:h-24 md:w-24"
        />
      </motion.div>

      {/* 3D Warm Amber Floating Gem Diamond — bottom right */}
      <motion.div
        style={{ x: slowLeftX, y: deepY }}
        className="absolute bottom-[10%] right-[4%] sm:right-[7%]"
      >
        <motion.div
          animate={{
            y: [0, -16, 0],
            rotate: [45, 58, 45],
            rotateY: [0, 180, 360],
          }}
          transition={{
            y: { duration: 7.2, repeat: Infinity, ease: 'easeInOut' },
            rotate: { duration: 8, repeat: Infinity, ease: 'easeInOut' },
            rotateY: { duration: 14, repeat: Infinity, ease: 'linear' },
          }}
          className="h-16 w-16 rounded-xl border border-white/25 bg-gradient-to-br from-[#FFB273]/80 via-[#BE4C00]/65 to-[#2A0E24] shadow-[inset_2px_2px_12px_rgba(255,220,180,0.45),0_18px_45px_rgba(190,76,0,0.3)] sm:h-20 sm:w-20"
        />
      </motion.div>

      {/* 3D Small Glossy Steel Sphere — bottom left */}
      <motion.div
        style={{ x: slowLeftX, y: deepY }}
        className="absolute bottom-[8%] left-[12%] hidden md:block"
      >
        <motion.div
          animate={{ y: [0, -12, 0], x: [0, 8, 0] }}
          transition={{ duration: 6.4, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
          className="h-12 w-12 rounded-full border border-white/20 bg-gradient-to-br from-[#DCE8F2] via-[#536073] to-[#0D0F14] shadow-[inset_-6px_-8px_14px_rgba(0,0,0,0.85),0_10px_28px_rgba(187,204,215,0.16)]"
        />
      </motion.div>

      {/* Small floating luminous 3D particles */}
      <motion.div
        animate={{ y: [0, -14, 0], opacity: [0.45, 0.95, 0.45] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute left-[24%] top-[18%] h-2.5 w-2.5 rounded-full bg-[#B600A8] shadow-[0_0_18px_rgba(182,0,168,0.85)]"
      />
      <motion.div
        animate={{ y: [0, 12, 0], opacity: [0.4, 0.9, 0.4] }}
        transition={{ duration: 6.1, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
        className="absolute right-[22%] top-[52%] h-2 w-2 rounded-full bg-[#BBCCD7] shadow-[0_0_14px_rgba(187,204,215,0.85)]"
      />
      <motion.div
        animate={{ y: [0, -10, 0], opacity: [0.45, 0.95, 0.45] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 1.1 }}
        className="absolute bottom-[24%] right-[30%] h-2.5 w-2.5 rounded-full bg-[#BE4C00] shadow-[0_0_16px_rgba(190,76,0,0.85)]"
      />
    </div>
  );
}

export function HighlightsSection({ onOpenResume }: { onOpenResume: () => void }) {
  return (
    <section
      id="highlights"
      aria-label="Portfolio highlights"
      className="relative w-full overflow-hidden bg-[#0C0C0C] px-5 py-20 sm:px-8 sm:py-24 md:px-10 md:py-28"
    >
      {/* Subtle attractive 3D motion objects drifting behind the simple cards */}
      <Background3DObjects />

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Clean, minimal header */}
        <div className="mb-10 flex flex-col items-center gap-3 text-center sm:mb-12">
          <FadeIn delay={0} y={14}>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#BBCCD7] backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[#D96BFF]" />
              <span>At a Glance</span>
            </div>
          </FadeIn>

          <FadeIn delay={0.08} y={20}>
            <h2
              className="hero-heading font-black uppercase leading-none tracking-tight"
              style={{ fontSize: 'clamp(2.2rem, 6.2vw, 4.4rem)' }}
            >
              Highlights
            </h2>
          </FadeIn>

          <FadeIn delay={0.14} y={14}>
            <p className="max-w-lg text-sm font-light leading-relaxed text-[#D7E2EA]/72 sm:text-base">
              A quick snapshot of my background, internship experience, and core stack.
            </p>
          </FadeIn>
        </div>

        {/* Simple, clean glass Bento grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {/* Card 1: Minimal live-style code snippet (spans 2 columns) */}
          <FadeIn delay={0.1} y={20} className="md:col-span-2">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-white/12 bg-[#111217]/65 p-5 shadow-[0_16px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-colors duration-300 hover:border-white/25 sm:p-6">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]/80" />
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#BBCCD7]/65">
                  <Terminal className="h-3.5 w-3.5" />
                  karthik.ts
                </span>
              </div>

              <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-[#D7E2EA]/90 sm:text-[13px]">
                <code>
                  <span className="text-[#D96BFF]">const</span>{' '}
                  <span className="text-[#BBCCD7]">developer</span> = {'{\n'}
                  {'  '}name: <span className="text-[#FFB273]">&quot;{RESUME_DATA.fullName}&quot;</span>,
                  {'\n'}
                  {'  '}role: <span className="text-[#FFB273]">&quot;Web Developer &amp; AI Enthusiast&quot;</span>,
                  {'\n'}
                  {'  '}education: <span className="text-[#FFB273]">&quot;B.Tech ECE · 3rd Year&quot;</span>,
                  {'\n'}
                  {'  '}location: <span className="text-[#FFB273]">&quot;{RESUME_DATA.location}&quot;</span>,
                  {'\n'}
                  {'  '}focus: [<span className="text-[#9EE7C8]">&quot;React&quot;</span>,{' '}
                  <span className="text-[#9EE7C8]">&quot;Python&quot;</span>,{' '}
                  <span className="text-[#9EE7C8]">&quot;AI Apps&quot;</span>],{'\n'}
                  {'}'};
                  <span className="ml-1 inline-block h-3.5 w-1.5 animate-pulse bg-[#D96BFF] align-middle" />
                </code>
              </pre>
            </div>
          </FadeIn>

          {/* Card 2: Location & Status */}
          <FadeIn delay={0.16} y={20}>
            <div className="flex h-full flex-col justify-between gap-6 rounded-3xl border border-white/12 bg-[#111217]/65 p-5 shadow-[0_16px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-colors duration-300 hover:border-white/25 sm:p-6">
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/12 bg-white/[0.05] text-[#BBCCD7]">
                  <MapPin className="h-4 w-4" />
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.15em] text-emerald-300">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  Available
                </span>
              </div>

              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#BBCCD7]/60">
                  Based In
                </p>
                <h3 className="mt-1 text-xl font-semibold text-[#D7E2EA]">
                  {RESUME_DATA.location}
                </h3>
                <div className="mt-3 flex flex-wrap items-center gap-4">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1 text-xs font-medium uppercase tracking-[0.16em] text-[#D96BFF] transition-opacity hover:opacity-80"
                  >
                    Let&apos;s Connect
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={onOpenResume}
                    className="inline-flex items-center gap-1 text-xs font-medium uppercase tracking-[0.16em] text-[#BBCCD7] transition-opacity hover:opacity-80"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    Resume
                  </button>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Card 3: Education */}
          <FadeIn delay={0.2} y={20}>
            <div className="flex h-full flex-col justify-between gap-5 rounded-3xl border border-white/12 bg-[#111217]/65 p-5 shadow-[0_16px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-colors duration-300 hover:border-white/25 sm:p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/12 bg-white/[0.05] text-[#BBCCD7]">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#BBCCD7]/60">
                  Education
                </p>
                <h3 className="mt-1 text-lg font-semibold leading-snug text-[#D7E2EA]">
                  B.Tech · ECE (3rd Year)
                </h3>
                <p className="mt-1.5 text-xs font-light leading-relaxed text-[#D7E2EA]/68">
                  Narsimha Reddy Engineering College, Hyderabad
                </p>
              </div>
            </div>
          </FadeIn>

          {/* Card 4: Internship */}
          <FadeIn delay={0.24} y={20}>
            <div className="flex h-full flex-col justify-between gap-5 rounded-3xl border border-white/12 bg-[#111217]/65 p-5 shadow-[0_16px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-colors duration-300 hover:border-white/25 sm:p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/12 bg-white/[0.05] text-[#FFB273]">
                <Briefcase className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#BBCCD7]/60">
                  Internship
                </p>
                <h3 className="mt-1 text-lg font-semibold leading-snug text-[#D7E2EA]">
                  {RESUME_DATA.internship.organization}
                </h3>
                <p className="mt-1.5 text-xs font-light leading-relaxed text-[#D7E2EA]/68">
                  {RESUME_DATA.internship.role} · Full-stack web, Python &amp; SQL
                </p>
              </div>
            </div>
          </FadeIn>

          {/* Card 5: AI Focus / Projects link */}
          <FadeIn delay={0.28} y={20}>
            <div className="flex h-full flex-col justify-between gap-5 rounded-3xl border border-white/12 bg-[#111217]/65 p-5 shadow-[0_16px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-colors duration-300 hover:border-white/25 sm:p-6">
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/12 bg-white/[0.05] text-[#D96BFF]">
                  <Cpu className="h-5 w-5" />
                </div>
                <div className="flex items-end gap-1" aria-hidden="true">
                  {[12, 22, 16, 26, 14].map((h, i) => (
                    <motion.span
                      key={i}
                      animate={{ height: [h * 0.55, h, h * 0.65] }}
                      transition={{
                        duration: 1.4,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: i * 0.14,
                      }}
                      style={{ height: h }}
                      className="w-1 rounded-full bg-gradient-to-t from-[#7621B0] to-[#D96BFF]"
                    />
                  ))}
                </div>
              </div>
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#BBCCD7]/60">
                  Featured Focus
                </p>
                <h3 className="mt-1 text-lg font-semibold leading-snug text-[#D7E2EA]">
                  {RESUME_DATA.projects.length} Web &amp; AI Projects
                </h3>
                <a
                  href="#projects"
                  className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium uppercase tracking-[0.16em] text-[#BBCCD7] transition-opacity hover:opacity-75"
                >
                  Explore Work
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </FadeIn>

          {/* Card 6: Full-width clean tech stack strip */}
          <FadeIn delay={0.32} y={20} className="md:col-span-3">
            <div className="flex flex-col items-start gap-4 rounded-3xl border border-white/12 bg-[#111217]/65 p-5 shadow-[0_16px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <span className="shrink-0 text-[11px] font-medium uppercase tracking-[0.22em] text-[#BBCCD7]/65">
                Core Stack
              </span>
              <div className="flex flex-wrap gap-2">
                {STACK_PILLS.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-xs font-normal tracking-wide text-[#D7E2EA]/88 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#BBCCD7]/45 hover:bg-white/[0.08]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
