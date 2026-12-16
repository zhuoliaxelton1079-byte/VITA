/* ============================================================
   Shared page behavior: top bar, left pane, footer, page menu, figures,
   links, checklists, and the interactive tools.
   Content lives in the HTML pages and the *-data.js files.
   ============================================================ */
(function () {
  "use strict";
  var ROOT = document.body.getAttribute("data-root") || "";
  var PAGE = document.body.getAttribute("data-page") || "";
  /* A typing mistake in a data file must not take the menu down with it. */
  var S = window.SITE || { taxYear: "", season: "", reviewed: "", contact: { email: "vita@uwgb.edu", place: "" }, links: {}, figures: {}, announcements: [], changelog: [] };
  var SCHEDULE = window.SCHEDULE || [], RESOURCES = window.RESOURCES || [];

  /* The left pane. tools/check.js confirms that every page listed here exists. */
  var NAV = [
    { label: "Home", href: "index.html" },
    { label: "Onboarding", items: [
      ["volunteer/index.html", "Steps to your first shift"],
      ["volunteer/training.html", "Training and certification"],
      ["volunteer/schedule.html", "Schedule and sign-up"]
    ] },
    { label: "Traditional Operations", items: [
      ["operations/in-person.html", "In-person operation"],
      ["operations/online.html", "Online operation"],
      ["operations/efile.html", "E-file and follow-up"],
      ["operations/tools.html", "Lookup tools and scanning"],
      ["operations/checklists.html", "Printable checklists"]
    ] },
    { label: "Facilitated Self-Assistance", items: [
      ["workshops/index.html", "How workshops run"],
      ["workshops/1040-facilitator.html", "1040 workshop: facilitator"],
      ["workshops/1040-participant.html", "1040 workshop: participant"],
      ["workshops/1040nr-facilitator.html", "1040-NR workshop: facilitator"],
      ["international/index.html", "1040-NR workshop: participant"]
    ] },
    { label: "Resources", items: [
      ["resources/index.html", "IRS publications and links"],
      ["resources/site-materials.html", "Site materials"],
      ["compliance/index.html", "Rules and compliance"],
      ["resources/season-prep.html", "Coordinator season prep"]
    ] }
  ];

  function el(tag, attrs, html) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    if (html != null) n.innerHTML = html;
    return n;
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
  }
  function url(u) { return /^(https?:|mailto:)/.test(u) ? u : ROOT + u; }
  function $(id) { return document.getElementById(id); }

  /* Private browsing can block storage, so never let it break the page. */
  var store = {
    get: function (k) { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* not saved */ } }
  };

  /* ----- Top bar, left pane, and footer ----- */
  var PUBLIC_SITE = "https://www.uwgb.edu/vita/";
  var header = $("site-header");
  if (header) {
    var html = NAV.map(function (g) {
      if (g.href) return '<a href="' + url(g.href) + '"' + (g.href === PAGE ? ' aria-current="page"' : "") + ">" + g.label + "</a>";
      /* The section you are in starts open. On the home page, every section does. */
      var open = PAGE === "index.html" || PAGE === "404.html" || g.items.some(function (i) { return i[0] === PAGE; });
      return "<details" + (open ? " open" : "") + "><summary>" + g.label + '</summary><div class="hub-menu">' +
        g.items.map(function (i) {
          return '<a href="' + url(i[0]) + '"' + (i[0] === PAGE ? ' aria-current="page"' : "") + ">" + i[1] + "</a>";
        }).join("") + "</div></details>";
    }).join("");
    header.className = "hub-header";
    header.innerHTML = '<div class="hub-bar"><button class="hub-toggle" type="button" aria-controls="hub-nav" aria-label="Menu">Menu</button>' +
      '<a class="hub-brand" href="' + url("index.html") + '"><img src="' + url("assets/cfw-logo.png") + '" width="179" height="52" alt="University of Wisconsin-Green Bay Center for Financial Wellness"><span>Schwab Center VITA Program<small>Volunteer Hub, ' + esc(S.season) +
      '</small></span></a><a class="hub-out" href="' + PUBLIC_SITE + '">UWGB VITA website</a></div>';
    var nav = el("nav", { class: "hub-nav", id: "hub-nav", "aria-label": "Main" }, html + '<a class="hub-ext" href="' + PUBLIC_SITE + '">UWGB VITA website</a>');
    var shade = el("div", { class: "hub-shade" });
    header.insertAdjacentElement("afterend", nav);
    nav.insertAdjacentElement("afterend", shade);

    /* Wide screens: the pane pushes the page, and the browser remembers if it is closed.
       Small screens: it slides over the page and always starts closed. */
    var toggle = header.querySelector(".hub-toggle"), body = document.body;
    var small = window.matchMedia("(max-width: 1080px)");
    var isOpen = function () { return small.matches ? body.classList.contains("nav-open") : !body.classList.contains("nav-closed"); };
    var syncPane = function () {
      toggle.setAttribute("aria-expanded", String(isOpen()));
      /* Keep keyboard focus out of the page behind an open slide-over menu. */
      [$("main"), $("site-footer")].forEach(function (n) { if (n) n.inert = small.matches && isOpen(); });
    };
    var closeSlide = function (focus) {
      body.classList.remove("nav-open");
      syncPane();
      if (focus) toggle.focus();
    };
    if (store.get("vita-hub:pane").closed) body.classList.add("nav-closed");
    syncPane();
    toggle.addEventListener("click", function () {
      if (small.matches) body.classList.toggle("nav-open");
      else store.set("vita-hub:pane", { closed: body.classList.toggle("nav-closed") });
      syncPane();
    });
    shade.addEventListener("click", function () { closeSlide(false); });
    nav.addEventListener("click", function (e) { if (small.matches && e.target.closest("a")) closeSlide(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && small.matches && isOpen()) closeSlide(true); });
    small.addEventListener("change", function () { closeSlide(false); });
    var current = nav.querySelector("[aria-current]");
    if (current && current.offsetTop > nav.clientHeight) nav.scrollTop = current.offsetTop - nav.clientHeight / 2;
  }
  var footer = $("site-footer");
  if (footer) {
    footer.className = "hub-footer";
    footer.innerHTML = "<div><div><p><strong>Schwab Center for Financial Wellness VITA Program, Volunteer Hub.</strong> This site supports IRS training. It does not replace it. When this site and a current IRS publication differ, follow the IRS publication and tell the coordinator.</p>" +
      "<p>This site stores no volunteer or taxpayer information. Checklist marks stay in your own browser.</p></div>" +
      '<div><p>Questions: <a href="mailto:' + S.contact.email + '">' + S.contact.email + '</a>. <a href="' + url("resources/site-materials.html#contact") + '">Who to ask</a></p><p>' + esc(S.contact.place) + "</p><p>Last reviewed " + esc(S.reviewed) + "</p></div></div>";
  }
  /* The tax year, at the right of the title band */
  var title = document.querySelector(".page-head > div, .hero");
  if (title && S.taxYear) title.appendChild(el("div", { class: "tax-year" }, "<div>" + S.taxYear + "</div><small>Tax year</small>"));
  document.querySelectorAll("[data-reviewed]").forEach(function (n) { n.textContent = S.reviewed; });

  /* ----- Figures and links kept in site-data.js ----- */
  document.querySelectorAll("[data-fig]").forEach(function (n) {
    var f = S.figures[n.getAttribute("data-fig")];
    if (!f) return;
    n.textContent = f.value;
    n.title = f.source;
    if (f.status === "pending") n.insertAdjacentHTML("afterend", ' <span class="rule rule-pending">Not confirmed for 2027</span>');
  });
  function linkHtml(key, cls) {
    if (/^https?:/.test(key)) return '<a class="' + (cls || "") + '" href="' + esc(key) + '">Open the form</a>';
    var l = S.links[key];
    if (!l) return "";
    return l.url ? '<a class="' + (cls || "") + '" href="' + esc(l.url) + '">' + esc(l.label) + "</a>" : '<span class="muted">' + esc(l.pending) + "</span>";
  }
  document.querySelectorAll("[data-link]").forEach(function (n) { n.innerHTML = linkHtml(n.getAttribute("data-link")); });

  var figs = $("figure-table");
  if (figs) {
    figs.innerHTML = Object.keys(S.figures).map(function (k) {
      var f = S.figures[k];
      return '<tr><th scope="row">' + esc(f.label) + "</th><td>" + esc(f.value) + '</td><td><a href="' + esc(f.url) + '">' + esc(f.source) + "</a></td><td>" +
        (f.status === "confirmed" ? '<span class="rule rule-irs">Confirmed</span>' : '<span class="rule rule-pending">Pending</span>') + "<br>" + esc(f.checked) + "</td></tr>";
    }).join("");
  }

  /* ----- "On this page" menu, built from the section headings ----- */
  var toc = $("toc");
  if (toc) {
    var targets = document.querySelectorAll(".block[id] > h2, .slip[id] h3, .sheet[id] h2");
    var list = el("ol");
    targets.forEach(function (h) {
      var box = h.closest(".slip[id], .sheet[id], .block[id]");
      var li = el("li"), a = el("a", { href: "#" + box.id });
      a.textContent = h.textContent;
      li.appendChild(a);
      list.appendChild(li);
    });
    toc.className = "toc";
    toc.setAttribute("aria-label", "On this page");
    toc.innerHTML = "<strong>On this page</strong>";
    toc.appendChild(list);
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          list.querySelectorAll("a").forEach(function (a) { a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id); });
        });
      }, { rootMargin: "-15% 0px -70% 0px" });
      list.querySelectorAll("a").forEach(function (a) { io.observe($(a.getAttribute("href").slice(1))); });
    }
  }

  /* ----- Checklists: plain lists in the HTML become saved checkboxes ----- */
  document.querySelectorAll("ul.checklist[data-list]").forEach(function (ul) {
    var key = "vita-hub:" + S.taxYear + ":" + ul.getAttribute("data-list");
    var saved = store.get(key);
    ul.querySelectorAll("li").forEach(function (li, i) {
      var id = ul.getAttribute("data-list") + "-" + i;
      var label = el("label", { for: id }, li.innerHTML);
      var box = el("input", { type: "checkbox", id: id });
      box.checked = !!saved[i];
      label.classList.toggle("checked", box.checked);
      box.addEventListener("change", function () {
        saved[i] = box.checked;
        label.classList.toggle("checked", box.checked);
        store.set(key, saved);
      });
      li.innerHTML = "";
      li.appendChild(box);
      li.appendChild(label);
    });
    var sheet = ul.closest(".sheet");
    var tools = sheet && sheet.querySelector(".sheet-tools");
    if (!tools) return;
    var print = el("button", { type: "button", class: "btn-primary" }, "Print");
    var clear = el("button", { type: "button", class: "btn-secondary" }, "Clear marks");
    print.addEventListener("click", function () {
      var others = document.querySelectorAll(".sheet, .block > :not(.sheet)");
      others.forEach(function (o) { if (o !== sheet) o.classList.add("print-hide"); });
      document.body.classList.add("print-one");
      /* Phones return from print() before the page is captured, so clean up afterward. */
      window.addEventListener("afterprint", function () {
        document.body.classList.remove("print-one");
        others.forEach(function (o) { o.classList.remove("print-hide"); });
      }, { once: true });
      window.print();
    });
    clear.addEventListener("click", function () {
      saved = {};
      store.set(key, saved);
      ul.querySelectorAll("input").forEach(function (b) { b.checked = false; b.nextSibling.classList.remove("checked"); });
    });
    tools.appendChild(print);
    tools.appendChild(clear);
  });

  /* ----- Home page lists ----- */
  var news = $("announcements");
  if (news) news.innerHTML = S.announcements.map(function (a) {
    return '<li><strong><a href="' + url(a.href) + '">' + esc(a.title) + "</a></strong>" + esc(a.text) + "</li>";
  }).join("");
  var log = $("changelog");
  if (log) log.innerHTML = S.changelog.map(function (c) { return "<li><strong>" + esc(c.date) + "</strong>" + esc(c.text) + "</li>"; }).join("");

  /* ----- Schedule ----- */
  function today() {
    var d = new Date();
    return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
  }
  function upcoming() {
    return SCHEDULE.filter(function (e) { return !e.date || e.date >= today(); })
      .sort(function (a, b) { return (a.date || "9999") < (b.date || "9999") ? -1 : (a.date || "9999") > (b.date || "9999") ? 1 : 0; });
  }
  function eventRow(e) {
    var day = e.date ? new Date(e.date + "T12:00:00").toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" }) : "Date to be announced";
    return '<li><div class="side">' + day + "</div><div><h3>" + (e.page ? '<a href="' + esc(url(e.page)) + '">' + esc(e.title) + "</a>" : esc(e.title)) + "</h3><p>" + esc(e.when) + (e.where ? ". " + esc(e.where) : "") + "</p>" +
      (e.note ? "<p>" + esc(e.note) + "</p>" : "") + '<p class="muted">' + esc(e.type) + " for: " + esc(e.roles.join(", ")) + "</p></div><div>" + (e.link ? linkHtml(e.link) : "") + "</div></li>";
  }
  function coordinatorOnly(e) { return e.roles.length === 1 && e.roles[0] === "Coordinator"; }
  /* Home: dates for volunteers. Coordinator-only deadlines are on the season prep page. */
  var next = $("next-dates");
  if (next) next.innerHTML = upcoming().filter(function (e) { return !coordinatorOnly(e); }).map(function (e) {
    var day = e.date ? new Date(e.date + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "To be announced";
    return '<li><div class="side">' + day + '</div><div><a href="' + esc(url(e.page || "volunteer/schedule.html")) + '">' + esc(e.title) + "</a></div></li>";
  }).join("");
  var coord = $("coordinator-dates");
  if (coord) coord.innerHTML = upcoming().filter(function (e) { return e.date && coordinatorOnly(e); }).map(eventRow).join("") || "<li><p>No coordinator deadlines are left this season.</p></li>";
  var sched = $("schedule-list");
  if (sched) {
    var drawSched = function () {
      var t = $("f-type").value, r = $("f-role").value;
      var found = upcoming().filter(function (e) { return (!t || e.type === t) && (!r || e.roles.indexOf(r) > -1); });
      sched.innerHTML = found.map(eventRow).join("") || "<li><p>Nothing matches these filters. Choose \"All\" to see everything.</p></li>";
      $("schedule-count").textContent = found.length + (found.length === 1 ? " item" : " items");
    };
    $("f-type").addEventListener("change", drawSched);
    $("f-role").addEventListener("change", drawSched);
    drawSched();
  }

  /* ----- Resource library ----- */
  function resourceRow(r) {
    return '<li><div class="side">' + esc(r.topic) + '</div><div><h3><a href="' + esc(r.url) + '">' + esc(r.title) + "</a></h3><p>" + esc(r.text) + '</p></div><div class="muted">' + (r.rev ? "Edition: " + esc(r.rev) : "") + "</div></li>";
  }
  /* A short list of one topic, such as data-topic="Training" */
  document.querySelectorAll("[data-topic]").forEach(function (ul) {
    ul.innerHTML = RESOURCES.filter(function (r) { return r.topic === ul.getAttribute("data-topic"); }).map(resourceRow).join("");
  });
  var lib = $("resource-list");
  if (lib) {
    var topics = RESOURCES.map(function (r) { return r.topic; }).filter(function (t, i, a) { return a.indexOf(t) === i; });
    topics.forEach(function (t) { $("f-topic").appendChild(el("option", { value: t }, esc(t))); });
    var drawLib = function () {
      var words = $("f-search").value.toLowerCase().split(/\s+/).filter(Boolean), t = $("f-topic").value;
      var found = RESOURCES.filter(function (r) {
        var hay = (r.title + " " + r.text + " " + r.topic).toLowerCase();
        return (!t || r.topic === t) && words.every(function (w) { return hay.indexOf(w) > -1; });
      });
      lib.innerHTML = found.map(resourceRow).join("") || "<li><p>No links match. Try one word, such as \"homestead\" or \"13614\".</p></li>";
      $("resource-count").textContent = found.length + (found.length === 1 ? " link" : " links");
    };
    $("f-search").addEventListener("input", drawLib);
    $("f-topic").addEventListener("change", drawLib);
    drawLib();
  }

  /* ----- Role picker (Pub 5166, Rev. 10-2026, training table) ----- */
  var VSC = "Volunteer Standards of Conduct (Pub 4961)", INTAKE = "Intake/Interview and Quality Review (Pub 5101)";
  var ROLES = {
    greeter: { need: [VSC], note: "You may greet, give directions, and help with equipment. You may not help with Form 13614-C, assign returns, or answer tax questions without more certification." },
    intake: { need: [VSC, INTAKE, "Tax law, if you answer any tax law question. The level must match the question"], note: "Covers greeters, screeners, and client facilitators who help with Form 13614-C or assign returns." },
    preparer: { need: [VSC, INTAKE, "Tax law: Basic or higher, matched to the return"], uwgb: "Advanced tax law certification", note: "You may prepare only the topics covered by your certification." },
    reviewer: { need: [VSC, INTAKE, "Tax law at or above the level of every return you review"], uwgb: "Advanced tax law certification", note: "You can never review a return you prepared." },
    nr: { need: [VSC, INTAKE, "Advanced tax law", "Foreign Student and Scholar"], note: "IRS rules require Advanced before this specialty test. Use Form 13614-NR and Pub 4011." },
    fsa: { need: [VSC, "Tax law, if you answer tax law questions. The level must match the question"], uwgb: "Ask the coordinator which tax law level the workshop needs", note: "Helping only with screens, printing, or login needs Standards of Conduct alone. For the 1040-NR workshop, tax questions need Foreign Student and Scholar certification." },
    coordinator: { need: [VSC, INTAKE, "Site Coordinator training and test (Pub 5088)", "Tax law, if you prepare, review, correct rejects, or answer tax questions"], note: "Applies to alternates too. Pass the Site Coordinator Test before doing any coordinator duty." },
    instructor: { need: [VSC, INTAKE, "Tax law: Advanced or higher, matched to what you teach"], note: "Certify before you teach." }
  };
  var role = $("role");
  if (role) role.addEventListener("change", function () {
    var r = ROLES[role.value], out = $("role-answer");
    if (!r) { out.innerHTML = ""; return; }
    out.innerHTML = '<h3>What you need</h3><p><span class="rule rule-irs">IRS minimum</span></p><ul>' + r.need.map(function (n) { return "<li>" + n + "</li>"; }).join("") + "</ul>" +
      (r.uwgb ? '<p><span class="rule rule-uwgb">UWGB</span> ' + r.uwgb + "</p>" : "") + "<p>" + r.note + "</p><p>Everyone also signs Form 13615 and shows a government-issued photo ID before the first shift.</p>";
  });

  /* ----- "Where should this return go?" ----- */
  var router = $("router-form");
  if (router) router.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var f = new FormData(router), status = f.get("status"), scope = f.get("scope"), income = f.get("income"), how = f.get("how");
    var out = $("router-answer"), r;
    var L = function (href, text) { return '<a href="' + url(href) + '">' + text + "</a>"; };
    if (!status || !scope || !income || !how) {
      r = ["ask", "Answer all four questions", "Each answer can change where the return goes."];
    } else if (status === "other") {
      r = ["stop", "Refer to a tax professional", "Returns for other nonresidents and for dual-status years are outside what our volunteers prepare."];
    } else if (status === "unsure") {
      r = ["ask", "Settle tax residency first", "Use the " + L("international/index.html#residency", "residency calculator") + " or the charts in Pub 4011. Then come back and answer again."];
    } else if (scope === "yes") {
      r = ["stop", "Out of scope: refer to a tax professional", "Explain kindly that VITA volunteers are not trained or protected for this topic."];
    } else if (scope === "unsure") {
      r = ["ask", "Check the Scope of Service chart", "It is at the front of " + '<a href="https://www.irs.gov/pub/irs-pdf/p4012.pdf">Pub 4012</a>' + ". For 1040-NR returns, use page 3 of " + '<a href="https://www.irs.gov/pub/irs-pdf/p4011.pdf">Pub 4011</a>' + ". Ask the coordinator if it is still unclear."];
    } else if (income === "over") {
      r = ["ask", "Ask the coordinator about income limits", "The taxpayer may still fit the self-filing limit, which is higher, or another free filing option."];
    } else if (status === "nr") {
      r = how === "self"
        ? ["go", "1040-NR self-filing workshop", "Start with the " + L("workshops/1040nr-facilitator.html", "facilitator guide") + " and give the taxpayer the " + L("international/index.html", "participant guide") + "."]
        : ["ask", "Ask for a Foreign Student certified volunteer", "Only volunteers with Foreign Student and Scholar certification may prepare or review Form 1040-NR. If none is on shift, offer the " + L("workshops/1040nr-facilitator.html", "1040-NR workshop") + "."];
    } else if (how === "self") {
      r = ["go", "1040 self-filing workshop", "Start with the " + L("workshops/1040-facilitator.html", "facilitator guide") + " and give the taxpayer the " + L("workshops/1040-participant.html", "participant guide") + "."];
    } else if (how === "online") {
      r = ["go", "Online tax prep", "Form 14446 must be signed first. Follow the " + L("operations/online.html", "online steps") + "."];
    } else {
      r = ["go", "In-person tax prep", "Start intake with Form 13614-C. Follow the " + L("operations/in-person.html", "in-person steps") + "."];
    }
    out.className = "answer " + r[0];
    out.innerHTML = "<h3>" + r[1] + "</h3><p>" + r[2] + "</p>";
    out.focus();
  });
})();
