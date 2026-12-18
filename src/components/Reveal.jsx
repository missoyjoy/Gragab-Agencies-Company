import { useInView } from "../hooks/useInView";

const HIDDEN = {
  up: "translate-y-8 opacity-0",
  right: "translate-x-28 opacity-0",
  left: "-translate-x-28 opacity-0",
  farRight: "translate-x-72 opacity-0",
  farLeft: "-translate-x-72 opacity-0",
};

/* Slides / fades its children in when they scroll into view */
export default function Reveal({
  children,
  from = "up",
  far = false,
  delay = 0,
  duration = 1100,
  className = "",
}) {
  const [ref, inView] = useInView(0.15);

  const hidden =
    from === "up"
      ? HIDDEN.up
      : from === "right"
      ? far ? HIDDEN.farRight : HIDDEN.right
      : far ? HIDDEN.farLeft : HIDDEN.left;

  const style = { transitionDelay: `${delay}ms`, transitionDuration: `${duration}ms` };
  const motion = `transition-all ease-out motion-reduce:transition-none ${
    inView ? "translate-x-0 translate-y-0 opacity-100" : hidden
  }`;

  if (from === "up") {
    return (
      <div ref={ref} style={style} className={`${motion} ${className}`}>
        {children}
      </div>
    );
  }

  // Sideways: watch an outer box that does not move. If the moving box itself were
  // watched, it could start outside the screen, never count as "in view" and stay
  // hidden for good.
  return (
    <div ref={ref} className={className}>
      <div style={style} className={`h-full ${motion}`}>
        {children}
      </div>
    </div>
  );
}
