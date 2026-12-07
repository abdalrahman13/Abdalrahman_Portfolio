# Abd Alrahman Reda — Portfolio

Static site styled with **Tailwind CSS v4** (CLI, no bundler).

## Project structure

```
├── index.html          markup only
├── src/input.css       Tailwind entry: theme tokens, @theme, custom CSS
├── dist/style.css      built + minified CSS (what index.html loads)
├── js/
│   ├── theme-init.js   applies saved theme before first paint
│   └── main.js         theme toggle, mobile menu, active nav, skills filter, contact form
└── package.json
```

## Workflow

```bash
npm install          # once
npm run dev          # watch mode: rebuilds dist/style.css when you edit index.html / src / js
npm run build        # minified production build
```

`dist/style.css` is committed on purpose so the site works by just opening
`index.html` or uploading the folder to any static host (GitHub Pages, Netlify, Vercel).
Run `npm run build` again after changing classes in `index.html`.

## Editing the theme

- Colors: change the RGB triplets in `:root` (dark) and `html:not(.dark)` (light) in `src/input.css`.
- Spacing / font sizes / font families / radius: the `@theme inline { ... }` block.
- Contact email used by the form: `CONTACT_EMAIL` at the top of `js/main.js`.
