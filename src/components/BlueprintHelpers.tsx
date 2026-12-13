import React, { useState, useEffect, useRef } from 'react';
import { useInView } from 'framer-motion';

export const Crosshair: React.FC<{ className?: string }> = () => null;

export const AnimatedCounter: React.FC<{
  target: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}> = ({ target, suffix = '', prefix = '', duration = 1400 }) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start: number | null = null;
    let raf: number;
    const step = (ts: number) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(eased * target));
      if (progress < 1) {
        raf = requestAnimationFrame(step);
      }
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [isInView, target, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {val}
      {suffix}
    </span>
  );
};

export const SectionHeader: React.FC<{
  eyebrow?: string;
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  tone?: 'light' | 'dark';
}> = ({ eyebrow, title, subtitle, action, tone = 'light' }) => {
  const isDark = tone === 'dark';

  return (
    <div className="mb-5 sm:mb-7 flex flex-col md:flex-row md:items-end justify-between gap-4">
      <div>
        {eyebrow && (
          <div
            className={`text-xs font-semibold uppercase tracking-[0.08em] mb-1.5 ${
              isDark ? 'text-[#E6DFD3]' : 'text-[#665D53]'
            }`}
          >
            {eyebrow}
          </div>
        )}
        <h2
          className={`font-serif text-2xl sm:text-4xl font-medium tracking-tight leading-[1.12] ${
            isDark ? 'text-[#FAF7F2]' : 'text-[#26221E]'
          }`}
        >
          {title}
        </h2>
        {subtitle && (
          <p
            className={`mt-1.5 text-sm sm:text-base max-w-xl leading-relaxed ${
              isDark ? 'text-[#E6DFD3]' : 'text-[#5C544B]'
            }`}
          >
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
};

export const SpotlightCard: React.FC<{
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  enableTilt?: boolean;
}> = ({ children, className, onClick }) => (
  <div onClick={onClick} className={className}>
    {children}
  </div>
);
