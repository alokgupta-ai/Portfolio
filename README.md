# Alok Gupta portfolio

Static site for GitHub Pages. No build step.

## Structure
- `index.html` home page
- `css/style.css` all styling and colours (top of file)
- `js/content.js` **edit this** to add case-study cards, writing and certifications
- `js/main.js` renders content.js onto the page
- `case-studies/` one HTML page per case study
- `images/` put `alok.jpg` here, then replace the `.photo` block in `index.html` with `<img src="images/alok.jpg" alt="Alok Gupta" class="photo">`

## Deploy
1. Create a public repo named `yourusername.github.io`.
2. Upload everything in this folder, keeping the structure.
3. Settings > Pages > Deploy from a branch > `main` > `/ (root)` > Save.
4. Live at `https://yourusername.github.io/` in a couple of minutes.

## Add a case study
1. Copy `case-studies/ethossutra.html` to `case-studies/new-project.html` and edit the text.
2. Add an entry to `CASES` in `js/content.js` with `href:"case-studies/new-project.html"`.

## Update EthosSutra progress
Change `class="on"` blocks and Released/Planned labels in `index.html` and `case-studies/ethossutra.html`.

## To fill in
About text, city, photo, writing list, certifications, governance principles and learnings in the case study.
