type LogoProps = {
  className?: string;
  mode?: "static" | "draw" | "nav"; // draw = loader, nav = hover effect
};

const parts = [
  {
    d: "M432.293 232.141V197L267 262.076L328.578 290.481L432.293 232.141Z",
    c: "var(--logo-a)",
  },
  {
    d: "M350.297 300.5L328.578 290.481L267 262.076V319.994L350.297 352.532V300.5Z",
    c: "var(--logo-b)",
  },
  {
    d: "M432.293 388.975V352.532L267 442.988V502.207L432.293 388.975Z",
    c: "var(--logo-a)",
  },
];

export function Logo({ className = "h-7 w-auto", mode = "static" }: LogoProps) {
  return (
    <svg
      viewBox="261 191 178 318"
      className={`logo logo-${mode} ${className}`}
      aria-hidden="true"
    >
      {/* the coloured shapes */}
      {parts.map((p, i) => (
        <path
          key={`f${i}`}
          className={`logo-fill logo-fill-${i + 1}`}
          d={p.d}
          fill={p.c}
        />
      ))}
      {/* the outlines (only for the animated versions) */}
      {mode !== "static" &&
        parts.map((p, i) => (
          <path key={`l${i}`} className="logo-line" d={p.d} pathLength={1} />
        ))}
    </svg>
  );
}