# Navin Badode, Portfolio

React + Vite static site. All content is in `src/data/portfolioData.js`.

## Run
```
npm install
npm run dev      # local
npm run build    # production build to dist/
```

## Fill in before publishing (TODO comments in portfolioData.js)
- Confirm the 6 certificate titles match their Drive links; add issue years (and the exact title of the Wipro Java certificate)
- Set certificate and screenshot Drive links to "Anyone with the link can view"
- Optional: add `public/og-image.png` and an `og:image` tag in `index.html`

## Deploy (GitHub + Vercel)
1. Create an empty repo on github.com. In this folder run: `git init && git add . && git commit -m "Portfolio" && git branch -M main && git remote add origin <repo-url> && git push -u origin main` (or use VS Code: Source Control > Publish to GitHub).
2. On vercel.com: Add New > Project, import the repo. Framework Vite, Build `npm run build`, Output `dist`, Install `npm install`. Click Deploy.
3. Custom domain: Project > Settings > Domains > Add, then set the DNS records Vercel shows.
4. Updates: commit and `git push`; Vercel redeploys automatically.
