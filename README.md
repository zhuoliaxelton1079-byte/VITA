# Schwab Center VITA Program: Volunteer Hub

Website for volunteers of the Schwab Center for Financial Wellness VITA Program at UW-Green Bay. The left menu has five sections: Home, Onboarding, Traditional Operations, Facilitated Self-Assistance, and Resources.

It is plain HTML, CSS, and JavaScript. There is no build step. GitHub Pages publishes the `main` branch.

## This site is public

Never add any of these:

- Volunteer or taxpayer names, emails, or documents
- The callback password, or any TaxSlayer password
- Zoom links or passcodes
- The TaxSlayer self-filing (FSA) link. IRS rules do not allow it on a public site
- Links to Google files that open without sign-in and hold private information

Git keeps old versions. Deleting something later does not remove it from the history.

## Where to change things

| To change | Edit |
|---|---|
| Contact details, announcements, shared links, tax figures, change log | `assets/js/site-data.js` |
| Shifts, training, workshops, deadlines | `assets/js/schedule-data.js` |
| The link library | `assets/js/resources-data.js` |
| The left menu, role picker, or return finder | `assets/js/site.js` |
| Coordinator task lists | `resources/season-prep.html` |
| Words on a page | The HTML file for that page |
| Treaty table and residency calculator | `international/index.html` and `assets/js/international.js` |

You can edit a file on GitHub: open it, choose the pencil, make the change, then commit. The site updates in a few minutes.

### The automatic check

After each change, GitHub runs `tools/check.js`. It looks for typing mistakes in the data files, broken links between pages, pages missing from the menu, and links that must not be public, such as Zoom or self-filing links. If it finds one, the change shows a red X, and GitHub usually emails you. Open the X to read the problem in plain words.

The check does not block publishing. It cannot recognize a password, a person's name, or a wrong tax figure, so read your change before you commit.

## Pages

| Folder | Pages |
|---|---|
| `index.html` | Home: announcements and important dates |
| `volunteer/` | Onboarding, training, schedule |
| `operations/` | In-person, online, e-file, lookup tools, checklists |
| `workshops/` | How workshops run, two facilitator guides, 1040 participant guide |
| `international/` | 1040-NR participant guide |
| `compliance/` | Quality Site Requirements and Standards of Conduct |
| `resources/` | Link library and tax figures, site materials, coordinator season prep |
| `404.html` | Shown when an address is wrong |

## Yearly update

Start in October, when the IRS releases new publications.

1. Read the new Pub 5166. Compare it with `compliance/`, the role picker, and the operations pages.
2. Read "What's new" in Pub 4012. Update `volunteer/training.html` and the figures in `site-data.js`.
3. Update the tax year, season, review date, and due dates in `site-data.js`.
4. Replace last season's dates in `schedule-data.js`.
5. Update years in `international/index.html`, and the treaty table, from the new Pub 4011.
6. Update Wisconsin links. Their addresses contain the year.
7. Update filing thresholds and steps in `workshops/1040-participant.html`.
8. Search all files for last year's number (for example, 2026) and check each result.
9. Set the income limits to `confirmed` after UWGB decides them.
10. Update the edition dates in `resources/site-materials.html` and the tasks in `resources/season-prep.html`, from the new Pub 5683.
11. Click through every page on a phone and a computer.

In mid-January, read Pub 4491-X for late changes.

## Try it on your computer

Open `index.html` in a browser. No server is needed. To run the check yourself, install Node and use `node tools/check.js`.

## Look and branding

Colors, type, and layout follow the UWGB design system. They are set at the top of `assets/hub.css`. `assets/cfw-logo.png` is official artwork from the Center for Financial Wellness: do not recolor, crop, or redraw it.
