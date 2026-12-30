interface ContactButtonProps {
  href?: string;
  onClick?: () => void;
  label?: string;
  className?: string;
}

export function ContactButton({
  href = '#contact',
  onClick,
  label = 'Contact Me',
  className = '',
}: ContactButtonProps) {
  const baseClass = `contact-pill-btn inline-flex shrink-0 whitespace-nowrap items-center justify-center rounded-full px-6 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base font-medium uppercase tracking-widest text-white transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] ${className}`;

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={baseClass}>
        {label}
      </button>
    );
  }

  return (
    <a href={href} className={baseClass}>
      {label}
    </a>
  );
}

interface LiveProjectButtonProps {
  href?: string;
  onClick?: () => void;
  label?: string;
  className?: string;
}

export function LiveProjectButton({
  href,
  onClick,
  label = 'Live Project',
  className = '',
}: LiveProjectButtonProps) {
  const baseClass = `inline-flex shrink-0 whitespace-nowrap items-center justify-center rounded-full border-2 border-[#D7E2EA] px-6 py-2.5 sm:px-10 sm:py-3.5 text-xs sm:text-sm md:text-base font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors duration-200 hover:bg-[#D7E2EA]/10 active:scale-[0.98] ${className}`;

  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={baseClass}>
        {label}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={baseClass}>
      {label}
    </button>
  );
}
