export function Logo({ className = "h-7 w-auto" }: { className?: string }) {
  return (
    <svg viewBox="267 197 166 306" className={className} aria-hidden="true">
      <path
        d="M432.293 232.141V197L267 262.076L328.578 290.481L432.293 232.141Z"
        fill="var(--logo-a)"
      />
      <path
        d="M350.297 300.5L328.578 290.481L267 262.076V319.994L350.297 352.532V300.5Z"
        fill="var(--logo-b)"
      />
      <path
        d="M432.293 388.975V352.532L267 442.988V502.207L432.293 388.975Z"
        fill="var(--logo-a)"
      />
    </svg>
  );
}