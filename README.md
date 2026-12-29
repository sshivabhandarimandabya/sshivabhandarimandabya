<<<<<<< HEAD
# Shiva Bhandari — Personal Portfolio

A premium, interactive personal portfolio for **Shiva Bhandari**, an IT Support Specialist based in Melbourne, Australia.

The site presents practical experience, a complete technical stack, six core capabilities, an interactive infrastructure explorer, a contact form, and a clearly labelled project showcase that is ready for verified work.

> **Before publishing:** add the LinkedIn profile URL, set `NEXT_PUBLIC_SITE_URL`, and decide whether to connect a contact email service. Details are below.

## What is included

- **Cinematic hero** — oversized typography, a 3D network topology built with React Three Fiber, floating particles, pointer-responsive movement, a professional status indicator, and a scroll cue.
- **About** — professional introduction, working qualities, location, education, and an interactive "systems map" covering identity, cloud, network, endpoints, and recovery.
- **Tech stack** — 33 tools across five categories with original two-tone technology marks, category filters, and pointer-follow glow effects. No proficiency scores or ratings are shown.
- **Experience** — animated timeline with expandable responsibility cards for both roles.
- **Capabilities** — six illustrated cards with 3D tilt and hover states.
- **Inside the Infrastructure** — a keyboard, pointer, and touch-friendly topology map of seven connected layers with highlighted links and an information panel. It is labelled as a portfolio concept, not live monitoring or client work.
- **Projects** — an editable project showcase with a featured portfolio concept and a "More technical projects coming soon" state. No unverified projects are listed.
- **Contact** — email, phone, location, LinkedIn placeholder state, and a validated form with honest delivery behaviour.
- **Motion and accessibility** — Lenis smooth scrolling, Framer Motion UI animation, GSAP ScrollTrigger timeline progress, reduced-motion support, focus styles, semantic landmarks, and a skip link.
- **SEO and metadata** — descriptive metadata, Open Graph image, JSON-LD Person and WebSite data, sitemap, robots file, and favicon.

## Tech stack

- Next.js 16 (App Router) and React 19
- TypeScript
- Tailwind CSS 4
- Framer Motion
- GSAP and ScrollTrigger (experience timeline progress and scroll effects)
- Three.js and React Three Fiber (hero network topology)
- Lenis (smooth scrolling)
- Lucide React (icons)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build     # production build
npm run start     # serve the production build
npm run typecheck # TypeScript check
```

Copy `.env.example` to `.env.local` and set the values you need.

## Content and customization

Most content lives in [`data/portfolio.ts`](data/portfolio.ts):

| What to change | Where |
| --- | --- |
| Name, title, email, phone, location, tagline | `siteConfig` |
| Hero label, headline, intro, button labels | `heroContent` |
| About paragraphs and qualities | `aboutContent` |
| Skills and categories | `skills`, `skillCategories` |
| Experience timeline | `experiences` |
| Capability cards | `capabilities` |
| Infrastructure diagram nodes and links | `infraNodes`, `infraEdges` |
| About "systems map" layers | `aboutLayers` |
| Projects | `projects`, `portfolioConcept` |

Design tokens (colours, fonts, spacing, component styles) are in [`app/globals.css`](app/globals.css). Fonts are configured in [`app/layout.tsx`](app/layout.tsx).

### LinkedIn URL

The brief did not include a LinkedIn profile URL, so the site does not invent one. The contact section and footer show a clearly marked "coming soon" state.

To activate the link:

1. Open `data/portfolio.ts`.
2. Set `linkedinUrl` to the full profile URL, for example `"https://www.linkedin.com/in/your-profile"`.
3. The contact section, footer, and JSON-LD `sameAs` field will use it automatically.

### Adding real projects

`projects` is an empty array by default. Add only verified work. Each project supports:

```ts
{
  slug: "ad-home-lab",
  title: "Active Directory home lab",
  description: "A short, factual summary of what you built and what you learned.",
  technologies: ["Windows Server 2022", "Hyper-V", "Windows 11"],
  image: "/projects/ad-home-lab.png", // place the file in public/projects/
  githubUrl: "https://github.com/your-handle/your-repo",
  demoUrl: "https://your-demo.example",
  status: "In progress",
  featured: false,
}
```

Project cards render automatically above the "coming soon" panel. If `image` is omitted, a styled placeholder is shown, so there are no broken images. `githubUrl` and `demoUrl` are optional; their buttons appear only when a URL is present. Images in `public/projects/` use `next/image` optimization.

Do not add invented clients, metrics, certifications, endorsements, or proficiency ratings.

## Contact form behaviour

The form validates name, email, subject, and message in the browser and again in the API route (`app/api/contact/route.ts`). There is also a hidden honeypot field for bots.

### Default: draft mode (no service required)

If no email service is configured, the form is honest about it:

1. The visitor writes and validates a message.
2. The form calls `/api/contact`, which returns `code: "not_configured"`.
3. The page opens a pre-filled email draft in the visitor's mail app and shows an "Email draft ready" panel with buttons to reopen the draft or copy the message.

Nothing is sent from the page until the visitor presses send in their own mail app. The submit button reads **Prepare email draft** in this mode.

### Direct delivery with Resend

The API route is ready for [Resend](https://resend.com) when these environment variables are set:

```bash
RESEND_API_KEY=re_...
CONTACT_FROM_EMAIL=portfolio@your-verified-domain.com
CONTACT_TO_EMAIL=tn.sshivabhandari@gmail.com
```

- `CONTACT_FROM_EMAIL` must use a domain verified in Resend.
- `CONTACT_TO_EMAIL` is optional and defaults to `tn.sshivabhandari@gmail.com`.
- Rebuild and redeploy after setting the variables. The page is statically rendered, so the form label ("Send message" vs "Prepare email draft") is chosen at build time.
- With these values present, the route sends a plain-text email through the Resend REST API with `reply_to` set to the visitor's address. No Resend SDK is required.
- If delivery fails, the visitor sees an error state with a direct email link.

To use a different provider, replace the `fetch("https://api.resend.com/emails", ...)` block in `app/api/contact/route.ts`. The client contract stays the same: `{ ok: true }` on success, `{ ok: false, code: "not_configured" }` for draft mode, or `{ ok: false, message: "..." }` for an error.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public production URL used for canonical links, Open Graph, sitemap, robots, and JSON-LD. Defaults to `http://localhost:3000` for local development. |
| `RESEND_API_KEY` | Optional Resend API key for direct contact-form delivery. |
| `CONTACT_FROM_EMAIL` | Verified sender address for direct delivery. |
| `CONTACT_TO_EMAIL` | Recipient address. Defaults to `tn.sshivabhandari@gmail.com`. |

