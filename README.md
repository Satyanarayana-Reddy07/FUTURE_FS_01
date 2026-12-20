# FUTURE_FS_01 – Personal Portfolio Website

Task 1 of the Future Interns Full Stack Web Development internship.

**Live site:** https://futurefs01-frontend.vercel.app
**API:** https://future-fs-01-eoyy.onrender.com

## Features
- Responsive single-page portfolio: Hero, About, Skills, Projects, Resume, Contact
- Interactive: dark/light theme, project filter, resume tabs, typing effect
- Contact form that emails me through a Node.js + Express API (Nodemailer)
- SEO: semantic HTML, meta + Open Graph tags, JSON-LD, sitemap.xml, robots.txt
- Security: input validation, HTML escaping, rate limiting, honeypot spam field, secrets in `.env`

## Tech stack
HTML, CSS, JavaScript · Node.js, Express, Nodemailer · Vercel (frontend), Render (backend)

## Run locally
```bash
cd backend
npm install
cp .env.example .env      # then fill in your Gmail + App Password
npm start                 # http://localhost:5000

# in another terminal
cd frontend
npx serve .               # or open index.html with VS Code Live Server
```

## Deploy
1. **Backend (Render):** New Web Service → root dir `backend` → build `npm install` → start `npm start` → add env vars from `.env.example`.
2. **Frontend (Vercel/Netlify):** import repo → root dir `frontend`. Set `API_URL` in `frontend/script.js` to your Render URL + `/api/contact`.

## Screenshots
![Home Page](C:\Users\G M V V S N REDDY\OneDrive\Pictures\tasl 1\Homepage.png)
![Contact Form](C:\Users\G M V V S N REDDY\OneDrive\Pictures\tasl 1\Contact.png)
![About and Skills](C:\Users\G M V V S N REDDY\OneDrive\Pictures\tasl 1\About and Skills.png)
![Projects and Resume](C:\Users\G M V V S N REDDY\OneDrive\Pictures\tasl 1\Projects and Resume.png)
