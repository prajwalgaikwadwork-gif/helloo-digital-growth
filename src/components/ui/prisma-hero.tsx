import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowRight, Menu, X } from "lucide-react";
import { useRef, useState, type CSSProperties } from "react";

interface WordsPullUpProps {
  text: string;
  className?: string;
  showAsterisk?: boolean;
  style?: CSSProperties;
}

export const WordsPullUp = ({ text, className = "", showAsterisk = false, style }: WordsPullUpProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const reduceMotion = useReducedMotion();
  const words = text.split(" ");

  return (
    <div ref={ref} className={`inline-flex flex-wrap ${className}`} style={style}>
      {words.map((word, i) => {
        const isLast = i === words.length - 1;
        return (
          <motion.span
            key={`${word}-${i}`}
            initial={reduceMotion ? false : { y: 24, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.65, delay: reduceMotion ? 0 : i * 0.09, ease: [0.16, 1, 0.3, 1] }}
            className="relative inline-block"
            style={{ marginRight: isLast ? 0 : "0.22em" }}
          >
            {word}
            {showAsterisk && isLast && <span className="absolute -right-[0.25em] top-[0.58em] text-[0.3em] text-[#8AD6CD]">*</span>}
          </motion.span>
        );
      })}
    </div>
  );
};

interface Segment {
  text: string;
  className?: string;
}

interface WordsPullUpMultiStyleProps {
  segments: Segment[];
  className?: string;
  style?: CSSProperties;
}

export const WordsPullUpMultiStyle = ({ segments, className = "", style }: WordsPullUpMultiStyleProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const reduceMotion = useReducedMotion();
  const words: { word: string; className?: string }[] = [];
  segments.forEach((segment) => {
    segment.text.split(" ").forEach((word) => {
      if (word) words.push({ word, className: segment.className });
    });
  });

  return (
    <div ref={ref} className={`inline-flex flex-wrap ${className}`} style={style}>
      {words.map((word, i) => (
        <motion.span
          key={`${word.word}-${i}`}
          initial={reduceMotion ? false : { y: 20, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: reduceMotion ? 0 : i * 0.07, ease: [0.16, 1, 0.3, 1] }}
          className={`inline-block ${word.className ?? ""}`}
          style={{ marginRight: "0.24em" }}
        >
          {word.word}
        </motion.span>
      ))}
    </div>
  );
};

const navItems = [
  { label: "Services", href: "#services" },
  { label: "Our work", href: "#work" },
  { label: "Approach", href: "#approach" },
  { label: "Contact", href: "#contact" },
];

export const PrismaHero = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <section id="home" className="hero-shell relative min-h-[760px] h-[min(900px,100svh)] w-full overflow-hidden bg-[#092E32] text-[#F5F6F3]">
      {/* Ambient visual field: intentionally abstract so the agency brand, not stock imagery, leads. */}
      <div className="hero-orb hero-orb-one" aria-hidden="true" />
      <div className="hero-orb hero-orb-two" aria-hidden="true" />
      <div className="hero-grid-texture pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="hero-grain pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#061F22]/20 via-transparent to-[#061F22]/80" aria-hidden="true" />

      <nav className="relative z-20 mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 py-6 sm:px-8 lg:px-12" aria-label="Main navigation">
        <a href="#home" className="group inline-flex items-center gap-3" aria-label="HELLO Digital Growth home">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-[#F5F6F3] text-sm font-extrabold tracking-[-0.08em] text-[#007880]">H.</span>
          <span className="leading-[1.05]">
            <span className="block font-display text-[17px] font-bold tracking-[-0.04em]">HELLO</span>
            <span className="mt-1 block text-[9px] font-semibold tracking-[0.2em] text-[#9FCBC5]">DIGITAL GROWTH</span>
          </span>
        </a>

        <div className="hidden items-center gap-9 md:flex">
          {navItems.map((item) => (
            <a key={item.label} href={item.href} className="text-[13px] font-medium text-[#D0E2DE] transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8AD6CD]">
              {item.label}
            </a>
          ))}
        </div>
        <a href="#contact" className="hidden items-center gap-2 rounded-full border border-[#B8D9D3]/35 px-5 py-3 text-xs font-semibold text-white transition-colors hover:border-[#8AD6CD] hover:bg-white/10 md:inline-flex">
          Start a conversation <ArrowRight className="h-3.5 w-3.5" />
        </a>
        <button type="button" className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white md:hidden" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="absolute left-4 right-4 top-[78px] z-30 rounded-2xl border border-white/15 bg-[#082A2E]/95 p-5 shadow-2xl backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)} className="py-1 text-sm text-[#E4F0ED]">{item.label}</a>
            ))}
          </div>
        </div>
      )}

      <div className="relative z-10 mx-auto flex h-[calc(100%-88px)] w-full max-w-[1440px] flex-col justify-end px-5 pb-8 sm:px-8 sm:pb-10 lg:px-12 lg:pb-12">
        <div className="mb-8 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.19em] text-[#A9D1CA] sm:text-xs">
          <span className="h-px w-8 bg-[#8AD6CD]" />
          Strategy, performance & connected systems
        </div>
        <div className="grid grid-cols-1 items-end gap-9 lg:grid-cols-[1.35fr_0.65fr] lg:gap-16">
          <div>
            <h1 className="max-w-[1000px] font-display text-[clamp(4rem,12.4vw,11.8rem)] font-semibold leading-[0.78] tracking-[-0.095em] text-[#F5F6F3]">
              <WordsPullUp text="HELLO" showAsterisk />
              <span className="mt-3 block text-[0.39em] font-medium leading-[0.96] tracking-[-0.065em] text-[#A9D1CA]">
                <WordsPullUp text="Digital Growth" />
              </span>
            </h1>
          </div>
          <div className="max-w-[390px] pb-1 lg:pb-3">
            <motion.p
              initial={reduceMotion ? false : { y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-[36ch] text-sm leading-[1.55] text-[#D2E3DF] sm:text-base"
            >
              We connect performance marketing, automation and clear measurement to turn digital attention into meaningful business progress.
            </motion.p>
            <motion.div
              initial={reduceMotion ? false : { y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <a href="#work" className="group inline-flex items-center gap-3 rounded-full bg-[#BCE5DD] py-1.5 pl-5 pr-1.5 text-sm font-bold text-[#07383B] transition-transform hover:translate-y-[-2px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                Explore our work
                <span className="grid h-9 w-9 place-items-center rounded-full bg-[#07383B] text-white transition-transform group-hover:rotate-[-45deg]"><ArrowRight size={16} /></span>
              </a>
              <a href="#services" className="inline-flex items-center gap-2 px-2 py-3 text-sm font-medium text-[#E2EFEC] hover:text-white">
                What we do <ArrowDownRight size={15} />
              </a>
            </motion.div>
          </div>
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5 text-[10px] font-medium uppercase tracking-[0.16em] text-[#A9C9C4] sm:mt-16">
          <span>Independent growth practice</span>
          <span>Powered by HELLO Online Store</span>
          <span className="hidden sm:inline">Nagpur · India</span>
        </div>
      </div>
    </section>
  );
};
