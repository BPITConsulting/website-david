# David Franco Advisory: website mockup

Static copy of the Wix site, without the theme's vertical lines. Plain HTML, CSS and a little JavaScript; no build step.

- `index.html`, `02-services.html`, `about.html`, `blog.html`, `05-contact.html`: the pages
- `post/`: the blog articles
- `assets/`: styles, script, font and portrait

Open `index.html` in a browser to view it locally.

## Publish on GitHub Pages

Settings > Pages > Deploy from a branch, pick the branch and `/ (root)`.

## Contact form

GitHub Pages cannot process forms, so Submit opens the visitor's mail app with the message filled in. To receive messages directly, connect a form service.

## Before linking the real domain

Remove the `<meta name="robots" content="noindex">` line from each page, or search engines will ignore the site.

## Changing styles or script

After editing `assets/style.css` or `assets/site.js`, raise the `?v=` number in every page. Otherwise returning visitors may briefly see new pages with the old, cached styles.

## Alternative design

`astryx/` holds a second design for comparison. It is generated from the `theme-astryx` branch, so make changes there. Delete the folder if it isn't chosen.
