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
    email: "michigancompoundingfund@gmail.com",
    instagram: "https://www.instagram.com/mcf_michigan/",
    instagramHandle: "@mcf_michigan",
    linkedin: "https://www.linkedin.com/company/michigan-compounding-fund"
  },

  /* ---------------------------------------------------------------
     HERO PHOTO (optional)
     Upload a photo into the "assets" folder, then type its file name
     here, for example: "assets/hero.jpg"
     Leave it as "" to keep the plain dark background with the curve.
     Tip: use a wide photo at least 2000 pixels across, under 500 KB.
     --------------------------------------------------------------- */
  heroPhoto: "",

  /* ---------------------------------------------------------------
     FOUNDING STATS: the row of numbers on the Home page
     Only put real facts here.
     --------------------------------------------------------------- */
  stats: [
    { value: "Winter 2027", label: "Founding semester" },
    { value: "5–20 yr",     label: "Analysis horizon" },
    { value: "5",           label: "Sector teams" },
    { value: "4",           label: "Disciplines" }
  ],

  /* ---------------------------------------------------------------
     FOUNDING BOARD: shown on the Team page
     • title:    change "Founding Board Member" once titles are final
     • photo:    upload a headshot into "assets/team/" and put its path
                 here, e.g. "assets/team/eshan-marathe.jpg"
                 (portrait/vertical photos look best). Leave "" to show
                 initials instead.
     • linkedin: paste the full LinkedIn profile URL, or leave ""
     To add a person, copy one { ... } block, paste it after the last
     one, and make sure there is a comma between blocks.
     --------------------------------------------------------------- */
  board: [
    { name: "Eshan Marathe",   title: "Founding Board Member", photo: "", linkedin: "" },
    { name: "Gabriela Afram",  title: "Founding Board Member", photo: "", linkedin: "" },
    { name: "Sanghoo Ahn",     title: "Founding Board Member", photo: "", linkedin: "" },
    { name: "Myles Rontal",    title: "Founding Board Member", photo: "", linkedin: "" },
    { name: "Joshua Peltz",    title: "Founding Board Member", photo: "", linkedin: "" }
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
