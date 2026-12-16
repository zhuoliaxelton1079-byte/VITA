/* ============================================================
   SITE DATA: edit this file to update the whole site.
   Never put volunteer or taxpayer names, emails, passwords,
   Zoom passcodes, or the TaxSlayer FSA link in this file.
   Everything here is public.
   ============================================================ */
window.SITE = {
  taxYear: 2026,
  season: "2027 filing season",
  reviewed: "December 16, 2026",

  contact: {
    email: "vita@uwgb.edu",
    phone: "(920) 465-2719",
    /* Google Voice number. Only the site coordinator uses it, for every call back to a taxpayer. */
    callback: "(920) 785-8878",
    place: "Center for Financial Wellness, Wood Hall 118, UW-Green Bay"
  },

  /* Links. Set a value to null to show `pending` text instead of a link. */
  links: {
    interestForm: { url: "https://uwgreenbay.ca1.qualtrics.com/jfe/form/SV_dm2MJtA9OiQcUwS", label: "VITA volunteer form" },
    certification: { url: "https://linklearncertification.com/", label: "VITA/TCE Central (certification tests)" },
    taxslayer: { url: "https://vita.taxslayerpro.com/ProAvalon/CoreLink/Index?ReturnUrl=%2fProAvalon%2fLogin%2fLogOff", label: "TaxSlayer Production sign-in" },
    practiceLab: { url: "https://vita.taxslayerpro.com/IRSTraining", label: "TaxSlayer Practice Lab" },
    upload: { url: "https://uwgreenbay.ca1.qualtrics.com/jfe/form/SV_80MxifRqNG4fk2y", label: "Form 13615 upload form" },
    workshopSignup: { url: "https://uwgbcenterfinwell.as.me/schedule/7a6dd545", label: "Taxpayer appointment and workshop booking" },

    /* Waiting on the coordinator. Paste the link in place of null once access is restricted. */
    shiftSignup: { url: null, label: "Volunteer scheduling sheet", pending: "Ask the coordinator for the scheduling sheet link." },
    sharedDrive: { url: null, label: "VITA Resource Center (shared Drive)", pending: "Ask the coordinator for the shared Drive link." }
  },

  /* Tax figures. status: "confirmed" (read in the source on the date shown) or "pending". */
  figures: {
    dueDate:       { label: "Federal and Wisconsin due date", value: "April 15, 2027", source: "IRS Pub 4012 (Rev. 10-2026); WI Form 1 instructions (2026)", url: "https://www.irs.gov/pub/irs-pdf/p4012.pdf", checked: "2026-12-15", status: "confirmed" },
    due8843:       { label: "Form 8843 filed alone", value: "June 15, 2027", source: "IRS Pub 4011 (Rev. 10-2026)", url: "https://www.irs.gov/pub/irs-pdf/p4011.pdf", checked: "2026-12-15", status: "confirmed" },
    stdSingle:     { label: "Standard deduction: single or married filing separately", value: "$16,100", source: "IRS Pub 4012 (Rev. 10-2026)", url: "https://www.irs.gov/pub/irs-pdf/p4012.pdf", checked: "2026-12-15", status: "confirmed" },
    stdHoh:        { label: "Standard deduction: head of household", value: "$24,150", source: "IRS Pub 4012 (Rev. 10-2026)", url: "https://www.irs.gov/pub/irs-pdf/p4012.pdf", checked: "2026-12-15", status: "confirmed" },
    stdJoint:      { label: "Standard deduction: married filing jointly or qualifying surviving spouse", value: "$32,200", source: "IRS Pub 4012 (Rev. 10-2026)", url: "https://www.irs.gov/pub/irs-pdf/p4012.pdf", checked: "2026-12-15", status: "confirmed" },
    charity:       { label: "Cash charitable deduction without itemizing", value: "up to $1,000 ($2,000 joint)", source: "IRS Pub 4012 (Rev. 10-2026)", url: "https://www.irs.gov/pub/irs-pdf/p4012.pdf", checked: "2026-12-15", status: "confirmed" },
    eicMax:        { label: "Earned income credit, highest amount (three or more children)", value: "$8,231", source: "IRS Pub 4012 (Rev. 10-2026)", url: "https://www.irs.gov/pub/irs-pdf/p4012.pdf", checked: "2026-12-15", status: "confirmed" },
    eicInvest:     { label: "Earned income credit, investment income limit", value: "$12,200", source: "IRS Pub 4012 (Rev. 10-2026)", url: "https://www.irs.gov/pub/irs-pdf/p4012.pdf", checked: "2026-12-15", status: "confirmed" },
    qrIncome:      { label: "Qualifying relative gross income limit", value: "$5,300", source: "IRS Pub 4012 (Rev. 10-2026)", url: "https://www.irs.gov/pub/irs-pdf/p4012.pdf", checked: "2026-12-15", status: "confirmed" },
    ssBase:        { label: "Social Security wage base", value: "$184,500", source: "IRS Pub 15 (2026)", url: "https://www.irs.gov/pub/irs-pdf/p15.pdf", checked: "2026-12-15", status: "confirmed" },
    homestead:     { label: "Wisconsin homestead credit: household income must be less than", value: "$24,680", source: "WI DOR homestead credit page (2026 claims)", url: "https://www.revenue.wi.gov/Pages/FAQS/ise-home.aspx", checked: "2026-12-15", status: "confirmed" },
    wiNonres:      { label: "Wisconsin nonresident filing threshold (Form 1NPR)", value: "$2,000", source: "WI Form 1NPR instructions (2026)", url: "https://www.revenue.wi.gov/TaxForms2026/2026-Form1NPR-Inst.pdf", checked: "2026-12-15", status: "confirmed" },
    vitaIrs:       { label: "IRS general VITA income guideline", value: "about $70,244", source: "IRS free tax preparation page (Oct. 19, 2026)", url: "https://www.irs.gov/individuals/free-tax-return-preparation-for-qualifying-taxpayers", checked: "2026-12-15", status: "confirmed" },
    limitPrep:     { label: "UWGB limit when volunteers prepare the return (AGI)", value: "$69,000", source: "UWGB VITA page. Not yet confirmed for 2027", url: "https://www.uwgb.edu/vita/", checked: "2026-12-15", status: "pending" },
    limitFsa:      { label: "UWGB limit for self-filing (AGI)", value: "$95,000", source: "UWGB VITA page. Not yet confirmed for 2027", url: "https://www.uwgb.edu/vita/", checked: "2026-12-15", status: "pending" }
  },

  /* Shown on the home page, newest first. Keep it to about four. href is where the title links. */
  announcements: [
    { title: "Kickoff and Form 13615 due January 30", text: "The site kickoff meeting for all volunteers is Saturday, January 30, 2027. Pass your tests and send your signed Form 13615 by that day. The online courses are open now.", href: "volunteer/index.html#agreement" },
    { title: "Use the October 2026 Form 13614-C", text: "Every return needs the current intake form. For 1040-NR returns, use Form 13614-NR (October 2026).", href: "compliance/index.html#qsr2" },
    { title: "Pulling last year's data into a return", text: "Choose \"Pull Data to Current Return\" when you start, but leave last year's notes behind. Then enter the taxpayer's newest IP PIN, because an old or missing one causes a reject.", href: "operations/in-person.html#prepare" },
    { title: "Volunteer Tax Alerts", text: "Read each new IRS alert within seven business days after it comes out.", href: "https://www.irs.gov/individuals/quality-and-tax-alerts-for-irs-volunteer-programs" }
  ],

  /* Shown at the bottom of the Site materials page. */
  changelog: [
    { date: "2026-12-16", text: "The site kickoff meeting for all volunteers is January 30, 2027, and Form 13615 is due the same day. Step cards are simpler, and site procedures for e-file, callbacks, prior-year returns, and staffing are updated." },
    { date: "2026-12-16", text: "New left menu with five sections, a simpler home page, and new pages for site materials and coordinator season prep. The program is now called the Schwab Center VITA Program. The civil rights poster (Pub 4053) link now opens the October 2026 edition." },
    { date: "2026-12-15", text: "Hub created. Combines the former VITA Operation Guide, the site operation procedure, and the international student guide. Figures updated for tax year 2026." }
  ]
};
