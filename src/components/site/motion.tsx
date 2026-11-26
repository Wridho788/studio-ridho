"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type UseScrollOptions,
  type Variants,
} from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

export const EASE = [0.22, 1, 0.36, 1] as const;
export const EASE_IO = [0.65, 0, 0.35, 1] as const;

/**
 * Motion vocabulary.
 *
 * The site is layered rather than busy: depth comes from scroll-linked
 * translation, staggered reveals with a varying rhythm, and hover states that
 * change what is on screen - not from every element moving at once.
 *
 * Rules:
 * - one entrance distance (16px) and one easing curve across the whole site;
 * - reveals are one-shot, so content never re-animates when scrolled back to;
 * - reduced-motion users get the final state immediately, with no movement.
 */

export function Reveal({
  children,
  className,
  delay = 0,
  y = 16,
  duration = 0.6,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
  as?: "div" | "li" | "section" | "article" | "span";
}) {
  const reduceMotion = useReducedMotion();
  const Component = motion[as];

  if (reduceMotion) {
    const Static = as;
    return <Static className={className}>{children}</Static>;
  }

  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px 0px -70px 0px" }}
      transition={{ duration, ease: EASE, delay }}
    >
      {children}
    </Component>
  );
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.62, ease: EASE } },
};

export function Stagger({
  children,
  className,
  as = "div",
  gap = 0.06,
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "ul" | "ol";
  gap?: number;
}) {
  const reduceMotion = useReducedMotion();
  const Component = motion[as];

  if (reduceMotion) {
    const Static = as;
    return <Static className={className}>{children}</Static>;
  }

  return (
    <Component
      className={className}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: gap, delayChildren: 0.04 } },
      }}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-70px 0px -70px 0px" }}
    >
      {children}
    </Component>
  );
}

export function StaggerItem({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li";
}) {
  const reduceMotion = useReducedMotion();
  const Component = motion[as];

  if (reduceMotion) {
    const Static = as;
    return <Static className={className}>{children}</Static>;
  }

  return (
    <Component className={className} variants={itemVariants}>
      {children}
    </Component>
  );
}

/**
 * Line-by-line heading reveal. Each line sits in an overflow-hidden mask so the
 * type appears to be set onto the page rather than faded in.
 */
export function LineReveal({
  lines,
  className,
  lineClassName,
  delay = 0,
  step = 0.075,
  duration = 0.85,
}: {
  lines: ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  step?: number;
  duration?: number;
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return (
      <span className={className}>
        {lines.map((line, index) => (
          <span key={index} className={`block ${lineClassName ?? ""}`}>
            {line}
          </span>
        ))}
      </span>
    );
  }

  return (
    <span className={className}>
      {lines.map((line, index) => (
        <span key={index} className="block overflow-hidden pb-[0.08em]">
          <motion.span
            className={`block ${lineClassName ?? ""}`}
            initial={{ y: "110%" }}
            animate={{ y: "0%" }}
            transition={{ duration, ease: EASE, delay: delay + index * step }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/**
 * Scroll-linked translation. `speed` is how far the layer travels across the
 * viewport as a fraction of its own height: positive drifts up, negative
 * drifts down. Layers that move at different speeds are what give the page
 * depth without anything animating on its own timer.
 */
export function Parallax({
  children,
  className,
  speed = 0.12,
  offset = ["start end", "end start"],
}: {
  children: ReactNode;
  className?: string;
  speed?: number;
  offset?: UseScrollOptions["offset"];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset });
  const y = useTransform(scrollYProgress, [0, 1], [`${speed * 100}%`, `${-speed * 100}%`]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={reduceMotion ? undefined : { y }}>{children}</motion.div>
    </div>
  );
}

/**
 * A readout that resolves from noise into its final text. Used once, on a
 * mono label, so the character of the type system shows up in the first
 * second rather than as decoration spread across the page.
 */
export function ScrambleText({
  text,
  className,
  delay = 0,
  duration = 900,
}: {
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
}) {
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState("");

  useEffect(() => {
    if (reduceMotion) return;

    const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/\\[]{}<>";
    let frame = 0;
    const total = Math.round(duration / 28);
    let timer: ReturnType<typeof setInterval>;

    const start = setTimeout(() => {
      timer = setInterval(() => {
        frame += 1;
        const settled = Math.floor((frame / total) * text.length);
        setDisplay(
          text
            .split("")
            .map((char, index) => {
              if (char === " ") return " ";
              if (index < settled) return char;
              return glyphs[Math.floor(Math.random() * glyphs.length)];
            })
            .join(""),
        );
        if (frame >= total) {
          clearInterval(timer);
          setDisplay(text);
        }
      }, 28);
    }, delay);

    return () => {
      clearTimeout(start);
      clearInterval(timer);
    };
  }, [text, delay, duration, reduceMotion]);

  const shown = reduceMotion ? text : display;

  return (
    <span className={className} aria-label={text}>
      <span aria-hidden="true">{shown}</span>
    </span>
  );
}

/**
 * A strip of words that scrolls continuously. Duplicated once so the loop is
 * seamless, and stopped entirely for reduced-motion users.
 */
export function Marquee({
  items,
  className = "",
  duration = 38,
}: {
  items: readonly string[];
  className?: string;
  duration?: number;
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return (
      <div className={`flex flex-wrap gap-x-8 gap-y-2 ${className}`}>
        {items.map((item) => (
          <span key={item} className="mono-label text-[10px] text-paper-faint">
            {item}
          </span>
        ))}
      </div>
    );
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        className="flex w-max"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration, ease: "linear", repeat: Infinity }}
      >
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
            {items.map((item) => (
              <span key={item} className="flex items-center">
                <span className="mono-label px-6 text-[10px] text-paper-faint">{item}</span>
                <span aria-hidden="true" className="h-1 w-1 rounded-[1px] bg-accent/70" />
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

/**
 * Scroll progress for the whole page, smoothed so it does not jitter.
 */
export function ScrollProgress({ className = "" }: { className?: string }) {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 30,
    mass: 0.28,
  });

  return (
    <motion.div
      aria-hidden="true"
      className={`origin-left bg-accent ${className}`}
      style={reduceMotion ? { scaleX: 0 } : { scaleX: progress }}
    />
  );
}
