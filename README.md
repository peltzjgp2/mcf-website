# Michigan Compounding Fund · Website

The website for Michigan Compounding Fund (MCF), a long-term investing club at the University of Michigan.

It's plain HTML, CSS and JavaScript: no build step and nothing to install. Whatever is in this folder is exactly what visitors see.

---

## Preview it on your computer

**Easiest way:** double-click `index.html`. It opens in your web browser and works like the real site.

**Closer to how GitHub Pages serves it (optional):** open the Terminal app and run these two commands:

```bash
cd ~/Documents/mcf-website
```

```bash
python3 -m http.server 8080
```

Then go to <http://localhost:8080> in your browser. Press `Control + C` in Terminal to stop it.

**To see the opening animation again:** it plays once per browser visit. Close the tab and open the site in a new tab, or use a private window.

---

## Editing content (no coding needed)

Almost everything that changes lives in **`content.js`**:

| What you want to change | Where in `content.js` |
|---|---|
| Board members (name, title, photo, LinkedIn) | `board` |
| Sector heads | `sectors` |
| Semester timeline | `timeline` |
| Interest form, email, Instagram, LinkedIn | `links` |
| The row of numbers on the Home page | `stats` |
| Photos (7 spots, see PHOTOS.md) | `photos` |
| Embedded interest form | `links.interestFormEmbed` |

### Editing on GitHub (once the site is in a repo)
1. Open the repo on github.com and click `content.js`.
2. Click the **pencil icon** (Edit this file).
3. Change only the text **inside the quote marks**. Keep every comma, quote and bracket.
4. Click **Commit changes**. The live site updates in about a minute.

If a page suddenly looks empty after an edit, a comma or quote mark was probably deleted. Open the file's **History**, compare, and put it back.

### Adding headshots
1. Crop each photo to a **portrait (vertical) shape**, ideally 800×1000 pixels and under 300 KB.
2. Upload it into `assets/team/` (on GitHub: open that folder → **Add file** → **Upload files**).
3. In `content.js`, set that person's `photo` to the path, e.g. `"assets/team/joshua-peltz.jpg"`.

Photos show in black and white and turn to color on hover. If `photo` is empty, the card shows the person's initials.

### Adding photos
See **PHOTOS.md** for what to look for in each of the 7 photo spots and how to upload them.

### Changing other text
Paragraphs and headlines are in the page files: `index.html`, `approach.html`, `education.html`, `team.html` and `join.html`. Search for the sentence you want to change, and edit only the words between the tags.

---

## What's in this folder

```
index.html       Home (includes the opening animation)
approach.html    Approach: time horizon, research process, sector teams
education.html   Education: four disciplines + Investor Relations feature
team.html        Founding board (filled in from content.js)
join.html        Join page + interest form
404.html         "Page not found" page
content.js       ← the file to edit for names, links and dates
css/site.css     All styling: colors, fonts, layout
js/site.js       Header, footer, menu, scroll effects, compounding curve
js/intro.js      The opening animation
assets/          Logos, favicon, social-share image, team photos
```

### Design reference
- **Colors:** Ink `#0a1238` · Paper `#f3f0e8` · Gold `#e9b92f` (used sparingly) · Slate `#2c4a86`
- **Fonts:** IBM Plex Sans for everything (light weight for big headings), free from Google Fonts. Backgrounds are white and light gray with navy sections, like bank websites.
- **Logos:** `assets/mcf-logo-on-dark.png` (gold, for dark backgrounds) and `assets/mcf-logo-on-light.png` (navy, for light backgrounds)

---

## Live site
<https://michigancompoundingfund.pages.dev/> (main link, hosted on Cloudflare Pages)

Also still served at <https://peltzjgp2.github.io/mcf-website/>. Both update automatically when you push.

If the site ever moves to a new address (for example the club's organization or a custom domain), update the link-preview image tags (`og:image` in each page's `<head>`) to the new full address. Instagram, iMessage and LinkedIn need the full address to show the preview image.

Michigan Compounding Fund is a student organization at the University of Michigan. Nothing on this site is investment advice.
