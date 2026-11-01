# Parth Deshmukh — Cloud & DevOps Portfolio

A responsive, static personal portfolio for Parth Vinod Deshmukh. It is intentionally dependency-light: the site is plain HTML, CSS, and JavaScript, so it can be uploaded directly to a GitHub repository and published with GitHub Pages.

## Publish with GitHub Pages

1. Create a new GitHub repository, for example `parth-portfolio`.
2. Upload every file in this folder to the repository root. Keep `index.html` at the root level.
3. Open **Settings → Pages** in the repository.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
5. GitHub will provide the public website URL after the Pages deployment finishes.

## Personalize before publishing

The email address and phone number are taken from the supplied resume. The LinkedIn and GitHub buttons intentionally point to the platform homepages because the resume did not include profile URLs. Update the two social `href` values in `index.html` with Parth’s exact profile URLs before publishing.

## Run locally

Any static server works. With Python installed:

```bash
python3 -m http.server 3000
```

Then open `http://localhost:3000`.

## Files

- `index.html` — semantic page structure and resume content
- `styles.css` — responsive visual system and motion
- `script.js` — mobile navigation, reveal animation, and footer year
- `favicon.svg` — portfolio mark
- `manus-routes.json` — route declaration for managed preview
