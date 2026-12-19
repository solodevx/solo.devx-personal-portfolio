// Posts from other places (LinkedIn, Medium) to show under "Latest notes" on the home page.
// Medium posts also come in by themselves; listing one here keeps it showing even if Medium's feed is down.
// To add one: copy a block, change the words, put its picture in public/notes/.

export type Note = {
  title: string;
  where: "Medium" | "LinkedIn";
  date: string; // YYYY-MM-DD
  href: string;
  image: string;
  fit?: "cover" | "contain"; // contain = show the whole picture (good for illustrations)
};

export const pinnedNotes: Note[] = [
  {
    title: "I've been coding for about 4–6 years now, and I've seen every phase of the journey",
    where: "LinkedIn",
    date: "2026-05-05",
    href: "https://www.linkedin.com/feed/update/urn:li:activity:7457219251674787840/",
    image: "/notes/linkedin-post.webp",
    fit: "contain",
  },
  {
    title: "When AI Misses the Whole Picture: A Tailwind Debugging Story",
    where: "Medium",
    date: "2026-02-01",
    href: "https://medium.com/@chukwunnoso.isu/when-ai-misses-the-whole-picture-a-tailwind-debugging-story-fb0c1f30d2e5",
    image: "/notes/tailwind-debugging.webp",
  },
];