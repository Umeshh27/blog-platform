# Next.js Blog Platform

A high-performance, SEO-optimized blog platform built with Next.js (App Router), MDX, and Docker.

## Features

- **Static Site Generation (SSG)**: All pages are pre-rendered for maximum performance.
- **MDX Support**: Write content in Markdown with JSX components.
- **Dockerized**: Fully containerized application with `docker-compose`.
- **SEO Optimized**: Dynamic meta tags, OpenGraph, Twitter Cards, Sitemap, and RSS Feed.
- **Dark Mode**: Toggle between light and dark themes.
- **Responsive Design**: Mobile-first layout using Tailwind CSS v4.

## Setup Instructions

### Prerequisites

- Node.js 18+
- Docker & Docker Compose

### Running Locally

1. Install dependencies:

   ```bash
   npm install
   ```

2. Run the development server:

   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000).

### Running with Docker

1. Build and start the container:

   ```bash
   docker-compose up --build
   ```

2. The application will be available at [http://localhost:3000](http://localhost:3000).

## Project Structure

- `/app`: Next.js App Router pages and layouts.
  - `page.tsx`: Homepage.
  - `blog/page.tsx`: Blog listing with pagination.
  - `posts/[slug]/page.tsx`: Individual blog post pages.
  - `rss.xml/route.ts`: RSS feed generator.
  - `sitemap.ts`: Sitemap generator.
- `/components`: Reusable UI components (`Navbar`, `PostCard`, `ThemeToggle`).
- `/lib`: Utility functions for fetching and sorting posts.
- `/posts`: MDX content files.
- `/public`: Static assets.

## Architecture

- **Framework**: Next.js 15+ (App Router).
- **Styling**: Tailwind CSS v4 with CSS variables for theming.
- **Content**: MDX files parsed using `gray-matter` and `next-mdx-remote`.
- **Deployment**: Docker multi-stage build for optimized production image.

## Environment Variables

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

| Variable | Description              | Default               |
| -------- | ------------------------ | --------------------- |
| PORT     | Port to run successfully | 3000                  |
| BASE_URL | Base URL for SEO/Sitemap | http://localhost:3000 |

## Verification

To verify the implementation:

1. Check `data-testid` attributes in the DOM.
2. Visit `/sitemap.xml` and `/rss.xml`.
3. Test pagination on `/blog`.
