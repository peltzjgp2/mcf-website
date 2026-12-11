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
    approachLongTerm:"assets/photos/wall-street.jpg",   // Approach page, beside "We look past short-term noise"
    educationHeader: "assets/photos/lecture-hall.jpg",   // Education page, top banner
    educationIR:     "assets/photos/boardroom.jpg",   // Education page, Investor Relations section
    joinHeader:      "assets/photos/ann-arbor.jpg",   // Join page, top banner
    homeResearch:    "assets/photos/tickers.jpg",     // Home, "Research" card (swap for a new photo anytime)
    homeEducation:   "assets/photos/lecture-hall.jpg",// Home, "Education" card
    homeCta:         "assets/photos/ann-arbor.jpg"    // Home, behind the "Join" band at the bottom
  },

  /* ---------------------------------------------------------------
     FOUNDING STATS: the row of numbers on the Home page
     Only put real facts here.
     --------------------------------------------------------------- */
  stats: [
    // "link" is optional: it makes the number clickable.
    { value: "Winter 2027", label: "Founding semester", link: "join.html" },
    { value: "5–20 yr",     label: "How far ahead we look", link: "approach.html#why-title" },
    { value: "5",           label: "Sector teams", link: "approach.html#sectors-title" },
    { value: "4",           label: "Subjects we teach", link: "education.html#disc-title" }
  ],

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
    { month: "February", label: "Analyst selection and sector teams" },
    { month: "March",    label: "Research and modeling" },
    { month: "April",    label: "Pitches and voting" }
  ]
};
