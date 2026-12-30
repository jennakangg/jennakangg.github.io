# Jenna Kang's website

The portfolio and the SIGGRAPH 2026 workshop site use React and Vite. Use Node.js 24 LTS.

## Run locally

```sh
npm install
npm run dev
```

Open the address Vite prints. The portfolio is at `/` and the workshop is at `/subsites/humanmachinevision2026/website/`. The printable workshop flyer is at `/subsites/humanmachinevision2026/hvmv_workshop_flyer.html`.

## Edit the site

- Portfolio bio, publications, experience, and teaching are in [src/homepage-content.js](src/homepage-content.js). Edit the profile and links in [src/homepage.jsx](src/homepage.jsx).
- To add a publication image, put it in [public/assets/img/publications](public/assets/img/publications) and add a `teaser` with its URL, alt text, source link, width, and height to the publication entry.
- Workshop schedule, speakers, and organizers are in [content.js](subsites/humanmachinevision2026/website/content.js). The page layout is in [app.jsx](subsites/humanmachinevision2026/website/app.jsx).
- Replace downloadable files in [public](public) to keep their URLs. The portfolio CV is at [public/assets/pdfs/jennakangcv.pdf](public/assets/pdfs/jennakangcv.pdf).

## Build and deploy

```sh
npm run build
npm run preview
```

Vite writes the production site to `dist/`. The GitHub Actions workflow builds the site on pushes and pull requests and deploys pushes to `main` to GitHub Pages. In the repository's **Settings → Pages**, set the build and deployment source to **GitHub Actions** to enable publishing.

The portfolio styling is based on the [Minimal Light theme](https://github.com/yaoyao-liu/minimal-light).
