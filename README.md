# Nomadic Dragons — FTC Team 25528

Official website of **Nomadic Dragons**, a FIRST Tech Challenge team from Haileybury Astana, Kazakhstan. The site presents the team, its members, and the robotics, AI, and community projects we build on and off the field.

> 🏆 Qualified for the **FIRST Championship 2026** in Houston, Texas.

## Features

- **Home** — team overview, key stats, championship highlight, featured projects
- **About** — team story and the two divisions (Inspire and Tech)
- **Members** — students and mentors grouped by division, with roles and bios
- **Projects** — showcase of team-built tools and initiatives
- Scroll-triggered animations, 3D tilt cards, and cursor-glow effects
- Fully responsive layout with a custom dark design system

## Tech Stack

| Area        | Technology                          |
| ----------- | ----------------------------------- |
| Framework   | [Next.js 16](https://nextjs.org) (App Router) |
| UI          | React 19, TypeScript                |
| Styling     | Tailwind CSS 4                      |
| Animation   | Framer Motion                       |
| Deployment  | Vercel                              |

## Getting Started

Requirements: Node.js 20+ and npm.

```bash
git clone https://github.com/truvv8/nomadic-dragons.git
cd nomadic-dragons
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

| Command         | Description                    |
| --------------- | ------------------------------ |
| `npm run dev`   | Start the development server   |
| `npm run build` | Create a production build      |
| `npm start`     | Serve the production build     |
| `npm run lint`  | Run ESLint                     |

## Project Structure

```
src/
├── app/
│   ├── page.tsx          # Home page
│   ├── about/            # About page
│   ├── members/          # Team members page
│   ├── projects/         # Projects showcase
│   ├── layout.tsx        # Root layout, fonts, metadata
│   └── globals.css       # Design tokens and global styles
├── components/           # Navbar, Footer, cards, motion primitives
└── data/
    ├── members.ts        # Team roster
    └── projects.ts       # Project descriptions
public/                   # Photos, logos, and other static assets
```

Team members and projects are stored as typed data in `src/data/`, so content can be updated without touching page components.

## Links

- Instagram: [@nomadic_dragons_ftc](https://instagram.com/nomadic_dragons_ftc)
- FTC Inspire: [ftcinspire.org](https://ftcinspire.org)
- FLL Scout: [fllscout.org](https://fllscout.org)

## Author

Developed by **Tair Uashev** ([@truvv8](https://github.com/truvv8)) for Nomadic Dragons FTC Team 25528.

## License

Released under the [MIT License](LICENSE).
