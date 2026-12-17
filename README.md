# Our Little Universe ♡

A romantic, scrapbook-inspired React website starter.

## Run locally / in GitHub Codespaces

```bash
npm install
npm run dev -- --host 0.0.0.0
```

## Build for deployment

```bash
npm run build
```

## Deploy with Vercel

1. Push this project to your new GitHub repository.
2. Go to https://vercel.com and sign in with GitHub.
3. Choose **Add New → Project**.
4. Import `our-little-universe`.
5. Vercel should detect Vite automatically.
6. Build command: `npm run build`
7. Output directory: `dist`
8. Click **Deploy**.

## Personalise the website

- Edit the sample words and memories in `src/App.jsx`.
- The scrapbook currently uses decorative placeholders. You can replace the `.memory-image` blocks with your own `<img>` elements and image files in `public/`.
- Change the website title in `index.html`.
- Update the sample timeline, letters, reasons, bucket list, and soundtrack with your own memories.

## Important

This starter does not upload or store photos, and the music toggle is a visual placeholder (it does not play audio yet). Do not put private or sensitive information on a public website. If you want the site private, remember that a private GitHub repository does not make a deployed Vercel website private.
