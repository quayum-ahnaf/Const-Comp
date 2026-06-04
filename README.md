# RG Steel & Construction - Web Project

A premium, highly responsive contractor and steel supplier website for **RG Steel & Construction** in Chattogram, Bangladesh. Designed with a modern industrial aesthetic using a steel-gray and safety-orange color scheme.

## Tech Stack & Architecture Decision

This project is built using **pure vanilla web standards** to optimize load performance, visual premium-feel, and SEO rankings.

### 1. Technologies Used & Why

- **HTML5 (Semantic)**
  - *Why:* Used elements like `<header>`, `<main>`, `<section>`, and `<footer>` rather than generic `<div>` wrappers. This improves SEO search indexing for terms like *"steel supplier Chattogram"* and ensures optimal accessibility (a11y).
- **CSS3 (Custom Design System)**
  - *Why:* Utilized CSS custom properties (variables) for design tokens (`--primary`, `--accent`, etc.) to make changing theme colors simple. Flexbox and Grid handle layouts responsively, while GPU-accelerated transition animations are used for smooth hover behaviors.
- **Vanilla JavaScript (ES6+)**
  - *Why:* Kept scripting modern, fast, and native. Used `IntersectionObserver` to trigger scroll-fade animations as elements enter the viewport. Implemented basic DOM selectors for sticky header transitions, hamburger navigation drawer toggling, and asynchronous lead form handling.

---

### 2. Technologies We *Could* Have Used (But Didn't) & Why

We intentionally avoided framework and library bloat to maintain maximum performance:

| Alternative Technology | Why We Did NOT Use It | Our Choice & Rationale |
| :--- | :--- | :--- |
| **React / Next.js / Vue** | Too complex for a single-page landing site. Introduces heavy dependencies, build-step compilation (Vite/Webpack), and bundle overhead that slows down mobile load speeds. | **Vanilla HTML + CSS:** Loads instantly, requires no compilation, and has 100% lighthouse SEO scores out of the box. |
| **Tailwind CSS / Bootstrap** | Tailwind clutter HTML markup with hundreds of utility classes. Bootstrap brings in a lot of unused styles and feels generic. | **Custom Stylesheet (`styles.css`):** Built-from-scratch grid layout and styled elements from variables, preserving full control over animations and glassmorphic designs. |
| **jQuery** | Obsolete. Brings unnecessary library overhead (approx. 30KB) for simple DOM adjustments. | **Vanilla ES6+ JS:** Native APIs like `document.querySelector`, `classList`, and CSS transitions perform DOM manipulations faster and cleaner. |
| **Node.js / Express Backend** | Hosting a dedicated server for a single lead capture form is expensive, requires continuous security patching, and adds structural complexity. | **Static + Direct Integration:** Lead form is built to easily hook into serverless form APIs (e.g. Formspree or Netlify Forms) and direct-to-WhatsApp chats, making hosting 100% free. |

---

## Getting Started

1. Clone or download the directory.
2. Double-click `index.html` to open the site directly in any web browser, or host it on free services like **GitHub Pages**, **Netlify**, or **Vercel** with a single click.
