# Nayan Shiyal — Portfolio

A static, single-page personal portfolio built with React, Vite and Tailwind CSS. It is configured for the GitHub Pages user-site repository `shiyalnayan2005.github.io`.

## Requirements

- Node.js 22.12+ (Node 24 recommended)
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

The production files are generated in `dist/`.

## Deploy to GitHub Pages

1. Create a **public** GitHub repository named exactly `shiyalnayan2005.github.io` under the `shiyalnayan2005` account.
2. Upload or push the contents of this project folder to the repository root. Keep the `.github/workflows/deploy.yml` file.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **GitHub Actions** as the source.
5. Push to the `main` branch. The workflow installs dependencies, builds the Vite app and deploys `dist/` to GitHub Pages.
6. The intended site URL is `https://shiyalnayan2005.github.io/`.

The Vite `base` is `/` because this is configured as a GitHub Pages user site. If you instead deploy to a repository project URL such as `https://shiyalnayan2005.github.io/portfolio/`, update `base` in `vite.config.js` to `/portfolio/`.

## Content and assets

- `src/App.jsx` contains the portfolio content, navigation, theme control and project-overlay behavior.
- `src/index.css` contains the responsive visual system and animations.
- `public/images/` contains the supplied storefront screenshots and the original generated hero illustration.
- Contact details and social profile links are defined in `src/App.jsx`.

## Before publishing

- Confirm that the displayed public email and WhatsApp number are correct.
- Review the project descriptions and screenshot selection.
- Make sure all client screenshots are approved for public use.
- Consider adding a custom domain later if desired.

The site has no backend dependency. The contact actions use `mailto:` and WhatsApp links.
