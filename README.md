# John Russell — Portfolio

Welcome to my personal portfolio! I am a BSIT student at Cavite State University-Silang Campus, passionate about IT support, software development, and PC hardware. This website serves as a showcase of my projects, technical skills, and hobbies.

## 🌟 Features

- **Apple-Inspired Design Language:** Features a modern, minimalist aesthetic with a Bento Grid layout, generous whitespace, and high-contrast typography.
- **Glassmorphic Navigation:** A sticky, frosted-glass header that blurs the content behind it as you scroll.
- **Dark / Light Mode Toggle:** Includes a seamless theme switcher with `localStorage` persistence and an anti-flash script so the page loads in the correct theme instantly.
- **Vue 3 (Global Build):** Uses Vue for dynamic data rendering (projects, skills, and navigation) without the need for a complex build step or backend server.
- **Functional Contact Form:** Integrated with FormSubmit.co to send emails directly from the static site without reloading the page.
- **Responsive Mobile Menu:** A custom hamburger menu for seamless navigation on mobile devices.

## 🛠️ Tech Stack

- **HTML5 & CSS3** (Custom properties, Grid, Flexbox, Backdrop-filter)
- **Vue 3** (via CDN)
- **FormSubmit.co** (Serverless email handling)
- **GitHub Pages** (Hosting)

## 📂 Project Structure

- `index.html` — The main homepage containing the hero, about, projects, skills, and contact sections.
- `hobbies.html` — A dedicated page for my hobbies and personal interests.
- `style.css` — The single stylesheet containing all design tokens, Bento grid layouts, and responsive media queries.
- `script.js` — Vue application logic for the homepage (theme toggle, mobile menu, and form submission).
- `hobbies.js` — Vue application logic for the hobbies page.

## 🚀 How to Run Locally

Because this project uses the Vue Global Build and has no build step, you can view it locally just by opening the file:

1. Clone the repository:
   ```bash
   git clone https://github.com/nee0nn/nee0nn.github.io.git