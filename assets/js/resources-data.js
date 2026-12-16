/* ============================================================
   RESOURCE LIBRARY: one entry per link.
   topic: "Training" | "Intake and review" | "Rules and privacy" | "Tax law" |
          "Software" | "Wisconsin" | "International" | "Taxpayer help" | "Coordinator"
   rev  : revision printed on the document, or "" for web pages
   ============================================================ */
window.RESOURCES = (function () {
  var P = "https://www.irs.gov/pub/irs-pdf/";
  var W = "https://www.revenue.wi.gov/";
  var T = "https://support.taxslayerpro.com/hc/en-us/";
  return [
    /* Training */
    { title: "VITA/TCE Central: certification tests", topic: "Training", rev: "", url: "https://linklearncertification.com/", text: "Create your account, take the tests, and sign Form 13615." },
    { title: "Link & Learn Taxes lessons", topic: "Training", rev: "", url: "https://apps.irs.gov/app/vita/", text: "Free IRS courses for every certification level." },
    { title: "Pub 5378: Certification tests, getting started", topic: "Training", rev: "11-2026", url: P + "p5378.pdf", text: "Account setup with screenshots." },
    { title: "Form 6744: Volunteer Assistor's Test/Retest", topic: "Training", rev: "2026 returns", url: P + "f6744.pdf", text: "Practice scenarios and test questions." },
    { title: "Pub 4491: VITA/TCE Training Guide", topic: "Training", rev: "2026 returns", url: P + "p4491.pdf", text: "Full tax law lessons." },
    { title: "Pub 4491-X: Training Supplement", topic: "Training", rev: "New edition expected mid-January", url: P + "p4491x.pdf", text: "Late tax law changes. Check the year on the cover." },
    { title: "TaxSlayer Practice Lab", topic: "Training", rev: "", url: "https://vita.taxslayerpro.com/IRSTraining", text: "Practice returns with made-up data. Pub 5377 explains access." },
    { title: "Pub 5377: Practice Lab access", topic: "Training", rev: "10-2026", url: P + "p5377.pdf", text: "How to sign in to the Practice Lab." },
    { title: "Pub 5362: Continuing education credits", topic: "Training", rev: "9-2026", url: P + "p5362.pdf", text: "Rules for tax professionals who want CE credit." },
    { title: "UWGB VITA video channel", topic: "Training", rev: "", url: "https://www.youtube.com/@UWGBVITA/videos", text: "Short how-to videos from our site." },
    { title: "NotebookLM resource guide (2025 edition)", topic: "Training", rev: "2025", url: "https://notebooklm.google.com/notebook/21fc9b92-6876-43b3-a94c-732aa348779a", text: "AI search across tax year 2025 sources. Google sign-in needed. Confirm every answer in the 2026 Pub 4012, and never enter taxpayer information." },

    /* Intake and review */
    { title: "Form 13614-C: Intake/Interview and Quality Review Sheet", topic: "Intake and review", rev: "10-2026", url: P + "f13614c.pdf", text: "Required for every Form 1040 return volunteers prepare." },
    { title: "Form 13614-NR: Nonresident Alien Intake and Interview Sheet", topic: "Intake and review", rev: "10-2026", url: P + "f13614nr.pdf", text: "Intake sheet for Form 1040-NR returns." },
    { title: "Pub 5101: Intake/Interview and Quality Review Training", topic: "Intake and review", rev: "10-2026", url: P + "p5101.pdf", text: "The course behind the intake certification test." },
    { title: "Pub 5838: Intake/Interview and Quality Review Handbook", topic: "Intake and review", rev: "10-2026", url: P + "p5838.pdf", text: "How to run a good interview and review, with examples." },
    { title: "Form 14446: Virtual VITA/TCE Taxpayer Consent", topic: "Intake and review", rev: "11-2023", url: P + "f14446.pdf", text: "Required before any online or drop-off return." },
    { title: "Form 15080: Consent to Disclose to VITA/TCE Sites", topic: "Intake and review", rev: "10-2026", url: P + "f15080.pdf", text: "Optional. Lets other VITA sites pull this year's data next year." },
    { title: "DocuSign: Form 8879 signature request", topic: "Intake and review", rev: "", url: "https://powerforms.docusign.net/6a0228f0-90ff-401a-818f-77e8ca0b70e6?env=na3&acct=de998de2-34c0-4b3d-88ae-cee06198b782&accountId=de998de2-34c0-4b3d-88ae-cee06198b782", text: "Backup e-signature route. Ask the coordinator before using it." },

    /* Rules and privacy */
    { title: "Pub 5166: Volunteer Quality Site Requirements", topic: "Rules and privacy", rev: "10-2026", url: P + "p5166.pdf", text: "The 10 requirements every VITA site must meet." },
    { title: "Pub 4961: Volunteer Standards of Conduct", topic: "Rules and privacy", rev: "10-2026", url: P + "p4961.pdf", text: "Ethics training for all volunteers." },
    { title: "Pub 4299: Privacy, Confidentiality, and Civil Rights", topic: "Rules and privacy", rev: "10-2026", url: P + "p4299.pdf", text: "ID checks, consents, passwords, and handling taxpayer data." },
    { title: "Pub 5324: Requirements for alternative filing models", topic: "Rules and privacy", rev: "10-2026", url: P + "p5324.pdf", text: "How the 10 requirements apply online and in FSA workshops." },
    { title: "Pub 5450: VITA/TCE Site Operations", topic: "Rules and privacy", rev: "10-2025", url: P + "p5450.pdf", text: "In-person, online, drop-off, and FSA models." },
    { title: "Form 13615: Volunteer Standards of Conduct Agreement", topic: "Rules and privacy", rev: "10-2025", url: P + "f13615.pdf", text: "Sign after passing your tests and before your first shift." },
    { title: "Pub 4053: Your Civil Rights Are Protected", topic: "Rules and privacy", rev: "10-2026", url: P + "p4053esp.pdf", text: "Poster for all taxpayers, in English and Spanish. Replaces the 2012 version." },
    { title: "Pub 4836: VITA/TCE Free Tax Preparation Site Information", topic: "Rules and privacy", rev: "", url: P + "p4836en.pdf", text: "The VolTax poster. Display English and Spanish." },
    { title: "Pub 4836 in Spanish", topic: "Rules and privacy", rev: "", url: P + "p4836sp.pdf", text: "Spanish VolTax poster." },

    { title: "Pub 5455: Reporting data breaches", topic: "Rules and privacy", rev: "8-2021", url: P + "p5455.pdf", text: "What to do if taxpayer information is lost, stolen, or exposed." },
    { title: "Pub 5466: Ten reminders to stay safe", topic: "Rules and privacy", rev: "12-2021", url: P + "p5466.pdf", text: "Safety tips for volunteers and taxpayers at the site." },

    /* Tax law */
    { title: "Pub 4012: VITA/TCE Volunteer Resource Guide", topic: "Tax law", rev: "2026 returns", url: P + "p4012.pdf", text: "Your main desk reference: scope chart, decision trees, and software steps. Large file." },
    { title: "Pub 17: Your Federal Income Tax", topic: "Tax law", rev: "", url: "https://www.irs.gov/publications/p17", text: "Detailed federal rules for individuals. Check the tax year shown." },
    { title: "Volunteer Tax Alerts and Quality Alerts", topic: "Tax law", rev: "", url: "https://www.irs.gov/individuals/quality-and-tax-alerts-for-irs-volunteer-programs", text: "Read within seven business days of release." },
    { title: "Car loan interest: VIN decoder", topic: "Tax law", rev: "", url: "https://vpic.nhtsa.dot.gov/decoder/", text: "Check where a vehicle had final assembly." },
    { title: "Where to file a paper federal return", topic: "Tax law", rev: "", url: "https://www.irs.gov/filing/where-to-file-paper-tax-returns-with-or-without-a-payment", text: "IRS addresses by state and form." },

    /* Software */
    { title: "TaxSlayer Production sign-in", topic: "Software", rev: "", url: "https://vita.taxslayerpro.com/ProAvalon/CoreLink/Index?ReturnUrl=%2fProAvalon%2fLogin%2fLogOff", text: "Real taxpayer returns. Use your assigned username." },
    { title: "Email TaxSlayer support", topic: "Software", rev: "", url: "mailto:Support@VITA.TaxSlayerPro.com", text: "Software and signature problems. Never send taxpayer information." },
    { title: "Return notes", topic: "Software", rev: "", url: T + "articles/360059136153-ProWeb-Return-Notes", text: "Add notes the reviewer can see." },
    { title: "Scanned documents", topic: "Software", rev: "", url: T + "articles/360059133613-ProWeb-How-Do-I-Access-Scanned-Documents-for-a-Client", text: "Find files a taxpayer uploaded." },
    { title: "E-file submission page", topic: "Software", rev: "", url: T + "articles/4404516894106-ProWeb-E-File-Process-Submission-Page", text: "Signatures, return type, and Mark as complete." },
    { title: "Common Form 1040 reject codes", topic: "Software", rev: "", url: T + "articles/360009294953-Common-Form-1040-e-File-Reject-Codes", text: "Look up a code and its fix." },

    /* Wisconsin */
    { title: "Wisconsin Form 1 instructions", topic: "Wisconsin", rev: "2026", url: W + "TaxForms2026/2026-Form1-Inst.pdf", text: "Full-year Wisconsin residents." },
    { title: "Wisconsin Form 1NPR instructions", topic: "Wisconsin", rev: "2026", url: W + "TaxForms2026/2026-Form1NPR-Inst.pdf", text: "Nonresidents and part-year residents, including most international students." },
    { title: "Homestead credit: Schedule H instructions", topic: "Wisconsin", rev: "2026", url: W + "TaxForms2026/2026-ScheduleH-Inst.pdf", text: "Who qualifies and what to attach." },
    { title: "Wisconsin rent certificate", topic: "Wisconsin", rev: "2026", url: W + "TaxForms2026/2026-RentCertificate.pdf", text: "Renters need this for homestead credit." },
    { title: "Homestead credit questions and answers", topic: "Wisconsin", rev: "", url: W + "Pages/FAQS/ise-home.aspx", text: "Eligibility rules for 2026 claims." },
    { title: "My Tax Account: submit Form W-RA", topic: "Wisconsin", rev: "", url: "https://tap.revenue.wi.gov/mta/_/", text: "Upload homestead or veterans credit documents after e-filing." },
    { title: "Wisconsin mailing addresses", topic: "Wisconsin", rev: "", url: W + "Pages/FAQS/pcs-mail.aspx", text: "Paper return addresses by form." },
    { title: "Wisconsin refund status", topic: "Wisconsin", rev: "", url: W + "Pages/Apps/TaxReturnStatus.aspx", text: "Taxpayers can check their own refund." },
    { title: "School district and county lookup", topic: "Wisconsin", rev: "", url: "https://www.niche.com/k12/schools-near-you/?center=-87.946495,44.478424", text: "Enter the address to find both for the state return. Private website, so confirm with the taxpayer." },
    { title: "Oneida Reservation boundary map", topic: "Wisconsin", rev: "", url: "https://browncounty.maps.arcgis.com/apps/PublicInformation/index.html?appid=06882f39a8534687ba9fb1838f6b8ae7", text: "Brown County map for checking an address." },

    /* International */
    { title: "Pub 4011: Foreign Student and Scholar Resource Guide", topic: "International", rev: "2026 returns", url: P + "p4011.pdf", text: "Scope, residency charts, and treaty tables for 1040-NR volunteers." },
    { title: "Pub 519: U.S. Tax Guide for Aliens", topic: "International", rev: "2025 returns as of Dec. 2026", url: "https://www.irs.gov/publications/p519", text: "Detailed residency and filing rules." },
    { title: "Pub 901: U.S. Tax Treaties", topic: "International", rev: "9-2024", url: P + "p901.pdf", text: "Treaty summaries by country." },
    { title: "IRS tax treaty tables", topic: "International", rev: "", url: "https://www.irs.gov/individuals/international-taxpayers/tax-treaty-tables", text: "Rates and limits by income type." },
    { title: "Pub 4152: Electronic Toolkit for Nonresident Alien VITA Sites", topic: "International", rev: "", url: P + "p4152.pdf", text: "Toolkit for sites that serve nonresident students and scholars." },
    { title: "Form 8843", topic: "International", rev: "", url: P + "f8843.pdf", text: "Every exempt student or scholar files this, even with no income." },
    { title: "Form 1040-NR and instructions", topic: "International", rev: "Check the year", url: "https://www.irs.gov/forms-pubs/about-form-1040-nr", text: "Nonresident return." },
    { title: "I-94 travel history", topic: "International", rev: "", url: "https://i94.cbp.dhs.gov/", text: "Entry and exit dates for Schedule OI and Form 8843." },

    /* Taxpayer help */
    { title: "UWGB VITA website", topic: "Taxpayer help", rev: "", url: "https://www.uwgb.edu/vita/", text: "Public page for taxpayers." },
    { title: "Book an appointment or workshop", topic: "Taxpayer help", rev: "", url: "https://uwgbcenterfinwell.as.me/schedule/7a6dd545", text: "Taxpayer booking page." },
    { title: "IRS refund status", topic: "Taxpayer help", rev: "", url: "https://www.irs.gov/refunds", text: "Where's My Refund." },
    { title: "Find another VITA or TCE site", topic: "Taxpayer help", rev: "", url: "https://www.irs.gov/individuals/free-tax-return-preparation-for-qualifying-taxpayers", text: "For people we cannot serve." },
    { title: "Wood Hall parking lot", topic: "Taxpayer help", rev: "", url: "https://www.google.com/maps/place/Wood+Hall+Lot/@44.5310807,-87.9278901,17z", text: "Directions for in-person visits." },
    { title: "Scan documents with an iPhone", topic: "Taxpayer help", rev: "", url: "https://support.apple.com/en-us/108963", text: "Steps to share with online taxpayers." },
    { title: "Scan with the Center for Financial Wellness scanner", topic: "Taxpayer help", rev: "", url: "https://scribehow.com/viewer/How_to_Scan_a_File__rQxivmpWREmoacRvXfOgLg", text: "Steps for the on-site scanner." },

    /* Coordinator */
    { title: "Site Coordinator Corner", topic: "Coordinator", rev: "", url: "https://www.irs.gov/individuals/site-coordinator-corner", text: "IRS updates and forms for coordinators." },
    { title: "Pub 5683: Handbook for Partners and Site Coordinators", topic: "Coordinator", rev: "10-2026", url: P + "p5683.pdf", text: "Running a site from setup to closing." },
    { title: "Pub 5088: Site Coordinator Training", topic: "Coordinator", rev: "8-2026", url: P + "p5088.pdf", text: "Required each year, with a test." },
    { title: "Form 15272: VITA/TCE Security Plan", topic: "Coordinator", rev: "", url: P + "f15272.pdf", text: "Due by December 31 and before opening." },
    { title: "Form 13206: Volunteer Assistance Summary Report", topic: "Coordinator", rev: "", url: P + "f13206.pdf", text: "Volunteer list for the IRS territory office." },
    { title: "Form 13715: Volunteer Site Information Sheet", topic: "Coordinator", rev: "10-2025", url: P + "f13715.pdf", text: "Site details, hours, and online model." },
    { title: "Form 13533: Partner Sponsor Agreement", topic: "Coordinator", rev: "10-2025", url: P + "f13533.pdf", text: "Agreement between the partner and the IRS, signed in October." },
    { title: "Pub 5566: Ordering training and site materials", topic: "Coordinator", rev: "", url: P + "p5566.pdf", text: "How to order posters, forms, and training products with Form 2333-V." },
    { title: "Form 6729-D: Site Review Sheet", topic: "Coordinator", rev: "10-2026", url: P + "f6729d.pdf", text: "What an IRS reviewer checks. Useful for a self-check." },
    { title: "Pub 5140: Site and Return Reviews Job Aid", topic: "Coordinator", rev: "10-2026", url: P + "p5140.pdf", text: "How to review your own site." },
    { title: "Pub 6050: SPEC Quality Oversight Reviews", topic: "Coordinator", rev: "10-2026", url: P + "p6050.pdf", text: "What to expect during an IRS visit." },
    { title: "Pub 1345: Handbook for Authorized e-file Providers", topic: "Coordinator", rev: "", url: P + "p1345.pdf", text: "E-file timing and reject rules." }
  ];
})();
