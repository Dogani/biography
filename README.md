# Eng. Peter Dogani — Biography Website

A simple personal biography / portfolio website built with **React**, **Vite** and **Tailwind CSS**.

## Sections

- **Hero** — portrait photo, name, title, availability badge, tech pills and quick stats
- **About** — short biography and quick facts
- **Skills** — React, ASP.NET, Node.js and Python
- **Experience** — work experience timeline
- **Contact** — email and social links

The navbar includes a **dark / light mode toggle** (sun/moon button). Dark is the
default; the choice is saved in `localStorage` (`theme` key) and applied before
first paint so there is no flash of the wrong theme.

## Getting Started

```bash
npm install
npm run dev
```

Open the printed URL (default: http://localhost:5173).

Other scripts:

```bash
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Customising your content

All editable content lives in **`src/data/profile.js`**:

- `profile` — name, title, tagline, email, social links, photo, about paragraphs, stats
- `skills` — the four technology cards
- `experience` — the work experience timeline entries

> **Note:** The work experience entries (`experience`) are sample placeholders.
> Replace the roles, companies, dates and bullet points with your real history.
> Also update `profile.socials` — the GitHub and LinkedIn links are currently placeholders.
>
> The hero portrait comes from `public/pete.jpg` (square, 440×440). Replace that
> file to change the photo, or point `profile.photo` at another file in `public/`.

## Project Structure

```
public/
├── pete.jpg                # Hero portrait photo
└── favicon.svg             # Site icon
src/
├── App.jsx                 # Page layout
├── main.jsx                # React entry point
├── index.css               # Tailwind import + small base styles
├── data/
│   └── profile.js          # All editable content
└── components/
    ├── Navbar.jsx          # Sticky navigation with mobile menu
    ├── Hero.jsx            # Landing section
    ├── About.jsx           # Biography section
    ├── Skills.jsx          # Tech stack cards
    ├── Experience.jsx      # Work experience timeline
    ├── Contact.jsx         # Contact call-to-action
    ├── Footer.jsx          # Footer
    └── Icons.jsx           # Inline SVG icons
```
