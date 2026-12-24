# David Franco Advisory: alternative design

Second mockup, for comparison with the Wix lookalike on `main`. Built with Meta's open-source [Astryx](https://github.com/meta/astryx) design system (MIT), using its Stone theme with the red (#e21c21) and black from his business card. The colours are set at the top of `source/site.css`. Page layouts follow the Astryx templates Side Gallery (home), Library (insights) and Contact Form.

The pages in this folder are plain HTML and CSS. React is only used while building them.

- `source/content.js`: services, testimonials and article details
- `source/articles/`: article texts
- `source/site.jsx`, `source/site.css`: pages and layout
- everything else is generated; don't edit it by hand

Rebuild after a change:

    cd source && npm install && npm run build

## Where it is online

GitHub Pages publishes only `main`, so the generated pages are copied to the `astryx/` folder there.

## Before linking the real domain

Remove the `noindex` line in `source/site.jsx` and rebuild.
