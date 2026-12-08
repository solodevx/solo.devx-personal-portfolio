type LogoProps = { className?: string; draw?: boolean };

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

export function Logo({ className = "h-7 w-auto", draw = false }: LogoProps) {
  return (
    <svg
      viewBox="267 197 166 306"
      className={`${className} ${draw ? "logo-draw" : ""}`}
      aria-hidden="true"
    >
      {parts.map((p, i) => (
        <path
          key={i}
          d={p.d}
          fill={p.c}
          {...(draw ? { stroke: p.c, pathLength: 1 } : {})}
        />
      ))}
    </svg>
  );
}