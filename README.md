# Developer Portfolio (React + Vite)

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
```

## Update content
All text lives in `src/data/portfolio.js`: name, email, LinkedIn, projects, certificates, education.
- Resume: save your PDF as `public/resume.pdf`
- Project screenshots: put in `public/projects/` and set `image: '/projects/name.png'`
- Certificate images: put in `public/certs/` and set `image: '/certs/name.png'`
- Contact form: copy `.env.example` to `.env`, add your Formspree ID (also add it in Vercel/Netlify env settings). Without it the form opens the visitor's email app.
