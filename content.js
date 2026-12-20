/* =====================================================================
   MICHIGAN COMPOUNDING FUND · SITE CONTENT
   ---------------------------------------------------------------------
   This is the ONE file to edit when names, titles, links, sectors or
   dates change. You do not need to touch any other file.

   HOW TO EDIT SAFELY (in GitHub's web editor):
   • Only change the text BETWEEN the quote marks "like this".
   • Keep every comma, quote mark, bracket [ ] and brace { } as it is.
   • To leave something blank, use two quote marks with nothing inside: ""
   • If the site goes blank after an edit, you most likely deleted a
     comma or a quote mark. Undo your change and try again.
   ===================================================================== */

window.MCF = {

  /* ---------------------------------------------------------------
     LINKS: used in the footer, the Join page and the buttons
     --------------------------------------------------------------- */
  links: {
    interestForm: "https://forms.gle/9WQ3ye1uK8aGEkHG8",
    // The same form, in the version that embeds on the Join page.
    // If you make a new form: in Google Forms click Send → < > (embed),
    // and paste just the address from inside src="..." here.
    interestFormEmbed: "https://docs.google.com/forms/d/e/1FAIpQLScuzXZUKHOCXzKTAYuQ8-_aihFbynAqCKixq9qONBKf1zJyJw/viewform?embedded=true",
    email: "michigancompoundingfund@gmail.com",
    instagram: "https://www.instagram.com/mcf_michigan/",
    instagramHandle: "@mcf_michigan",
    linkedin: "https://www.linkedin.com/company/michigan-compounding-fund"
  },

  /* ---------------------------------------------------------------
     PHOTOS (all optional)
     Upload a photo into the "assets/photos" folder, then type its path
     between the quotes, e.g. "assets/photos/skyline.jpg".
     Leave a spot as "" and that part of the site simply shows no photo,
     so nothing ever looks empty or broken.
     The site tints every photo navy and black-and-white automatically so
     they all match. See PHOTOS.md for what to look for in each spot.
     Tip: landscape photos, about 2400 px wide, under 600 KB each.
     --------------------------------------------------------------- */
  photos: {
    homeHero:        "assets/photos/detroit-night.jpg",   // Home, behind the club name
    homeBand:        "assets/photos/nyse.jpg",   // Home, full-width photo between About and Philosophy
    approachHeader:  "assets/photos/tickers.jpg",   // Approach page, top banner
    buffett:         "assets/photos/buffett.jpg",     // Approach page, beside "We don't sell on emotion"
    munger:          "assets/photos/munger.jpg",      // Education page, beside the Charlie Munger quote
    educationHeader: "assets/photos/lecture-hall.jpg",   // Education page, top banner
    educationIR:     "assets/photos/boardroom.jpg",   // Education page, Investor Relations section
    joinHeader:      "assets/photos/ann-arbor.jpg",   // Join page, top banner
    homeResearch:    "assets/photos/tickers.jpg",     // Home, "Research" card (swap for a new photo anytime)
    homeEducation:   "assets/photos/lecture-hall.jpg",// Home, "Education" card
    homeCta:         "assets/photos/ann-arbor.jpg"    // Home, behind the "Join" band at the bottom
  },

  /* ---------------------------------------------------------------
     FACT SHEET: the short list of facts on the Home page
     Only put real facts here. "link" is optional: it makes the row clickable.
     --------------------------------------------------------------- */
  stats: [
    { label: "First semester", value: "Winter 2027", link: "join.html" },
    { label: "Time horizon",   value: "At least 5 years, usually 10–20", link: "approach.html#why-title" },
    { label: "Sector teams",   value: "Technology, healthcare, financials, industrials, consumer", link: "approach.html#sectors-title" },
    { label: "What we teach",  value: "Finance and accounting, strategy, entrepreneurship, investor relations", link: "education.html#disc-title" }
  ],

  /* ---------------------------------------------------------------
     MARKET HISTORY: the "Holding through downturns" chart (Approach page)
     Yearly S&P 500 returns in percent, dividends included, from
     Aswath Damodaran, NYU Stern:
     https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html
     Every number in the chart is worked out from this list.
     Each January, add the newest year's return to the end of the list.
     --------------------------------------------------------------- */
  market: {
    firstYear: 1928,
    returns: [
      43.81, -8.30, -25.12, -43.84, -8.64, 49.98, -1.19, 46.74, 31.94, -35.34, 29.28, -1.10,
      -10.67, -12.77, 19.17, 25.06, 19.03, 35.82, -8.43, 5.20, 5.70, 18.30,
      30.81, 23.68, 18.15, -1.21, 52.56, 32.60, 7.44, -10.46, 43.72, 12.06,
      0.34, 26.64, -8.81, 22.61, 16.42, 12.40, -9.97, 23.80, 10.81, -8.24,
      3.56, 14.22, 18.76, -14.31, -25.90, 37.00, 23.83, -6.98, 6.51, 18.52,
      31.74, -4.70, 20.42, 22.34, 6.15, 31.24, 18.49, 5.81, 16.54, 31.48,
      -3.06, 30.23, 7.49, 9.97, 1.33, 37.20, 22.68, 33.10, 28.34, 20.89,
      -9.03, -11.85, -21.97, 28.36, 10.74, 4.83, 15.61, 5.48, -36.55, 25.94,
      14.82, 2.10, 15.89, 32.15, 13.52, 1.38, 11.77, 21.61, -4.23, 31.21,
      18.02, 28.47, -18.04, 26.06, 24.88, 17.78
    ],
    downturns: [
      { year: 2008, name: "Housing crash" },
      { year: 2000, name: "Dot-com crash" },
      { year: 1973, name: "Oil crisis" },
      { year: 1929, name: "Great Depression" }
    ]
  },

  /* ---------------------------------------------------------------
     FOUNDING BOARD: shown on the Team page
     The board is still growing, so these are placeholders for now.
     For each person, fill in:
     • name:     their full name (leave "" to show a placeholder card)
     • title:    e.g. "Founding Board Member"
     • photo:    upload a headshot into "assets/team/" and put its path
                 here, e.g. "assets/team/first-last.jpg" (portrait photos
                 look best). Leave "" to show their initials instead.
     • linkedin: paste the full LinkedIn profile URL, or leave ""
     To add a person, copy one { ... } line, paste it after the last one,
     and make sure there is a comma between lines. The grid fills rows
     of four, so 4 or 8 people look tidiest on a computer.
     --------------------------------------------------------------- */
  board: [
    { name: "", title: "Founding Board Member", photo: "", linkedin: "" },
    { name: "", title: "Founding Board Member", photo: "", linkedin: "" },
    { name: "", title: "Founding Board Member", photo: "", linkedin: "" },
    { name: "", title: "Founding Board Member", photo: "", linkedin: "" }
  ],

  /* ---------------------------------------------------------------
     SECTOR TEAMS: shown on the Approach page
     • head: the sector head's name once chosen. Leave "" until then.
     --------------------------------------------------------------- */
  sectors: [
    { name: "Technology & TMT",  head: "" },
    { name: "Healthcare",        head: "" },
    { name: "Financials",        head: "" },
    { name: "Industrials",       head: "" },
    { name: "Consumer & Retail", head: "" }
  ],

  /* ---------------------------------------------------------------
     SEMESTER TIMELINE: shown on the Home and Join pages
     --------------------------------------------------------------- */
  timelineTitle: "Winter 2027",
  timeline: [
    { month: "January",  label: "Recruiting" },
    { month: "February", label: "Analyst class selection and sector teams" },
    { month: "March",    label: "Research and modeling" },
    { month: "April",    label: "Pitches and voting" }
  ]
};
