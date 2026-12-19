# solo.devx

The personal site of Solomon Isu (solo.devx): a developer in Lagos who builds websites and web apps, tests them for security, and writes about it.

**Live:** [solodevx.vercel.app](https://solodevx.vercel.app)

The site has three parts:

- **Main (`/`)**: who I am. Work, about, experience, certificates, the Breaker (security side), tools, the latest blog posts and a contact form.
- **Studio (`/studio`)**: solo.devx as a freelance studio. Services, client work, how I work, tools, client stories, FAQ, a quote form and an "after hours" section.
- **Blog (`/blog`, called Xcripte)**: notes on building, breaking and securing the web. Posts are written in a private admin page, and Medium posts show up by themselves.

## Versions

### v2.0 (this version)

A full rebuild on Next.js, in two "doors" plus a blog:

- **Main site:** BUILD IT. / BREAK IT. hero with a 3D avatar, live Lagos clock and spinning globe, project screenshots, experience as a git log, certificates, the Breaker (security side), latest blog posts, contact form with branded emails, and Solexy, an AI chat assistant.
- **Studio:** a space-themed page for freelance work: particle hero, services, case studies in an iPhone-style frame, a six-step "flight plan", a tools wheel around Earth, client stories, FAQ, a quote form that "beams" your message, an after-hours section with Spotify, and a spinning-Earth footer.
- **Blog (Xcripte):** colourful post grid, article pages, a private admin page for writing posts, Medium posts pulled in automatically, and a Substack newsletter.
- Light and dark mode, smooth scrolling, cookie-free stats, a privacy page and a custom 404.

### v1.0

The first version, built with React, Vite and Tailwind CSS. A single-page portfolio with a hero, about, projects, experience, testimonials and a contact form (sent with EmailJS). The code is kept under the [`v1.0`](https://github.com/solodevx/solo.devx-personal-portfolio/tree/v1.0) tag.

## Built with

[![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org) [![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=white)](https://react.dev) [![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org) [![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com) [![WebGL](https://img.shields.io/badge/WebGL-990000?style=for-the-badge&logo=webgl&logoColor=white)](https://www.khronos.org/webgl/) [![Sanity](https://img.shields.io/badge/Sanity-F03E2F?style=for-the-badge&logo=sanity&logoColor=white)](https://www.sanity.io) [![Resend](https://img.shields.io/badge/Resend-000000?style=for-the-badge&logo=resend&logoColor=white)](https://resend.com) [![Gemini](https://img.shields.io/badge/Gemini-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white)](https://ai.google.dev) [![Upstash Redis](https://img.shields.io/badge/Upstash_Redis-00E9A3?style=for-the-badge&logo=upstash&logoColor=white)](https://upstash.com) [![Umami](https://img.shields.io/badge/Umami-000000?style=for-the-badge&logo=umami&logoColor=white)](https://umami.is) [![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com) [![Prettier](https://img.shields.io/badge/Prettier-F7B93E?style=for-the-badge&logo=prettier&logoColor=white)](https://prettier.io) [![ESLint](https://img.shields.io/badge/ESLint-4B32C3?style=for-the-badge&logo=eslint&logoColor=white)](https://eslint.org)

- [Next.js 16](https://nextjs.org) (App Router), React 19, TypeScript
- Tailwind CSS v4
- WebGL and canvas for the Studio hero, globe and particle skies
- [Sanity](https://www.sanity.io) for the blog admin (`/admin`)
- [Resend](https://resend.com) for contact and quote emails
- [Gemini](https://ai.google.dev) for Solexy, the site's chat assistant
- [Upstash Redis](https://upstash.com) to remember the last song played on the Studio page
- [Umami](https://umami.is) for cookie-free visitor stats
- Hosted on [Vercel](https://vercel.com)

## Run it locally

You need Node.js 20 or newer.

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Settings (`.env.local`)

Create a `.env.local` file in the project folder. Never commit it. Every part of the site still loads without these; the matching feature just switches off.

| Name                                   | What it's for                                                     |
| -------------------------------------- | ----------------------------------------------------------------- |
| `RESEND_API_KEY`                       | Sends contact and quote emails                                    |
| `CONTACT_TO`                           | The email address that receives them                              |
| `GEMINI_API_KEY`                       | Solexy, the chat assistant                                        |
| `GEMINI_MODEL`                         | Optional: which Gemini model to use                               |
| `NEXT_PUBLIC_SANITY_PROJECT_ID`        | The blog admin's Sanity project                                   |
| `NEXT_PUBLIC_SANITY_DATASET`           | Usually `production`                                              |
| `KV_REST_API_URL`, `KV_REST_API_TOKEN` | Upstash Redis (added for you when Upstash is connected in Vercel) |
| `NEXT_PUBLIC_UMAMI_ID`                 | Umami website ID for visitor stats                                |

Add the same values in Vercel under **Settings → Environment Variables**.

## Scripts

| Command          | What it does                                                               |
| ---------------- | -------------------------------------------------------------------------- |
| `npm run dev`    | Starts the site on your computer                                           |
| `npm run build`  | Builds the site for production                                             |
| `npm run start`  | Runs the production build                                                  |
| `npm run lint`   | Checks the code for mistakes                                               |
| `npm run format` | Formats every project file with Prettier, then removes the empty last line |

## Folders

```
src/
  app/            pages: main, studio, blog, admin, privacy, API routes
  components/     sections and parts of each page
    studio/       everything for the Studio page
    blog/         blog grid, footer, newsletter, share buttons
  data/           site text, projects, socials
  lib/            blog data (Sanity + Medium)
  sanity/         blog admin setup and post fields
public/           images, video, audio, avatar frames
scripts/          format script
```

## Writing a blog post

1. Open `/admin` and log in with the Sanity account.
2. Create a post: title, summary, main picture, category and colour.
3. Press **Publish**. It shows on `/blog` within about a minute.

## License

[MIT](LICENSE) © 2026 solo.devx