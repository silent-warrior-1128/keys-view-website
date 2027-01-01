# Keys View Construction Group — Website

Static website for [thekeysview.com](https://thekeysview.com), hosted on GitHub Pages. GitHub Pages serves the static site and generates the project photo list automatically.

## Files

| Path | What it is |
| --- | --- |
| `index.html` | Home page (process timeline) |
| `services.html` | Services + permit & violation checker |
| `projects.html` | Projects with before/after photo galleries and filters |
| `contact.html` | Estimate request form |
| `css/styles.css` | Shared styles and brand colors |
| `js/main.js` | Interactive pieces: timeline, checker, form |
| `images/` | Illustrations, logo mark and favicon |
| `CNAME` | Tells GitHub Pages to serve the site at thekeysview.com |

## Things to fill in

Search the HTML files for square brackets, e.g. `[PHONE]`, `[LICENSE #]`, `[SERVICE AREA]`, `[OFFICE HOURS]`, `[RESPONSE TIME]`, and the project names in `js/main.js`.

## Swapping in real photos

Put the photo in `images/` and change the `src="images/..."` that points at the illustration. For before/after pairs, use the upload helper described below.

## Turning on the estimate form

The form posts to [Formspree](https://formspree.io). Create a free form there, then in `contact.html` replace `YOUR_FORM_ID` in `action="https://formspree.io/f/YOUR_FORM_ID"` with your form's ID. Until then the form shows the thank-you message without sending anything.

## Brand

Navy `#10243A` · Gold `#C5A059` · Gold text on white `#8A6A2B` · Emerald `#0B6655` · Slate `#1C2226`.
Fonts: Bebas Neue (headlines), Montserrat (labels, buttons), Open Sans (body).

## Add real project photos (no coding)
1. Open https://thekeysview.com/project-upload.html and enter project name, city and category.
2. Select one or more before and after photos, prepare them and download the named files individually or as a ZIP.
3. Upload the prepared images to the `images/` folder on the `main` branch and commit. The GitHub Pages build produces `project-photos.json`; the homepage and interactive project gallery automatically display each project with at least one before and one after photo. Choose an existing project to append more photos. No JavaScript edits needed.

The optional helper processes photos entirely on your device, strips metadata and reduces size before upload. You can also name files manually using `project--category--project-name--city--before.jpg` and `project--category--project-name--city--after.jpg`. Supported categories: new, remodel, additions, code; file types JPG, JPEG, PNG, WebP. Use hyphens for spaces; the project name and city are shown automatically.
