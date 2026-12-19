// Each post picks a colour in the admin; text colour stays readable on it
export const TILE: Record<string, { bg: string; fg: string }> = {
  purple: { bg: "#4b23c9", fg: "#ffffff" },
  blue: { bg: "#1f5eff", fg: "#ffffff" },
  green: { bg: "#0e8f62", fg: "#ffffff" },
  yellow: { bg: "#f4c430", fg: "#14110a" },
  orange: { bg: "#ff5a1f", fg: "#ffffff" },
  red: { bg: "#d9263a", fg: "#ffffff" },
  pink: { bg: "#e0197d", fg: "#ffffff" },
  black: { bg: "#111014", fg: "#ffffff" },
};
export const tile = (c: string) => TILE[c] ?? TILE.purple;

export const when = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" }).format(
    new Date(iso)
  );