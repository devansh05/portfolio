# High-Level Design

## 1. Project Overview

A professional portfolio website for Devansh Bataan showcasing
software engineering experience, technical expertise, AI engineering
capabilities and personal projects.

## 2. Objectives

- Establish a professional online presence.
- Improve search engine visibility.
- Showcase professional experience and personal projects.
- Maintain high performance and low infrastructure costs.

## 3. Technology Stack

| Layer | Technology |
|---|---|
| Framework | Next.js |
| Language | TypeScript |
| Rendering | Static Site Generation |
| Hosting | Cloudflare Workers Static Assets |
| DNS | Cloudflare |
| CDN | Cloudflare |
| SSL | Cloudflare |
| Version Control | Git |
| Repository | GitHub |
| CI/CD | Cloudflare Builds |

## 4. System Architecture

```mermaid
flowchart TD
    A[Visitor] --> B[Cloudflare DNS]
    B --> C[Cloudflare CDN]
    C --> D[Workers Static Assets]
    D --> E[Pre-rendered HTML, CSS and JS]

    F[Developer] --> G[GitHub]
    G --> H[Cloudflare Builds]
    H --> D
```

## 5. Application Architecture

The application uses Next.js App Router with static export.

All public pages are generated during build time and served
through Cloudflare's global network.

## 6. Infrastructure

- Domain - portfolio.devanshbataan.dev
- Hosting - Cloudflare Workers Static Assets
- Dedicated servers - None
- Backend - None
- Database - None

## 7. Non-Functional Requirements

- Responsive design
- SEO-friendly HTML
- HTTPS communication
- Accessibility
- Fast page loading
- Maintainable code
- Minimal infrastructure costs

## 8. Current Limitations

Dynamic functionality requiring private credentials, persistent
data or server-side processing will require a backend service.

## 9. Deployment Strategy

Changes pushed to the main branch will trigger an automated
production build once Cloudflare integration is configured.

Build command - npm run build

Output directory - out