# Photo guide

The site has 10 photo spots. Each one starts out empty and stays hidden
until you fill it in, so the site never looks broken.

The site turns every photo black-and-white and tints it navy, so photos
from different photographers still look like one set. Photos with strong
shapes and good contrast work best. Busy, colorful photos work worst.

## How to add a photo

1. Download the photo from Unsplash. The "Large" size is plenty.
2. Rename it to something short with no spaces, like `skyline.jpg`.
3. On GitHub, open the `assets/photos` folder, click **Add file → Upload files**, and upload it.
4. Open `content.js`, find `photos:`, and type the path between the quotes:
   `homeHero: "assets/photos/detroit-night.jpg",`
5. Commit. The site updates in about a minute.

Keep each file under about 600 KB. If one is bigger, run it through
<https://squoosh.app> first.

## What to look for, spot by spot

| Spot in `content.js` | Where it shows | What to search on Unsplash | Shape |
|---|---|---|---|
| `homeHero` | Home page, full width behind the club name. It's the first thing people see. Currently the Detroit skyline at night. | Pick a wide photo with a calm middle, because the club name sits across the center. Avoid the New York skyline (most clubs use it) and anything with a big ad or logo. The photo is shown slightly lightened toward navy; the crop favors the upper part of the photo. | Wide (landscape) |
| `homeBand` | Home page, a full-width strip between About and Philosophy, captioned "Owners, not traders". | **"New York Stock Exchange facade"**. The columns and flag on Broad Street fit the long-term, institutional feel. | Very wide (panorama works) |
| `approachHeader` | Approach page, top banner behind "Why long-term." | **"stock ticker board"** or **"market data screen"**. It matches the "past the short-term noise" message. Close-up, blurry tickers are ideal. | Wide |
| `buffett` | Approach page, beside "We don't sell on emotion." | Currently a public-domain government photo from [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Warren_Buffett_at_the_2015_SelectUSA_Investment_Summit_(cropped).jpg). Don't use Getty or news photos without a license. | Tall (portrait) |
| `munger` | Education page, beside the Charlie Munger quote. | Currently [this photo by Nick](https://commons.wikimedia.org/wiki/File:Charlie_Munger.jpg), CC BY 2.0. The license requires the credit line under it, so keep that line. | Tall (portrait) |
| `educationHeader` | Education page, top banner behind "Four disciplines." | **"university library"** or **"lecture hall"**. It's about learning, not trading. Avoid stock-photo laptops. | Wide |
| `educationIR` | Education page, Investor Relations section, under the quote. | **"boardroom"**, **"conference call"** or **"press conference podium"**. It matches the management and earnings-call theme. | Wide |
| `joinHeader` | Join page, top banner behind "Join our founding semester." | **"Ann Arbor"** or **"Michigan campus"** for a local feel, or **"Manhattan street crowd"** if you'd rather keep the finance theme. Don't use any photo that shows the Block M or U-M logos. | Wide |
| `homeResearch` | Home, photo on the "Research" card. For now it reuses the ticker photo. | **"analyst desk"**, **"financial newspaper"** or **"annual report"**: something about digging into a company. | Wide (16:9) |
| `homeEducation` | Home, photo on the "Education" card. For now it reuses the lecture hall. | **"students studying"** or **"whiteboard discussion"**. | Wide (16:9) |
| `homeCta` | Home, behind the "Join our founding semester" band at the bottom. For now it reuses the Ann Arbor photo. | Another **Ann Arbor** or **Michigan campus** shot (no Block M). | Wide |

The Team page has no photo spot on purpose. Headshots will fill it later.

## Tips

- Skip photos with readable logos of real companies (Goldman, Bloomberg and so on). They can look like an endorsement.
- Skip photos of people looking at the camera. They read as stock photos.
- Unsplash photos are free to use and need no credit, but crediting the photographer in the footer is a nice touch.
- If a photo makes text hard to read, try a darker one. The site already darkens it, but busy skies can still fight with the headline.
