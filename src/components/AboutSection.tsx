import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText } from 'lucide-react';
import { CORNER_ICONS, RESUME_DATA } from '../data/resumeData';
import { ContactButton } from './ui/ActionButtons';
import { AnimatedText } from './ui/AnimatedText';
import { FadeIn } from './ui/FadeIn';

function CornerSculpture({
  src,
  fallbackVariant,
  className,
}: {
  src: string;
  fallbackVariant: 'moon' | 'cube' | 'torus' | 'sphere';
  className: string;
}) {
  const [failed, setFailed] = useState(false);

  if (!failed) {
    return (
      <img
        src={src}
        alt=""
        aria-hidden="true"
        loading="lazy"
        onError={() => setFailed(true)}
        className={className}
      />
    );
  }

  // Polished CSS 3D geometric fallback when external Figma CDN is unreachable
  if (fallbackVariant === 'moon') {
    return (
      <div
        aria-hidden="true"
        className={`${className} aspect-square rounded-full bg-gradient-to-br from-[#DCE6EE] via-[#646973] to-[#121418] opacity-75 shadow-[inset_-14px_-18px_28px_rgba(0,0,0,0.85),0_0_50px_rgba(187,204,215,0.16)]`}
      />
    );
  }
  if (fallbackVariant === 'cube') {
    return (
      <div
        aria-hidden="true"
        className={`${className} aspect-square rotate-12 rounded-3xl border border-white/15 bg-gradient-to-br from-[#7621B0]/60 via-[#221F2D] to-[#0C0C0C] opacity-80 shadow-2xl`}
      />
    );
  }
  if (fallbackVariant === 'torus') {
    return (
      <div
        aria-hidden="true"
        className={`${className} aspect-square rounded-full border-[18px] border-[#BBCCD7]/35 bg-transparent opacity-75 shadow-[inset_0_0_24px_rgba(0,0,0,0.8),0_0_40px_rgba(182,0,168,0.16)] sm:border-[24px]`}
      />
    );
  }
  return (
    <div
      aria-hidden="true"
      className={`${className} aspect-square -rotate-6 rounded-[2rem] border border-white/15 bg-gradient-to-tl from-[#BE4C00]/50 via-[#7621B0]/35 to-[#BBCCD7]/25 opacity-75 shadow-2xl`}
    />
  );
}

export function AboutSection({ onOpenResume }: { onOpenResume: () => void }) {
  return (
    <section
      id="about"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#0C0C0C] px-5 py-20 sm:px-8 md:px-10"
    >
      {/* Four decorative corner 3D sculptures with gentle floating drift */}
      <FadeIn
        delay={0.1}
        x={-80}
        y={0}
        duration={0.9}
        className="pointer-events-none absolute left-[2%] top-[5%] w-[96px] opacity-85 sm:left-[3%] sm:w-[140px] md:left-[4%] md:w-[180px]"
      >
        <motion.div
          animate={{ y: [0, -14, 0], rotate: [0, 4, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        >
          <CornerSculpture src={CORNER_ICONS.moon} fallbackVariant="moon" className="w-full object-contain" />
        </motion.div>
      </FadeIn>

      <FadeIn
        delay={0.25}
        x={-80}
        y={0}
        duration={0.9}
        className="pointer-events-none absolute bottom-[6%] left-[3%] w-[92px] opacity-85 sm:left-[6%] sm:w-[130px] md:left-[8%] md:w-[165px]"
      >
        <motion.div
          animate={{ y: [0, 12, 0], rotate: [0, -8, 0] }}
          transition={{ duration: 6.4, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
        >
          <CornerSculpture src={CORNER_ICONS.object} fallbackVariant="cube" className="w-full object-contain" />
        </motion.div>
      </FadeIn>

      <FadeIn
        delay={0.15}
        x={80}
        y={0}
        duration={0.9}
        className="pointer-events-none absolute right-[2%] top-[5%] w-[96px] opacity-85 sm:right-[3%] sm:w-[140px] md:right-[4%] md:w-[180px]"
      >
        <motion.div
          animate={{ y: [0, 14, 0], rotate: [0, -6, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
        >
          <CornerSculpture src={CORNER_ICONS.lego} fallbackVariant="torus" className="w-full object-contain" />
        </motion.div>
      </FadeIn>

      <FadeIn
        delay={0.3}
        x={80}
        y={0}
        duration={0.9}
        className="pointer-events-none absolute bottom-[6%] right-[3%] w-[104px] opacity-85 sm:right-[6%] sm:w-[145px] md:right-[8%] md:w-[185px]"
      >
        <motion.div
          animate={{ y: [0, -16, 0], rotate: [0, 6, 0] }}
          transition={{ duration: 7.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
        >
          <CornerSculpture src={CORNER_ICONS.group} fallbackVariant="sphere" className="w-full object-contain" />
        </motion.div>
      </FadeIn>

      {/* Centered content stack */}
      <div className="relative z-10 flex flex-col items-center gap-16 text-center sm:gap-20 md:gap-24">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn delay={0} y={40}>
            <h2
              className="hero-heading text-center font-black uppercase leading-none tracking-tight"
              style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
            >
              About me
            </h2>
          </FadeIn>

          <AnimatedText
            text={RESUME_DATA.aboutParagraph}
            className="max-w-[560px] text-center font-medium leading-relaxed text-[#D7E2EA]"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
          />

          <p className="max-w-[560px] text-xs font-light uppercase tracking-[0.18em] text-[#D7E2EA]/65 sm:text-sm">
            {RESUME_DATA.education.institution} · {RESUME_DATA.education.status}
          </p>
        </div>

        <FadeIn delay={0.15} y={20} className="flex flex-wrap items-center justify-center gap-4">
          <ContactButton href="#contact" />
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 border-[#D7E2EA]/80 px-6 py-3 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] transition-all duration-200 hover:bg-[#D7E2EA]/10 active:scale-[0.98] sm:px-9 sm:py-3.5 sm:text-sm md:px-10 md:py-4 md:text-base"
          >
            <FileText className="h-4 w-4" />
            <span>Resume</span>
          </button>
        </FadeIn>
      </div>
    </section>
  );
}
