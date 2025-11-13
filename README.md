# Event Management (Frontend + Backend)

This repository contains a small event-management app (frontend built with Vite + React, backend with Express + MongoDB).

This README shows how to push the project to GitHub and deploy the frontend to GitHub Pages using GitHub Actions.

Quick local run

- Backend

```powershell
cd backend
npm install
npm run dev
```

- Frontend

```powershell
cd frontend
npm install
npm run dev
```

Deploy frontend to GitHub Pages (automated)

1. Create a new GitHub repository (private or public) called e.g. `event-management`.
2. Add this project as a remote and push (commands below).
3. The workflow `/.github/workflows/frontend-gh-pages.yml` will build the frontend and publish `frontend/dist` to the `gh-pages` branch automatically on push to `main`.

Commands to push your code (run from repository root):

```powershell
git init
git add .
git commit -m "Initial commit"
# replace <your-remote-url> with the HTTPS or SSH URL shown by GitHub
git remote add origin <your-remote-url>
git branch -M main
git push -u origin main
```

Notes on backend deployment

- This repo includes a backend. GitHub Pages hosts static sites only. For the backend you can choose a hosting provider (Render, Fly, Railway, Heroku, Azure, etc.).
- To automate backend deploys from GitHub, create a provider account (for example Render), add a service that deploys from this GitHub repository, and set any provider-required secrets.

Security

- Do not commit `.env` files (this repo ignores them). Store secrets in GitHub repository secrets or your hosting provider.
