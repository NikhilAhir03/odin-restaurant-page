# Restaurant Page

A website for a made-up Indian restaurant, Saffron Table, built as part of [The Odin Project](https://www.theodinproject.com/lessons/node-path-javascript-restaurant-page) JavaScript course.

The HTML file only has a header with tab buttons and an empty `<div id="content">`. Everything inside it is created with JavaScript.

## How it works

- `src/home.js`, `src/menu.js` and `src/contact.js` are modules. Each one exports a function that builds its tab and adds it to `#content`
- `src/index.js` imports the modules and switches tabs: each button clears `#content` and runs the right module
- Webpack bundles the JavaScript, CSS and the logo image into `dist`

## Running it locally

```bash
npm install
npm run dev     # development server at http://localhost:8080
npm run build   # production build in dist/
```

## Deployment

A GitHub Actions workflow (`.github/workflows/deploy.yml`) runs `npm run build` on every push to `main` and publishes `dist` to GitHub Pages.

## Skills demonstrated

- ES6 modules (`import` / `export`)
- npm and `package.json`
- Webpack with `html-webpack-plugin`, CSS loaders and asset modules
- Creating the whole page with DOM methods

## Credits

- Home page photo by [Rebekah Blocker](https://unsplash.com/@rebekahblocker) on [Unsplash](https://unsplash.com/photos/Q9xFmjD2Wi0)
