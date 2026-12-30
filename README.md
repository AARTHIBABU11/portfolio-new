# Aarthi Babu — Personal Portfolio

A responsive personal portfolio website built with **React**, **TypeScript**, and **Vite** in a dark navy and cyan visual theme. Converted from the original single-file TanStack Start TSX component into a standalone, zero-backend frontend project ready for deployment to Vercel, Netlify, or GitHub Pages.

## Quick Start

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal (default: `http://localhost:5173`).

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server |
| `npm run typecheck` | Runs TypeScript type checking (`tsc --noEmit`) |
| `npm run build` | Type-checks and builds the production bundle into `dist/` |
| `npm run preview` | Previews the production build locally |

## Adding Your Photo & Résumé

The original `/aarthi-new.jpeg` photo and `/downloads/Aarthi-Babu-Resume.pdf` file were not included with the uploaded TSX file, so the site currently uses clean placeholders with zero broken links or 404 console errors.

To enable them:

1. **Profile Photo**
   - Copy your image to `public/aarthi-new.jpeg`
   - In [src/config/site.ts](src/config/site.ts), set:
     ```ts
     profileImageUrl: "/aarthi-new.jpeg",
     ```
2. **Résumé PDF**
   - Copy your PDF to `public/downloads/Aarthi-Babu-Resume.pdf`
   - In [src/config/site.ts](src/config/site.ts), set:
     ```ts
     resumeUrl: "/downloads/Aarthi-Babu-Resume.pdf",
     ```

## Contact Form Setup

Because the original TanStack Start server function (`@/lib/contact.functions`) requires a backend, the contact form runs in **frontend fallback mode** by default:

- Validates name, email, and message (with honeypot spam protection).
- Provides a one-click **Open in email app** button (`mailto:aarthi200611@gmail.com` pre-filled with the visitor's message).
- Provides a one-click **Copy message** button.

To receive submissions directly from the form without opening an email client:

1. Create a free form endpoint with [Formspree](https://formspree.io/) or [Web3Forms](https://web3forms.com/) (or your own Spring Boot / FastAPI endpoint that accepts JSON `POST { name, email, message }`).
2. Copy `.env.example` to `.env`:
   ```env
   VITE_CONTACT_ENDPOINT=https://formspree.io/f/your-form-id
   ```
3. On Vercel / Netlify, add `VITE_CONTACT_ENDPOINT` under your project's Environment Variables and redeploy.

## Push to GitHub

Before pushing, you can optionally delete the original uploaded `index (1).tsx` file if you no longer need it in the repo (it is already excluded from TypeScript compilation).

```bash
git init
git add .
git commit -m "Initial portfolio website setup"
git branch -M main
git remote add origin https://github.com/AARTHIBABU11/<your-repo-name>.git
git push -u origin main
```

## Project Structure

```text
├── public/
│   ├── downloads/README.md   # Drop Aarthi-Babu-Resume.pdf here
│   └── favicon.svg
├── src/
│   ├── config/site.ts        # Asset paths, contact info, endpoint config
│   ├── lib/contact.ts        # Validation, endpoint POST, mailto fallback
│   ├── styles/portfolio.css  # Dark navy & cyan responsive theme
│   ├── App.tsx               # Portfolio sections and interactive UI
│   ├── main.tsx              # React entry point
│   └── vite-env.d.ts
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```
