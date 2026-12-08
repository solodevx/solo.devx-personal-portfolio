export type Commit = {
  hash: string; // decorative git-style id
  ref: string; // the label in brackets
  title: string;
  role: string;
  details: string[]; // shown when the line is clicked
};

export const experience: Commit[] = [
  {
    hash: "7c1e9a4",
    ref: "HEAD → present · 2026",
    title: "Taka Signature Spaces Ltd",
    role: "Contract web developer · remote",
    details: [
      "Building the company's web presence from Lagos for a Benin City team.",
    ],
  },
  {
    hash: "b42f0d1",
    ref: "2024 → present",
    title: "Gilbert Constructions",
    role: "Contract web developer · remote",
    details: [
      "Designed, built and maintain gilbertconstructions.com.ng.",
      "Next.js, Tailwind CSS, Framer Motion.",
    ],
  },
  {
    hash: "e98a3c7",
    ref: "May → Oct 2024",
    title: "7UP Bottling Company · Benin plant",
    role: "IT operator / analyst · contract",
    details: ["IT operations and support at the Benin plant."],
  },
  {
    hash: "51d6b2e",
    ref: "2022 → 2023",
    title: "NYSC · National Assembly, Abuja",
    role: "National Youth Service",
    details: ["Primary assignment at the National Assembly."],
  },
  {
    hash: "0a7f19c",
    ref: "2019",
    title: "git init solo.devx",
    role: "Started freelancing",
    details: [
      "Took on my first web projects while managing a spa.",
      "Grew from small sites to full-stack client work.",
    ],
  },
  {
    hash: "3e2c8f5",
    ref: "2015 → 2020",
    title: "University of Benin",
    role: "B.Sc. Computer Science",
    details: ["Graduated 2019/2020 session."],
  },
];