export type Certificate = {
  year: number;
  name: string;
  issuer: string;
  verify?: string; // Credly link
};

export const certificates: Certificate[] = [
  {
    year: 2025,
    name: "IBM Front-End Developer Professional Certificate",
    issuer: "IBM · Coursera",
    verify: "https://www.credly.com/badges/4f903a83-ce99-43a2-aea6-ad2a100d44f9",
  },
];