## Project structure

```text
app/
  api/contact/route.ts   Contact endpoint (draft mode + optional Resend delivery)
  error.tsx              Route error boundary
  globals.css            Design tokens, component styles, motion rules
  layout.tsx             Fonts, metadata, persistent chrome
  loading.tsx            Loading state
  not-found.tsx          404 page
  opengraph-image.tsx    Generated social preview image
  page.tsx               Section assembly and JSON-LD
  robots.ts, sitemap.ts  SEO routes
components/
  layout/                Navbar, Footer, Preloader, cursor, back-to-top, hero canvas
  providers/             Lenis smooth-scroll provider
  sections/              Hero, About, Skills, Experience, Capabilities, Infrastructure, Projects, Contact
  three/                 React Three Fiber network scene
  ui/                    Reveal, SectionHeader, Magnetic, TiltCard, TechIcon, CapabilityArt, Logo
data/portfolio.ts        Central content source
lib/                     Scroll helpers, contact validation, reduced-motion hook, site constants
```

## Accessibility and motion

- Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`) and a single `h1`, with section `h2` headings and card `h3` headings.
- Skip-to-content link, visible focus styles, labelled icon buttons, `aria-pressed` filters/nodes, `aria-expanded` timeline cards, and live regions for filter, infrastructure, and form status updates.
- Mobile navigation closes on Escape, locks background scrolling, moves focus into the menu, and returns focus to the trigger button.
- `prefers-reduced-motion` is respected: Lenis, custom cursor, 3D motion, GSAP scrubbing, and Framer Motion transitions are replaced or made instant; the hero 3D scene renders a static frame.
- The infrastructure explorer works with hover on desktop, click/tap on touch, and Tab/Enter on the keyboard. The mobile layout uses a two-column picker instead of the desktop diagram.
- No desktop-only hover is required to read or use any content.

## Accuracy notes

All professional content is taken from the supplied brief:

- No invented projects, clients, repositories, metrics, achievements, certifications, endorsements, or availability claims.
- The "Inside the Infrastructure" diagram and card are marked as a portfolio concept.
- Skill cards show tools only — no percentage bars or ratings.
- The current-role status indicator reflects the supplied "February 2026 – Present" role.
- The contact form never claims to send a message unless a delivery service is configured and accepts it.

## Contact

**Shiva Bhandari**  
Melbourne, Australia  
Email: [tn.sshivabhandari@gmail.com](mailto:tn.sshivabhandari@gmail.com)  
Phone: [0450078214](tel:+61450078214)

## License

Unless a license is added to this repository, all rights are reserved. Contact the repository owner before reusing the portfolio's content or design assets.
=======
## Hi there 👋

<!--
**sshivabhandarimandabya/sshivabhandarimandabya** is a ✨ _special_ ✨ repository because its `README.md` (this file) appears on your GitHub profile.

Here are some ideas to get you started:

- 🔭 I’m currently working on ...
- 🌱 I’m currently learning ...
- 👯 I’m looking to collaborate on ...
- 🤔 I’m looking for help with ...
- 💬 Ask me about ...
- 📫 How to reach me: ...
- 😄 Pronouns: ...
- ⚡ Fun fact: ...
-->
>>>>>>> a9b4fdce1cb3269f8db9702ee54bab919c68b439
