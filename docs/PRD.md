# Product Requirements Document (PRD)

**Product:** Devansh Bataan — Professional Portfolio  
**Domain:** https://devanshbataan.dev  
**Version:** 1.0  
**Scope:** MVP

## 1. Product Overview

A personal portfolio website that showcases Devansh Bataan's professional experience, technical skills, AI and full-stack projects, and technical writing.

The website will serve as a single place for recruiters, hiring managers, and other engineering professionals to understand his expertise and connect with him.

## 2. Objectives

- Establish a professional online presence as an AI Full-Stack Engineer.
- Showcase 9 years of software engineering experience and relevant technical skills.
- Demonstrate practical expertise through personal projects and professional case studies.
- Improve discoverability through search engine optimization (SEO).
- Make it easy for recruiters and hiring managers to get in touch.

## 3. Target Audience

- Recruiters and HR professionals.
- Engineering managers and technical hiring teams.
- Potential clients and collaborators.
- Software developers and AI enthusiasts.

## 4. Functional Requirements

| Section | Requirements |
| --- | --- |
| Hero | Display a professional introduction, role, key skills, and relevant navigation links. |
| Projects | Showcase projects with a description, technologies used, and GitHub or live demo links where available. |
| Blogs | Display technical articles and insights. |
| Professional Experience | Present employment history, responsibilities, achievements, and business impact without disclosing confidential information. |
| Personal Interests | Provide a brief introduction to interests outside of work. |
| Connect | Provide links to professional profiles and contact channels. |
| Theme | Support light and dark modes. |
| Navigation | Allow users to easily access all portfolio sections. |

## 5. Non-Functional Requirements

- **Design:** Clean, professional, responsive, and accessible across desktop, tablet, and mobile devices.
- **User experience:** Simple navigation, readable typography, and subtle microinteractions that do not interfere with usability.
- **Performance:** Fast page loading with optimized assets and minimal unnecessary JavaScript.
- **SEO:** Pre-rendered HTML, descriptive metadata, semantic markup, and search-engine-friendly page structure.
- **Accessibility:** Keyboard-friendly navigation, readable contrast, and meaningful alternative text for images.
- **Security:** Serve the website over HTTPS and avoid exposing credentials or confidential information.
- **Maintainability:** Use reusable, modular components and a consistent styling approach.
- **Infrastructure:** Use serverless hosting without dedicated virtual machines or separately paid servers.

## 6. Technology Stack

| Area | Technology |
| --- | --- |
| Frontend | Next.js and TypeScript |
| Rendering | Static export |
| Styling | Tailwind CSS and Vanilla CSS Modules |
| Typography | Raleway |
| Hosting | Cloudflare Workers Static Assets |
| DNS, SSL and CDN | Cloudflare |
| Source Control | GitHub |

## 7. Success Criteria

The MVP is considered complete when:

- The portfolio is accessible at the official domain over HTTPS.
- All planned sections are available and functional.
- The website works across desktop and mobile screen sizes.
- Light and dark modes function correctly.
- Public project and professional profile links work correctly.
- Pages are pre-rendered and configured for search engine indexing.
- The portfolio is easy to navigate and understand for both technical and non-technical visitors.

## 8. Scope Boundaries

The MVP focuses on presenting professional information, projects, and technical content. Confidential employer information will not be published. The initial portfolio does not require a backend or database for its static content.
