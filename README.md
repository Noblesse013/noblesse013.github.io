# Mehreen Mallick Fiona — Portfolio

A terminal-inspired portfolio for Mehreen Mallick Fiona, a software engineer, AI
builder, and researcher. The site presents professional experience, skills,
projects, achievements, research, learning highlights, testimonials, writing,
videos, and contact information through a dark CRT-style interface.

## Features

- Terminal-style boot screen and navigation
- Responsive React layout with Framer Motion animations
- CRT overlay, custom cursor, hover states, and optional sound effects
- Sections for about, skills, experience, achievements, projects, research,
  learning, testimonials, blog posts, videos, and contact
- Downloadable CV at [`/resume.pdf`](./public/resume.pdf)

## Tech stack

- React
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React

## Getting started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Run ESLint:

```bash
npm run lint
```

## Project structure

```text
public/                  Static files, including resume.pdf
src/
  components/            Portfolio sections and terminal UI components
  data/                  Content for projects, skills, experience, and more
  assets/                Images and other imported assets
  utils/                 Shared utilities such as sound effects
  App.jsx                Page composition and loading state
  App.css                Application styling
  index.css              Global styling and theme tokens
```

## Updating the CV

Replace `public/resume.pdf` with the latest CV using the same filename. The
hero and experience sections already link to `/resume.pdf`, so no component
changes are needed.
