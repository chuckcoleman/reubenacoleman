# Reuben A. Coleman

This MyST portfolio is configured for https://chuckcoleman.github.io/reubenacoleman/ and uses the Book Theme from the uploaded project.

## Local preview

Use Node.js 22, npm 10 or later, and tar with xz support. In the folder containing this README, install the dependencies with `npm ci --ignore-scripts`. Run `npm run build` to generate `_build/html/` for your computer.

- For the full MyST site, serve `_build/html/` as the root of a local HTTP server. For example, run `npx serve _build/html` and visit the address it prints.
- For a quick preview, double-click `_build/html/index.html`. Opening the site as a file or under a local subfolder automatically selects the relative-link preview. It includes the four articles and their media, including a local copy of the showreel. Open `_build/html/preview/index.html` directly if scripts are disabled. Search and theme controls are available on the full MyST site.

## GitHub Pages

Run `npm run build:pages` to generate the production version in `_build/html/`. Publish that folder's contents at `https://chuckcoleman.github.io/reubenacoleman/`. Each build replaces the previous generated output, so rerun `npm run build` when returning to a local preview. The two commands set their own base paths, even if your terminal has BASE_URL set.

The build uses MyST 1.15.0. Edit the Markdown files, `myst.yml` and `custom.css` to make permanent changes.

The included GitHub Pages workflow builds from `main` using Node.js 22 and publishes the generated HTML. It also supports a manual run. The workflow belongs at `.github/workflows/deploy.yml` in the repository. Use GitHub Actions as the Pages source. No custom domain is configured in this package. Avoid retaining the template's old CNAME file.

## Media

The source includes all uploaded photos and media. Only files used by the four pages enter the published site. The Cyberbrain web version preserves the original video stream and uses AAC stereo audio for playback. The original recording is in `pages/videos/rtc-cyberbrain-demo.mp4`. The showreel uses YouTube, and the portfolio includes a link to the full Google Drive folder.

## Theme

The archive in `tools/` contains the Book Theme runtime from the uploaded MyST template, revision `4c368fe4d6f73889e273b4e85a12dd7136fb50e4`. It allows the build to use the same theme without downloading a newer template. The theme is credited to Rowan Cockett and the contributors to [Jupyter Book's MyST Theme](https://github.com/jupyter-book/myst-theme) under the MIT license.
