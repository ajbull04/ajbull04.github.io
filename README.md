# Aaron Bullock | Software Engineering Portfolio

A project-focused portfolio for my work across full-stack applications, cloud infrastructure, distributed systems, embedded software, and robotics.

**[View the live portfolio](https://ajbull04.github.io/)** · **[Download my résumé](https://ajbull04.github.io/resume.pdf)**

## What the site highlights

- Professional experience building production software at Impulse Space, Persistent Systems, and the FAA
- Technical case studies that explain architecture, engineering decisions, tradeoffs, and measurable results
- Real project media, including system diagrams, benchmark results, hardware demonstrations, and application screenshots
- Work spanning React and TypeScript interfaces, Python and C++ services, AWS infrastructure, embedded firmware, and FPGA systems

## Featured engineering work

| Project | Engineering focus |
| --- | --- |
| **Troxler Calibration Platform** | React and FastAPI signal analysis, PostgreSQL and pgvector, and a fault-tolerant AWS design |
| **Distributed Key-Value Query Engine** | Sharded C++ storage, concurrent readers, atomic refreshes, serialization, and replica failover |
| **AI Desk Assistant** | ESP-IDF firmware, Raspberry Pi orchestration, voice and vision services, and bounded hardware control |
| **Publisher Accounting System** | Next.js application for books, sales, and royalties with Prisma, PostgreSQL, Docker, and Nginx |

## Portfolio stack

- **Application:** React, TypeScript, Vite, React Router
- **Interface:** Tailwind CSS, Framer Motion, Radix UI
- **Quality:** Vitest, Testing Library, ESLint
- **Hosting:** Static production build published with GitHub Pages

## Run locally

```bash
git clone https://github.com/ajbull04/ajbull04.github.io.git
cd ajbull04.github.io
npm ci
npm run dev
```

## Validate a change

```bash
npm test -- --run
npm run lint
npm run build
```

The production build is written to `dist/`. The build script also creates the GitHub Pages fallback used for client-side routing.

## About me

I am a Duke University MEng student in Electrical and Computer Engineering, concentrating in Software Engineering, after completing a BSE in Electrical and Computer Engineering and Computer Science. I am pursuing full-time software engineering roles where I can work across backend, full-stack, infrastructure, distributed systems, or embedded software.
