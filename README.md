# Pet Store Web Application (Static)

Production-ready, deployable **pet store website** built with:

- **Pure HTML5**
- **Bootstrap 5.3 (CDN)**
- **Bootstrap Icons (CDN)**
- **Vanilla JavaScript** (localStorage cart + filtering)
- **Unsplash Source** images (royalty-free image URLs)

## Project Structure

```
/
├── index.html
├── products.html
├── about.html
├── contact.html
├── cart.html
├── css/
│   └── custom.css
└── js/
    └── main.js
```

## How to Run Locally

This is a static site. You can open `index.html` directly in a browser.

For best results (and to avoid any local file restrictions), run a tiny local server:

### Option A: Python

```bash
python -m http.server 8080
```

Then open `http://localhost:8080`.

### Option B: Node (http-server)

```bash
npx http-server -p 8080
```

## Deploy (No Changes Needed)

### Netlify

- Drag and drop this folder into Netlify, or connect a repo if you later add Git.
- Set publish directory to the project root (where `index.html` lives).

### Vercel

- Create a new project and point it at this folder/repo.
- Framework preset: **Other**
- Output directory: **Project root**

### GitHub Pages

- Put these files in a repo.
- Enable Pages for the main branch root.

## Notes

- **Cart** is frontend-only and stored in **localStorage**.
- **Contact form** uses Bootstrap validation and shows a toast (demo submit).
- Images are loaded from Unsplash Source URLs and use `loading="lazy"` for performance.

