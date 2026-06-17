# K.S.Charumathi — Personal Portfolio Website

A premium, multi-page personal portfolio website built with React.js, Tailwind CSS, Framer Motion, and React Router.

## Tech Stack

- React.js — Component-based UI
- React Router DOM — Client-side multi-page routing
- Tailwind CSS — Utility-first styling with custom design tokens
- Framer Motion — Page transitions, scroll reveals, micro-interactions
- React Icons — Icon system (Feather, Font Awesome, Simple Icons, Hero Icons)

## Pages

1. Home (/) — Hero section, typing animation, animated stats, floating profile photo
2. About (/about) — Bio, education timeline, personal strengths
3. Skills (/skills) — Categorized skills with animated progress bars and tech cards
4. Projects (/projects) — Filterable, searchable project showcase
5. Experience (/experience) — Internship timeline with responsibilities and achievements
6. Contact (/contact) — Validated contact form, contact cards, embedded map
7. 404 (*) — Custom not-found page with animated illustration

## Folder Structure

portfolio/
  public/
    index.html
    profile.jpg          (profile photo)
  src/
    components/
      Navbar.js          (animated navbar, active indicator, dark/light toggle)
      Footer.js
      LoadingScreen.js   (initial loading animation)
      PageWrapper.js     (shared page transition wrapper)
    context/
      ThemeContext.js    (dark/light mode state)
    pages/
      Home.js
      About.js
      Skills.js
      Projects.js
      Experience.js
      Contact.js
      NotFound.js
    App.js               (routes + animated route transitions)
    index.js
    index.css            (global styles, glassmorphism, gradients)
  tailwind.config.js
  postcss.config.js
  package.json

## Running Locally

npm install
npm start

Opens at http://localhost:3000

## Building for Production

npm run build

Outputs an optimized build to the build/ folder, ready to deploy to Vercel, Netlify, GitHub Pages, or any static host.

## Notes

- All personal information (name, email, phone, education, projects, skills, internship) is hardcoded directly into the relevant page components, no JSON/config files.
- Dark mode is the default theme; toggle to light mode via the sun/moon icon in the navbar.
- The contact form includes client-side validation (name, email format, message length) but does not send data anywhere yet, wire it up to a backend or service like Formspree/EmailJS to make it functional.
- Resume button links to the Google Drive link provided.
