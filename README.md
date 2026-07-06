# Thendo Netshandama — Personal Portfolio

A modern, responsive personal portfolio website for **Thendo Netshandama** — Cloud & Data Engineer, Oracle Certified Professional, and Founder of Zaliyah Consulting Agency. This project showcases certifications, skills, projects, and professional experience with an interactive contact wizard.
---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation & Setup](#installation--setup)
- [Customization Guide](#customization-guide)
- [EmailJS Integration](#emailjs-integration)
- [Credly Badges](#credly-badges)
- [Screenshots](#screenshots)
- [License](#license)

---

## 📖 Overview

This portfolio is designed to present Thendo Netshandama as a professional Cloud & Data Engineer. It combines:

- **Professional branding** with a clean, editorial design system
- **Dark/light mode** support (system preference-based)
- **Interactive elements** including:
  - Animated stat counters
  - Skills progress bars
  - Project filtering system
  - Multi-step contact wizard
- **Content management** through data-driven JavaScript rather than hardcoded HTML
- **Accessibility** and performance optimizations

---

## Features

### Core Pages

| Page | Description |
|------|-------------|
| **Home** | Hero section with stats, marquee of technologies, about section, and career timeline |
| **Skills** | Categorized skills with interactive navigation and animated progress bars |
| **Certifications** | Nine verified credentials with Credly embed support and verification links |
| **Projects** | Filterable project grid with technology tags and demo/GitHub links |
| **Contact** | 4-step wizard form with EmailJS integration for automated email delivery |

### Interactive Features

- **Scroll Reveal Animations** — Elements fade in as they enter viewport
- **Stat Counters** — Number animations that trigger on scroll
- **Marquee** — Infinite scrolling technology showcase
- **Project Filters** — Category-based filtering (Data, Cloud, Full Stack, Software)
- **Contact Wizard** — Step-by-step form with validation and email capture
- **Mobile Navigation** — Hamburger menu with smooth toggle

### Design System

- **Typography**: Archivo (display), Inter (body), JetBrains Mono (code), Cinzel Decorative (logo)
- **Theming**: CSS custom properties for dark/light mode
- **Responsive**: Mobile-first approach with breakpoints at 580px, 700px, 760px, 860px, 880px, 900px
- **Accessibility**: `prefers-reduced-motion` support, semantic HTML, ARIA labels

---

## 🛠️ Tech Stack

### Frontend
- **HTML5** — Semantic markup
- **CSS3** — Custom properties, animations, responsive design
- **JavaScript (ES6)** — DOM manipulation, Intersection Observer, event handling

### Services & Integrations
- **EmailJS** — Automated email delivery from contact form
- **Credly** — Badge embedding for certifications
- **Google Fonts** — Custom typography

### Development
- **No frameworks or build tools** — Vanilla HTML/CSS/JS for simplicity and performance
- **Static hosting** — Ready for Netlify, Vercel, GitHub Pages, or any static host

---

## 📁 Project Structure
portfolio/
├── index.html # Home page
├── skills.html # Skills page
├── certifications.html # Certifications page
├── projects.html # Projects page
├── contact.html # Contact page
├── styles.css # Global styles
├── script.js # All JavaScript functionality
├── photo.png # Profile photo (replace with your own)
├── Thendo_Netshandama_ATS_Master_CV.pdf # Resume download
└── README.md # This file
