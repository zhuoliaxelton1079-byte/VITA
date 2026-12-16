/* ============================================================
   SCHEDULE: edit this list to update the calendar.

   date : "YYYY-MM-DD", or null when the date is not set yet
   when : text shown for the time, or for a repeating slot
   type : "Training" | "In-person" | "Online" | "Workshop" | "Deadline"
   roles: any of "Preparer", "Reviewer", "Facilitator", "Coordinator"
   page : the page on this site that explains it. The title links there
   link : a key from SITE.links in site-data.js, or a full URL (optional)

   Do NOT add volunteer names or emails. This file is public.
   Dated items disappear from the list the day after they pass.
   The home page shows every item except those for "Coordinator" alone.
   Those appear on resources/season-prep.html.
   ============================================================ */
window.SCHEDULE = [
  { title: "Site kickoff meeting for all volunteers", page: "volunteer/training.html", type: "Training", date: "2027-01-30", when: "Time to be announced", where: "Place to be announced",
    roles: ["Preparer", "Reviewer", "Facilitator", "Coordinator"], note: "Your signed Form 13615 is due the same day. You can start the online courses now.", link: "certification" },
  { title: "Form 13615 due", page: "volunteer/index.html", type: "Deadline", date: "2027-01-30", when: "Pass your tests, then send the signed form by January 30", where: "",
    roles: ["Preparer", "Reviewer", "Facilitator", "Coordinator"], link: "upload" },

  { title: "In-person tax prep: Tuesday and Thursday", page: "operations/in-person.html", type: "In-person", date: null, when: "Last listed as 12 to 4 pm. 2027 hours to be confirmed", where: "Wood Hall 118",
    roles: ["Preparer", "Reviewer", "Coordinator"], link: "shiftSignup" },
  { title: "In-person tax prep: Saturday", page: "operations/in-person.html", type: "In-person", date: null, when: "Starts at 9 am. 2027 closing time to be confirmed", where: "Wood Hall 118",
    roles: ["Preparer", "Reviewer", "Coordinator"], link: "shiftSignup" },

  { title: "Online tax prep", page: "operations/online.html", type: "Online", date: null, when: "2027 days and hours to be confirmed", where: "Zoom. The link is sent to scheduled volunteers",
    roles: ["Preparer", "Reviewer", "Coordinator"], link: "shiftSignup" },

  { title: "1040 self-filing workshop", page: "workshops/1040-facilitator.html", type: "Workshop", date: null, when: "Last listed as Saturday, 11 am to 1 pm. 2027 dates to be confirmed", where: "UWGB campus",
    roles: ["Facilitator", "Coordinator"], link: "shiftSignup" },
  { title: "1040-NR self-filing workshop", page: "workshops/1040nr-facilitator.html", type: "Workshop", date: null, when: "2027 dates to be confirmed", where: "UWGB campus",
    roles: ["Facilitator", "Coordinator"], link: "shiftSignup" },

  { title: "Destroy any Forms 13614-C the site kept", type: "Deadline", date: "2026-12-31", when: "By December 31", where: "", roles: ["Coordinator"] },
  { title: "Security plan (Form 15272) due to the IRS territory office", type: "Deadline", date: "2026-12-31", when: "Before the site opens, and no later than December 31", where: "", roles: ["Coordinator"], link: "https://www.irs.gov/pub/irs-pdf/f15272.pdf" },
  { title: "Volunteer list (Form 13206) requested by the IRS", type: "Deadline", date: "2027-02-03", when: "Due by February 3, and no later than February 15. Report new volunteers by the 3rd of each month", where: "", roles: ["Coordinator"], link: "https://www.irs.gov/pub/irs-pdf/f13206.pdf" },
  { title: "Volunteer milestone award forms due", type: "Deadline", date: "2027-02-25", when: "Send the templates to the IRS territory office", where: "", roles: ["Coordinator"] },
  { title: "Report volunteers who joined since February", type: "Deadline", date: "2027-03-03", when: "Updated volunteer list, due by the 3rd", where: "", roles: ["Coordinator"], link: "https://www.irs.gov/pub/irs-pdf/f13206.pdf" },
  { title: "Report volunteers who joined since March", type: "Deadline", date: "2027-04-03", when: "Updated volunteer list, due by the 3rd", where: "", roles: ["Coordinator"], link: "https://www.irs.gov/pub/irs-pdf/f13206.pdf" },
  { title: "Finish continuing education requests on Form 13615", type: "Deadline", date: "2027-04-30", when: "For volunteers who want continuing education credit", where: "", roles: ["Coordinator"], link: "https://www.irs.gov/pub/irs-pdf/p5362.pdf" },
  { title: "Federal and Wisconsin returns due", page: "operations/efile.html", type: "Deadline", date: "2027-04-15", when: "All day", where: "", roles: ["Preparer", "Reviewer", "Facilitator", "Coordinator"] },
  { title: "Form 8843 due when filed alone", page: "international/index.html", type: "Deadline", date: "2027-06-15", when: "Students and scholars with no income to report", where: "", roles: ["Facilitator", "Preparer", "Coordinator"] }
];
