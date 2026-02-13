# Next.js Blog Platform

A high-performance, SEO-optimized blog platform built with Next.js, TypeScript, and MDX. This project features a clean, responsive design using Tailwind CSS and is fully containerized with Docker.

## 🚀 Features

- **Static Site Generation (SSG)**: Fast builds and optimal performance for blog posts.
- **MDX Support**: Write content in Markdown with the power of React components.
- **SEO Optimized**: Built-in SEO best practices using `next-seo`.
- **Reading Time**: Automatic reading time estimation for every post.
- **Responsive Design**: Beautiful, mobile-first UI with Tailwind CSS v4.
- **Dark Mode**: Integrated theme toggling.
- **RSS Feed**: Automatic RSS feed generation.
- **Dockerized**: Production-ready Docker configuration.

## 🛠 Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Content**: MDX (via `next-mdx-remote`)
- **Utilities**: `date-fns`, `gray-matter`, `reading-time`
- **Linting**: ESLint

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (v20 or higher)
- [npm](https://www.npmjs.com/) (or yarn/pnpm)
- [Docker](https://www.docker.com/) (optional, for containerization)

## 🏁 Getting Started

1. **Clone the repository**

   ```bash
   git clone https://github.com/yourusername/blog-platform.git
   cd blog-platform
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Run the development server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🐳 Docker Setup

This project includes a multi-stage Dockerfile for optimized production builds.

### Build and Run with Docker Compose (Recommended)

To build and start the application in a container:

```bash
docker-compose up --build
```

The application will be available at [http://localhost:3000](http://localhost:3000).

### Build Image Manually

```bash
docker build -t blog-platform .
```

### Run Container Manually

```bash
docker run -p 3000:3000 blog-platform
```

## 📂 Project Structure

```
blog-platform/
├── app/                 # Next.js App Router pages and layouts
├── components/          # Reusable React components
├── lib/                 # Utility functions (e.g., post parsing)
├── posts/               # Blog content (MDX files)
├── public/              # Static assets (images, fonts)
├── scripts/             # Build scripts (e.g., RSS generation)
├── .env.example         # Example environment variables
├── docker-compose.yml   # Docker Compose configuration
├── Dockerfile           # Docker build instructions
├── next.config.ts       # Next.js configuration
├── package.json         # Project dependencies and scripts
```

## ✍️ Adding Content

To add a new blog post:

1. Create a new `.mdx` file in the `posts/` directory.
2. Add the required frontmatter at the top of the file:

```markdown
---
title: "Your Post Title"
date: "2024-03-20"
excerpt: "A brief summary of your post."
author: "Your Name"
tags: ["nextjs", "react"]
---

Your content goes here...
```

The application will automatically pick up the new file and generate the page.

## 📜 Scripts

- `npm run dev`: Starts the development server.
- `npm run build`: Builds the application for production.
- `npm start`: Runs the built application in production mode.
- `npm run lint`: Runs ESLint to check for code quality issues.
