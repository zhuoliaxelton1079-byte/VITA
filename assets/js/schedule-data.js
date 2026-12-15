/* ============================================================
   SCHEDULE: edit this list to update the calendar.

   date : "YYYY-MM-DD", or null when the date is not set yet
   when : text shown for the time, or for a repeating slot
   type : "Training" | "In-person" | "Online" | "Workshop" | "Deadline"
   roles: any of "Greeter", "Preparer", "Reviewer", "Facilitator", "Coordinator"
   link : a key from SITE.links in site-data.js, or a full URL (optional)

   Do NOT add volunteer names or emails. This file is public.
   Dated items disappear from the list the day after they pass.
   ============================================================ */
window.SCHEDULE = [
  { title: "Volunteer kickoff and training", type: "Training", date: null, when: "Time to be announced", where: "Place to be announced",
    roles: ["Greeter", "Preparer", "Reviewer", "Facilitator", "Coordinator"], note: "You can start the online courses now.", link: "certification" },

  { title: "In-person tax prep: Tuesday and Thursday", type: "In-person", date: null, when: "Last listed as 12 to 4 pm. 2027 hours to be confirmed", where: "Wood Hall 118",
    roles: ["Greeter", "Preparer", "Reviewer", "Coordinator"], link: "shiftSignup" },
  { title: "In-person tax prep: Saturday", type: "In-person", date: null, when: "Starts at 9 am. 2027 closing time to be confirmed", where: "Wood Hall 118",
    roles: ["Greeter", "Preparer", "Reviewer", "Coordinator"], link: "shiftSignup" },

  { title: "Online tax prep", type: "Online", date: null, when: "2027 days and hours to be confirmed", where: "Zoom. The link is sent to scheduled volunteers",
    roles: ["Greeter", "Preparer", "Reviewer", "Coordinator"], link: "shiftSignup" },

  { title: "1040 self-filing workshop", type: "Workshop", date: null, when: "Last listed as Saturday, 11 am to 1 pm. 2027 dates to be confirmed", where: "UWGB campus",
    roles: ["Facilitator", "Coordinator"], link: "shiftSignup" },
  { title: "1040-NR self-filing workshop", type: "Workshop", date: null, when: "2027 dates to be confirmed", where: "UWGB campus",
    roles: ["Facilitator", "Coordinator"], link: "shiftSignup" },

  { title: "Security plan (Form 15272) due to the IRS territory office", type: "Deadline", date: "2026-12-31", when: "Before the site opens, and no later than December 31", where: "", roles: ["Coordinator"], link: "https://www.irs.gov/pub/irs-pdf/f15272.pdf" },
  { title: "Volunteer list (Form 13206) requested by the IRS", type: "Deadline", date: "2027-02-03", when: "Due by February 3, and no later than February 15. Report new volunteers by the 3rd of each month", where: "", roles: ["Coordinator"], link: "https://www.irs.gov/pub/irs-pdf/f13206.pdf" },
  { title: "Federal and Wisconsin returns due", type: "Deadline", date: "2027-04-15", when: "All day", where: "", roles: ["Greeter", "Preparer", "Reviewer", "Facilitator", "Coordinator"] },
  { title: "Form 8843 due when filed alone", type: "Deadline", date: "2027-06-15", when: "Students and scholars with no income to report", where: "", roles: ["Facilitator", "Preparer", "Coordinator"] }
];
