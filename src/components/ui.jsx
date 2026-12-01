/* eslint-disable react-refresh/only-export-components */
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

/*
  Shared building blocks for the site's look:
  - Mark: the small two-shape brand mark shown above key headings
  - PillLink / PillAnchor: rounded "pill" buttons (solid, outline, light)
  - AccentRule: the short line under a heading
  - Reveal + useInView: fade content in as it scrolls into view
*/

/* Small decorative mark: a cyan quarter-circle and a steel-blue square */
export function Mark({ className = "" }) {
  return (
    <span aria-hidden="true" className={`inline-flex items-end gap-1 ${className}`}>
      <span className="h-5 w-5 rounded-tl-full bg-cyan" />
      <span className="h-5 w-5 rounded-[3px] bg-steel/80" />
    </span>
  );
}

export function AccentRule({ className = "" }) {
  return <span aria-hidden="true" className={`block h-0.5 w-12 bg-cyan ${className}`} />;
}

const pillBase =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2";

const pillVariants = {
  // Solid brand blue
  solid: "bg-steel text-white hover:bg-navy hover:shadow-lg",
  // Bright cyan, for use on photos and dark backgrounds
  cyan: "bg-cyan text-navy hover:bg-white hover:shadow-lg",
  // Thin dark outline on white backgrounds
  outline: "border border-ink/70 text-ink hover:border-steel hover:bg-steel hover:text-white",
  // Thin white outline on photos / dark backgrounds
  light: "border border-white/80 text-white hover:bg-white hover:text-navy",
  // Frosted glass, for use over video and photos
  glass: "border border-white/25 bg-white/10 text-white backdrop-blur-md hover:bg-white hover:text-navy",
};

export function pillClass(variant = "solid", extra = "") {
  return `${pillBase} ${pillVariants[variant]} ${extra}`;
}

export function PillLink({ to, variant = "solid", className = "", children, ...rest }) {
  return (
    <Link to={to} viewTransition className={pillClass(variant, className)} {...rest}>
      {children}
    </Link>
  );
}

export function PillAnchor({ href, variant = "solid", className = "", children, ...rest }) {
  return (
    <a href={href} className={pillClass(variant, className)} {...rest}>
      {children}
    </a>
  );
}

/* Centred section title in the light Montserrat style */
export function SectionTitle({ eyebrow, children, className = "" }) {
  return (
    <div className={`text-center ${className}`}>
      {eyebrow && (
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-steel">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl font-normal leading-tight text-ink sm:text-4xl">{children}</h2>
    </div>
  );
}

/* True once the element has scrolled into view (fires once) */
export function useInView(threshold = 0.2) {
  const ref = useRef(null);
  const [inView, setInView] = useState(() => typeof IntersectionObserver === "undefined");

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, inView];
}

/* Fades and lifts its children in when they scroll into view */
export function Reveal({ children, delay = 0, className = "", as: Tag = "div" }) {
  const [ref, inView] = useInView(0.15);
  return (
    <Tag
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out motion-reduce:transition-none ${
        inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      } ${className}`}
    >
      {children}
    </Tag>
  );
}
