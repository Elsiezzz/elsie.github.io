# Chloe Chan — personal site

A single-page editorial CV site. No build step, no dependencies, no framework.
Four files, plain HTML/CSS/JS.

## Files

| File | What it is |
|---|---|
| `index.html` | All the content. Edit text here. |
| `styles.css` | Colours, type, layout. Edit the `:root` block at the top to change the palette. |
| `script.js` | Scroll fade-in, sticky header, footer year. Optional. |
| `README.md` | This file. |

## Publish on GitHub Pages (drag and drop)

1. Sign in at github.com and click **+ → New repository**.
2. Name it `chloe-chan-site`, set it to **Public**, click **Create repository**.
3. On the empty repo page click **uploading an existing file**.
4. Open this folder, select **all four files** (`index.html`, `styles.css`, `script.js`, `README.md`), and drag them into the browser.
5. Click **Commit changes**.
6. Go to **Settings → Pages**. Under *Source* choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
7. Wait about a minute, refresh the page, and your URL appears:
   `https://<your-username>.github.io/chloe-chan-site/`

## Updating later

**Add file → Upload files**, drag the changed file over, commit. The live site
updates in about 30 seconds.

## Adding real photos

1. In the repo: **Add file → Upload files**, create a folder named `images` and drop your photos in.
2. In `index.html`, replace `<div class="plate"></div>` with:
   `<img src="images/photo-1.jpg" alt="Short description">`

## Changing the colour

In `styles.css`, edit these:

```css
--paper: #f7f3ea;   /* page background */
--ink:   #1a1917;   /* text */
--accent:#a8412a;   /* rules, labels, italics */
```
