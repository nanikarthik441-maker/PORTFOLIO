import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Code2, Cpu, Sparkles } from 'lucide-react';
import heroCenter from '../assets/hero-portrait.jpg';
import heroLeft from '../assets/hero-left.jpg';
import heroRight from '../assets/hero-right.jpg';
import { RESUME_DATA } from '../data/resumeData';
import { ContactButton } from './ui/ActionButtons';
import { FadeIn } from './ui/FadeIn';

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

type Expression = 'left' | 'center' | 'right';

export function HeroSection() {
  const [expression, setExpression] = useState<Expression>('center');

  // Normalized cursor position (-1 to +1)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springX = useSpring(rawX, { stiffness: 120, damping: 20, mass: 0.5 });
  const springY = useSpring(rawY, { stiffness: 120, damping: 20, mass: 0.5 });

  // Portrait 3D tilt & gentle drift toward cursor
  const portraitX = useTransform(springX, [-1, 1], [-18, 18]);
  const portraitY = useTransform(springY, [-1, 1], [-6, 8]);
  const rotateY = useTransform(springX, [-1, 1], [-8, 8]);
  const rotateX = useTransform(springY, [-1, 1], [4, -4]);

  // Subtle counter-parallax for headline and floating ambient shapes
  const headlineX = useTransform(springX, [-1, 1], [-14, 14]);
  const headlineY = useTransform(springY, [-1, 1], [-5, 5]);
  const floatLeftX = useTransform(springX, [-1, 1], [14, -14]);
  const floatRightX = useTransform(springX, [-1, 1], [-16, 16]);
  const floatY = useTransform(springY, [-1, 1], [10, -10]);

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

      if (nx < -0.18) {
        setExpression('left');
      } else if (nx > 0.18) {
        setExpression('right');
      } else {
        setExpression('center');
      }
    };

    const handleLeave = () => {
      rawX.set(0);
      rawY.set(0);
      setExpression('center');
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [rawX, rawY]);

  const portraitMask =
    'linear-gradient(to bottom, transparent 0%, black 4%, black 82%, transparent 100%), linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)';

  return (
    <section
      id="top"
      className="relative flex h-[100svh] min-h-[640px] w-full flex-col overflow-hidden bg-[#0C0C0C]"
    >
      {/* Ambient background glow lights */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-10%] top-[20%] h-[340px] w-[340px] rounded-full bg-[#7621B0]/14 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-8%] top-[26%] h-[360px] w-[360px] rounded-full bg-[#B600A8]/12 blur-[130px]"
      />

      {/* Attractive floating ambient 3D-inspired objects with cursor parallax */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <motion.div
          style={{ x: floatLeftX, y: floatY }}
          className="absolute left-[4%] top-[36%] hidden sm:block md:left-[7%]"
        >
          <motion.div
            animate={{ y: [0, -16, 0], rotate: [0, 12, 0] }}
            transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
            className="h-14 w-14 rounded-full border border-white/20 bg-gradient-to-br from-[#DCE8F2] via-[#586375] to-[#121418] shadow-[inset_-8px_-10px_20px_rgba(0,0,0,0.8),0_0_40px_rgba(187,204,215,0.2)] md:h-20 md:w-20"
          />
        </motion.div>

        <motion.div
          style={{ x: floatLeftX }}
          className="absolute bottom-[28%] left-[4%] hidden lg:block"
        >
          <motion.div
            animate={{ y: [0, 12, 0], rotate: [-4, -1, -4] }}
            transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
            className="flex items-center gap-2 rounded-2xl border border-white/15 bg-white/[0.05] px-3.5 py-2 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] shadow-xl backdrop-blur-md"
          >
            <Code2 className="h-4 w-4 text-[#BBCCD7]" />
            <span>Full Stack</span>
          </motion.div>
        </motion.div>

        <motion.div
          animate={{ y: [0, -12, 0], opacity: [0.55, 1, 0.55] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute left-[18%] top-[56%] h-3 w-3 rounded-full bg-[#B600A8] shadow-[0_0_18px_rgba(182,0,168,0.85)]"
        />

        <motion.div
          style={{ x: floatRightX, y: floatY }}
          className="absolute right-[4%] top-[34%] hidden sm:block md:right-[7%]"
        >
          <motion.div
            animate={{ rotate: [0, 360], y: [0, -10, 0] }}
            transition={{
              rotate: { duration: 28, repeat: Infinity, ease: 'linear' },
              y: { duration: 8, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="h-20 w-20 rounded-full border-[3px] border-dashed border-[#BBCCD7]/30 md:h-28 md:w-28"
          />
        </motion.div>

        <motion.div
          style={{ x: floatRightX }}
          className="absolute bottom-[28%] right-[5%] hidden sm:block md:right-[8%]"
        >
          <motion.div
            animate={{ y: [0, -14, 0], rotate: [12, 24, 12] }}
            transition={{ duration: 6.8, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
            className="h-12 w-12 rounded-2xl border border-white/20 bg-gradient-to-br from-[#B600A8]/55 via-[#7621B0]/40 to-[#BE4C00]/50 shadow-[0_12px_36px_rgba(182,0,168,0.28)] md:h-16 md:w-16"
          />
        </motion.div>

        <motion.div
          style={{ x: floatRightX }}
          className="absolute right-[4%] top-[52%] hidden lg:block"
        >
          <motion.div
            animate={{ y: [0, 12, 0], rotate: [3, 0, 3] }}
            transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
            className="flex items-center gap-2 rounded-2xl border border-white/15 bg-white/[0.05] px-3.5 py-2 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] shadow-xl backdrop-blur-md"
          >
            <Cpu className="h-4 w-4 text-[#D79BFF]" />
            <span>AI Projects</span>
          </motion.div>
        </motion.div>

        <motion.div
          animate={{ y: [0, -10, 0], opacity: [0.65, 1, 0.65] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute right-[12%] top-[24%] flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-[#BBCCD7] backdrop-blur-sm sm:right-[22%]"
        >
          <Sparkles className="h-3.5 w-3.5" />
        </motion.div>

        <motion.div
          animate={{ y: [0, 10, 0], scale: [1, 1.12, 1] }}
          transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
          className="absolute bottom-[30%] left-[22%] h-2.5 w-2.5 rounded-full bg-[#BE4C00] shadow-[0_0_16px_rgba(190,76,0,0.9)]"
        />
      </div>

      {/* Row 1: Top horizontal nav bar */}
      <FadeIn delay={0} y={-20} as="header" className="relative z-30 w-full">
        <nav
          aria-label="Primary navigation"
          className="flex w-full items-center justify-between px-6 pt-5 md:px-10 md:pt-7"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium uppercase tracking-wider text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70 md:text-lg lg:text-[1.4rem]"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </FadeIn>

      {/* Row 2: Massive gradient headline with subtle floating drift, cursor parallax & metallic sheen */}
      <div className="relative z-20 mt-2 w-full shrink-0 overflow-hidden px-4 sm:px-6 md:mt-1">
        <FadeIn delay={0.12} y={32}>
          <motion.div style={{ x: headlineX, y: headlineY, willChange: 'transform' }}>
            <motion.h1
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
              className="hero-heading-animated w-full select-none whitespace-nowrap text-center text-[8.4vw] font-black uppercase leading-[0.9] tracking-tight sm:text-[8.2vw] md:text-[7.8vw] lg:text-[7.6vw]"
            >
              {RESUME_DATA.headlineLine}
            </motion.h1>
          </motion.div>
        </FadeIn>
      </div>

      {/* Row 3: Close-medium, prominent interactive cursor-tracking portrait extending down to bottom edge */}
      <div className="relative z-10 flex min-h-0 flex-1 w-full items-end justify-center overflow-hidden px-2 sm:px-4">
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex h-full w-full items-end justify-center"
          style={{ perspective: 950 }}
        >
          <motion.div
            style={{ x: portraitX, y: portraitY, rotateY, rotateX, willChange: 'transform' }}
            className="relative flex h-full w-auto max-w-[94vw] aspect-[4/5] items-end justify-center sm:aspect-[5/6]"
          >
            {/* Subtle rotating halo rings behind shoulders */}
            <motion.div
              aria-hidden="true"
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
              className="pointer-events-none absolute top-[6%] left-1/2 h-[78%] aspect-square -translate-x-1/2 rounded-full border border-[#BBCCD7]/20"
            />
            <motion.div
              aria-hidden="true"
              animate={{ rotate: -360 }}
              transition={{ duration: 54, repeat: Infinity, ease: 'linear' }}
              className="pointer-events-none absolute top-[1%] left-1/2 h-[88%] aspect-square -translate-x-1/2 rounded-full border border-dashed border-[#B600A8]/24"
            />

            {/* Soft backlighting aura */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-[10%] bottom-[10%] top-[10%] rounded-full bg-gradient-to-tr from-[#BBCCD7]/20 via-[#7621B0]/24 to-[#B600A8]/22 blur-3xl"
            />

            {/* Three pixel-aligned expression portraits framed as a larger medium close-up */}
            <div
              className="relative h-full w-full overflow-hidden"
              style={{
                maskImage: portraitMask,
                maskComposite: 'intersect',
                WebkitMaskImage: portraitMask,
                WebkitMaskComposite: 'source-in',
              }}
            >
              <img
                src={heroCenter}
                alt="AI-stylized studio portrait of Nakka Karthik looking straight ahead"
                className="absolute inset-0 h-full w-full origin-[50%_20%] scale-[1.2] select-none object-cover object-[50%_18%] brightness-[1.1] contrast-[1.05] transition-opacity duration-300 ease-out sm:scale-[1.22]"
                style={{ opacity: expression === 'center' ? 1 : 0 }}
              />
              <img
                src={heroLeft}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 h-full w-full origin-[50%_20%] scale-[1.2] select-none object-cover object-[50%_18%] brightness-[1.1] contrast-[1.05] transition-opacity duration-300 ease-out sm:scale-[1.22]"
                style={{ opacity: expression === 'left' ? 1 : 0 }}
              />
              <img
                src={heroRight}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 h-full w-full origin-[50%_20%] scale-[1.2] select-none object-cover object-[50%_18%] brightness-[1.1] contrast-[1.05] transition-opacity duration-300 ease-out sm:scale-[1.22]"
                style={{ opacity: expression === 'right' ? 1 : 0 }}
              />
            </div>

            {/* Smooth bottom edge fade into #0C0C0C */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0C0C0C] via-[#0C0C0C]/75 to-transparent"
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom corner controls overlaid cleanly so portrait gets maximum vertical height */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex w-full items-end justify-between gap-4 bg-gradient-to-t from-[#0C0C0C]/90 via-[#0C0C0C]/35 to-transparent px-6 pb-6 pt-10 sm:bg-none sm:pb-7 sm:pt-0 md:px-10 md:pb-8">
        <FadeIn delay={0.35} y={20} className="pointer-events-auto">
          <p
            className="max-w-[175px] font-light uppercase leading-snug tracking-wide text-[#D7E2EA] drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] sm:max-w-[230px] md:max-w-[290px]"
            style={{ fontSize: 'clamp(0.72rem, 1.25vw, 1.15rem)' }}
          >
            {RESUME_DATA.heroSubtitle}
          </p>
        </FadeIn>

        <FadeIn delay={0.5} y={20} className="pointer-events-auto shrink-0">
          <ContactButton href="#contact" />
        </FadeIn>
      </div>
    </section>
  );
}
