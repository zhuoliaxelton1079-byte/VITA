
/* Tools for the 1040-NR participant guide.
   Yearly update: the three years below, the day-input labels in
   international/index.html, and treatyData (IRS Pub 4011). */
const YEARS = [2026, 2025, 2024];

// ===== RESIDENCY CALCULATOR =====
const STUDENTS = { f1: 'F-1', j1_student: 'J-1', m1: 'M-1' };
const byId = id => document.getElementById(id);

function needsDayCount(visa, years) {
  if (STUDENTS[visa]) return years === '6';
  if (visa === 'j1_teacher') return Number(years) > 2;
  return visa === 'h1b' || visa === 'other';
}

function updateResidencyHints() {
  const visa = byId('visaType').value;
  byId('yearsGroup').style.display = visa === 'h1b' || visa === 'other' ? 'none' : 'block';
  byId('sptSection').style.display = needsDayCount(visa, byId('yearsInUS').value) ? 'block' : 'none';
  byId('residencyResult').classList.remove('show');
}

function calcSPT() {
  const days = YEARS.map(y => Math.max(0, parseInt(byId('days' + y).value, 10) || 0));
  const weighted = days[0] + days[1] / 3 + days[2] / 6;
  const shown = Math.round(weighted * 10) / 10;
  byId('sptCalcResult').style.display = days.some(Boolean) ? 'block' : 'none';
  byId('sptFormula').textContent = days[0] + ' + (' + days[1] + ' ÷ 3) + (' + days[2] + ' ÷ 6) = ' + shown + ' weighted days';
  return { now: days[0], shown: shown, meets: days[0] >= 31 && weighted >= 183 };
}

function showResidency(kind, title, html) {
  byId('residencyResult').className = 'result-box show result-' + kind;
  byId('residencyResultHeader').textContent = title;
  byId('residencyResultBody').innerHTML = html;
}

function calculateResidency() {
  const visa = byId('visaType').value;
  const years = byId('yearsInUS').value;
  const NEXT_NR = '<ul style="padding-left:20px;margin-top:8px;">' +
    '<li>File <strong>Form 1040-NR</strong> if you had taxable U.S. income or want a refund</li>' +
    '<li>No standard deduction, except for students from India</li>' +
    '<li>You may qualify for <a href="#treaty">treaty benefits</a></li>' +
    '<li>For Wisconsin, use <strong>Form 1NPR</strong></li></ul>';

  if (!visa) return showResidency('warning', 'Choose your visa type', '<p>Answer question 1 first.</p>');
  if ((STUDENTS[visa] || visa === 'j1_teacher') && !years) {
    return showResidency('warning', 'Choose your year', '<p>Answer question 2. Any part of a calendar year counts as a full year.</p>');
  }

  if (!needsDayCount(visa, years)) {
    const who = STUDENTS[visa] ? STUDENTS[visa] + ' student in calendar year ' + years + ' of 5' : 'J-1 teacher, researcher, or trainee in calendar year ' + years + ' of 2';
    return showResidency('nonresident', 'You are likely a NONRESIDENT for tax purposes',
      '<p>As a ' + who + ', your days do not count toward the Substantial Presence Test.</p>' +
      '<p style="margin-top:10px;"><strong>File Form 8843</strong>, even if you had no income.</p>' + NEXT_NR +
      '<p style="margin-top:10px;">This assumes you had no green card in 2026. If you changed visa status during the year, ask a certified volunteer.</p>');
  }

  const spt = calcSPT();
  if (!spt.now) {
    byId('sptSection').style.display = 'block';
    return showResidency('warning', 'Enter your days in the U.S.', '<p>Enter your days for ' + YEARS[0] + ' and the two years before. Use 0 for years when you were an exempt student or scholar.</p>');
  }
  const math = '<strong>' + spt.now + ' days in ' + YEARS[0] + '</strong> and <strong>' + spt.shown + ' weighted days</strong>';
  if (spt.meets) {
    return showResidency('resident', 'You are likely a RESIDENT for tax purposes',
      '<p>You meet the Substantial Presence Test, with ' + math + '. The test needs 31 and 183.</p>' +
      '<ul style="padding-left:20px;margin-top:8px;"><li>File <strong>Form 1040</strong>, and report worldwide income</li>' +
      '<li>You may take the standard deduction</li><li>Social Security and Medicare taxes usually apply</li></ul>' +
      '<p style="margin-top:10px;">Go to the <a href="../workshops/1040-participant.html">1040 participant guide</a>. Some students can still claim nonresident status through a closer connection to another country. That claim, and a year when you are a resident for only part of the year, are out of scope for VITA.</p>' +
      '<p style="margin-top:10px;">Resident for tax purposes does not mean resident for immigration purposes.</p>');
  }
  showResidency('nonresident', 'You are likely a NONRESIDENT for tax purposes',
    '<p>You do not meet the Substantial Presence Test, with ' + math + '. The test needs 31 and 183.</p>' + NEXT_NR);
}

// ===== TREATY CHECKER =====
// Source: IRS Pub 4011 (Rev. 10-2026), pages 15 and 17. The tables on the page are built from this list.
const treatyData = {
  // Scholarships: [most years in the U.S., treaty article]
  code16: {
    'Armenia': ['5', 'VI(1)'],
    'Azerbaijan': ['5', 'VI(1)'],
    'Bangladesh': ['No limit', '21(2)'],
    'Belarus': ['5', 'VI(1)'],
    'China': ['No limit', '20(b)'],
    'Cyprus': ['5', '21(1)'],
    'Czech Republic': ['5', '21(1)'],
    'Egypt': ['5', '23(1)'],
    'Estonia': ['5', '20(1)'],
    'France': ['5', '21(1)'],
    'Georgia': ['5', 'VI(1)'],
    'Germany': ['No limit', '20(3)'],
    'Iceland': ['5', '19(1)'],
    'Indonesia': ['5', '19(1)'],
    'Israel': ['5', '24(1)'],
    'Kazakhstan': ['5', '19'],
    'Korea, South': ['5', '21(1)'],
    'Kyrgyzstan': ['5', 'VI(1)'],
    'Latvia': ['5', '20(1)'],
    'Lithuania': ['5', '20(1)'],
    'Moldova': ['5', 'VI(1)'],
    'Morocco': ['5', '18'],
    'Netherlands': ['3', '22(2)'],
    'Norway': ['5', '16(1)'],
    'Philippines': ['5', '22(1)'],
    'Poland': ['5', '18(1)'],
    'Portugal': ['5', '23(1)'],
    'Romania': ['5', '20(1)'],
    'Slovak Republic': ['5', '21(1)'],
    'Slovenia': ['5', '20(1)'],
    'Spain': ['5', '22(1)'],
    'Tajikistan': ['5', 'VI(1)'],
    'Thailand': ['5', '22(1)'],
    'Trinidad and Tobago': ['5', '19(1)'],
    'Tunisia': ['5', '20'],
    'Turkmenistan': ['5', 'VI(1)'],
    'Ukraine': ['5', '20'],
    'Uzbekistan': ['5', 'VI(1)'],
    'Venezuela': ['5', '21(1)']
  },
  // Student wages: [yearly limit, most years in the U.S., treaty article]
  code20: {
    'Bangladesh': ['$8,000', 'No limit', '21(2)'],
    'Belgium': ['$9,000', 'No limit', '19(1)(b)'],
    'Bulgaria': ['$9,000', 'No limit', '19(1)(b)'],
    'Chile': ['No limit', 'No limit', '20'],
    'China': ['$5,000', 'No limit', '20(c)'],
    'Cyprus': ['$2,000', '5', '21(1)'],
    'Czech Republic': ['$5,000', '5', '21(1)'],
    'Egypt': ['$3,000', '5', '23(1)'],
    'Estonia': ['$5,000', '5', '20(1)'],
    'France': ['$5,000', '5', '21(1)'],
    'Germany': ['$9,000', '4', '20(4)'],
    'Iceland': ['$9,000', '5', '19(1)'],
    'Indonesia': ['$2,000', '5', '19(1)'],
    'Israel': ['$3,000', '5', '24(1)'],
    'Korea, South': ['$2,000', '5', '21(1)'],
    'Latvia': ['$5,000', '5', '20(1)'],
    'Lithuania': ['$5,000', '5', '20(1)'],
    'Luxembourg': ['No limit', '2', '21(2)'],
    'Malta': ['$9,000', 'No limit', '20(2)'],
    'Morocco': ['$2,000', '5', '18'],
    'Netherlands': ['$2,000', 'No limit', '22(1)'],
    'Norway': ['$2,000', '5', '16(1)'],
    'Pakistan': ['$5,000', 'No limit', 'XIII(1)'],
    'Philippines': ['$3,000', '5', '22(1)'],
    'Poland': ['$2,000', '5', '18(1)'],
    'Portugal': ['$5,000', '5', '23(1)'],
    'Romania': ['$2,000', '5', '20(1)'],
    'Slovak Republic': ['$5,000', '5', '21(1)'],
    'Slovenia': ['$5,000', '5', '20(1)'],
    'Spain': ['$5,000', '5', '22(1)'],
    'Thailand': ['$3,000', '5', '22(1)'],
    'Trinidad and Tobago': ['$2,000', '5', '19(1)'],
    'Tunisia': ['$4,000', '5', '20'],
    'Venezuela': ['$5,000', '5', '21(1)']
  }
};

const CIS = 'Generally limited to $10,000 of scholarship income for ordinary living expenses.';
const APPRENTICE = 'A 2-year limit applies to business or technical apprentices.';
const RETRO = 'If you go over the time or dollar limit in the treaty, you can lose the benefit for earlier years too.';
const treatyNotes = {
  'Armenia': CIS, 'Azerbaijan': CIS, 'Belarus': CIS, 'Georgia': CIS, 'Kyrgyzstan': CIS,
  'Moldova': CIS, 'Tajikistan': CIS, 'Turkmenistan': CIS, 'Uzbekistan': CIS,
  'Bangladesh': APPRENTICE,
  'Chile': 'Covers only payments from sources outside the U.S. Wages from a U.S. job are not covered.',
  'China': 'You may keep this benefit after you become a resident for tax purposes, while you are still a student. It does not cover residents of Hong Kong, Macao, or Taiwan.',
  'Germany': 'For wages: ' + RETRO,
  'Luxembourg': APPRENTICE + ' ' + RETRO,
  'Canada': 'Canada uses a different rule (Article XV). Wages are exempt only if you earned $10,000 or less. If you earned more, all of it is taxed. This claim is out of scope for VITA, so see a tax professional.',
  'India': 'Students from India may take the $16,100 standard deduction on the federal return. It does not apply in Wisconsin.',
  'Russia': 'The U.S.-Russia treaty is suspended for students and scholars.'
};

function checkTreaty() {
  const country = document.getElementById('treatyCountry').value;
  const incomeType = document.getElementById('treatyIncomeType').value;
  const resultDiv = document.getElementById('treatyResult');
  const noTreatyDiv = document.getElementById('noTreatyResult');

  if (!country || !incomeType) {
    resultDiv.classList.remove('show');
    noTreatyDiv.classList.remove('show');
    return;
  }

  const note = treatyNotes[country] ? '<p style="margin-top:8px;"><strong>Note:</strong> ' + treatyNotes[country] + '</p>' : '';

  if (country === 'OTHER') {
    resultDiv.classList.remove('show');
    noTreatyDiv.classList.add('show');
    document.getElementById('noTreatyDesc').textContent = 'Your country does not appear in the treaty benefit tables for students. Standard U.S. tax rates apply. Check IRS Publication 901 to be sure.';
    return;
  }

  const has16 = treatyData.code16[country];
  const has20 = treatyData.code20[country];

  let found = false;
  let html = '';
  let title = '';
  let desc = '';
  let instructions = '';

  if (incomeType === '16' && has16) {
    found = true;
    title = `${country} has Treaty Benefits for Scholarships (Income Code 16)`;
    desc = 'Your country has a tax treaty with the U.S. that may exempt scholarship or fellowship income from U.S. taxation.';
    html = `
      <div class="treaty-detail-item"><div class="label">Max Years in U.S.</div><div class="value">${has16[0]}</div></div>
      <div class="treaty-detail-item"><div class="label">Treaty Article</div><div class="value">${has16[1]}</div></div>
      <div class="treaty-detail-item"><div class="label">Income Code</div><div class="value">16</div></div>
    `;
    instructions = `<strong>How to Claim:</strong> Report the treaty-exempt scholarship income on Form 1040-NR, Schedule OI, Item L. Enter the treaty article number (${has16[1]}) and the exempt amount. Wisconsin usually follows the treaty too.`;
  } else if (incomeType === '20' && has20) {
    found = true;
    title = `${country} has Treaty Benefits for Student Wages (Income Code 20)`;
    desc = 'Your country has a tax treaty with the U.S. that may exempt student employment wages up to the annual limit.';
    html = `
      <div class="treaty-detail-item"><div class="label">Annual Limit</div><div class="value">${has20[0]}</div></div>
      <div class="treaty-detail-item"><div class="label">Year Limit</div><div class="value">${has20[1]}</div></div>
      <div class="treaty-detail-item"><div class="label">Treaty Article</div><div class="value">${has20[2]}</div></div>
      <div class="treaty-detail-item"><div class="label">Income Code</div><div class="value">20</div></div>
    `;
    instructions = `<strong>How to Claim:</strong> If your employer has not already applied treaty benefits on your W-2, enter the treaty-exempt amount on Schedule OI, Item L of Form 1040-NR. For Wisconsin, leave treaty-exempt wages out of both columns of Form 1NPR.`;
  } else if (incomeType === 'both') {
    if (has16 || has20) {
      found = true;
      title = `${country} has Treaty Benefits`;
      desc = 'Your country has treaty benefits for one or more income types.';
      if (has16) html += `<div class="treaty-detail-item"><div class="label">Scholarship (Code 16) — Max Years</div><div class="value">${has16[0]}</div></div><div class="treaty-detail-item"><div class="label">Scholarship Treaty Article</div><div class="value">${has16[1]}</div></div>`;
      if (has20) html += `<div class="treaty-detail-item"><div class="label">Wages (Code 20) — Annual Limit</div><div class="value">${has20[0]}</div></div><div class="treaty-detail-item"><div class="label">Wages — Max Years</div><div class="value">${has20[1]}</div></div><div class="treaty-detail-item"><div class="label">Wages Treaty Article</div><div class="value">${has20[2]}</div></div>`;
      instructions = `<strong>How to Claim:</strong> Report treaty-exempt amounts on Schedule OI, Item L of Form 1040-NR. Enter the treaty article for each income type. Wisconsin usually follows the treaty too.`;
    }
  }

  if (found) {
    document.getElementById('treatyResultTitle').textContent = title;
    document.getElementById('treatyResultDesc').textContent = desc;
    document.getElementById('treatyDetailGrid').innerHTML = html;
    document.getElementById('treatyInstructions').innerHTML = instructions + note;
    resultDiv.classList.add('show');
    noTreatyDiv.classList.remove('show');
  } else {
    resultDiv.classList.remove('show');
    noTreatyDiv.classList.add('show');
    let msg = '';
    if (incomeType === '16') msg = `${country} does not have a tax treaty benefit for scholarship/fellowship income (Income Code 16). Your scholarship income may be subject to the standard 14% withholding rate.`;
    else if (incomeType === '20') msg = `${country} does not have a tax treaty benefit for student wages (Income Code 20). Your wages are taxed at standard rates.`;
    else msg = `${country} does not appear to have treaty benefits for the selected income types. Check IRS Publication 901 for complete treaty information.`;
    document.getElementById('noTreatyDesc').innerHTML = msg + note;
  }
}

// ===== CHECKLIST =====
const TOTAL_CHECKS = 20;
const CHECK_KEY = 'vita-hub:' + YEARS[0] + ':nr-guide';
function restoreChecklist() {
  let saved = [];
  try { saved = JSON.parse(localStorage.getItem(CHECK_KEY)) || []; } catch (e) { /* storage blocked */ }
  saved.forEach(id => { const box = byId(id); if (box) box.checked = true; });
}
function updateChecklist() {
  const checkboxes = document.querySelectorAll('.checklist input[type=checkbox]');
  try { localStorage.setItem(CHECK_KEY, JSON.stringify([...checkboxes].filter(c => c.checked).map(c => c.id))); } catch (e) { /* storage blocked */ }
  let checked = 0;
  checkboxes.forEach(cb => {
    const label = cb.nextElementSibling;
    if (cb.checked) {
      checked++;
      label.classList.add('checked');
    } else {
      label.classList.remove('checked');
    }
  });
  const pct = Math.round((checked / TOTAL_CHECKS) * 100);
  document.getElementById('checklistProgressFill').style.width = pct + '%';
  document.getElementById('checklistProgressLabel').textContent = `${checked} of ${TOTAL_CHECKS} items completed`;
  document.getElementById('sidebarProgress').style.width = pct + '%';
  document.getElementById('sidebarProgressLabel').textContent = `${checked} of ${TOTAL_CHECKS} items completed`;
}

// ===== TABS =====
function switchTab(btn, panelId) {
  const container = btn.closest('.tab-container');
  container.querySelectorAll('.tab-btn').forEach(b => {
    const on = b === btn;
    b.classList.toggle('active', on);
    b.setAttribute('aria-selected', String(on));
    b.tabIndex = on ? 0 : -1;
  });
  container.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.id === panelId));
}

// Tab roles and arrow keys, so the tabs work with a keyboard and a screen reader
function setupTabs() {
  document.querySelectorAll('.tab-container').forEach(container => {
    const tabs = [...container.querySelectorAll('.tab-btn')];
    container.querySelector('.tab-buttons').setAttribute('role', 'tablist');
    tabs.forEach((tab, i) => {
      const panelId = tab.getAttribute('onclick').match(/'([^']+)'/)[1];
      const panel = byId(panelId);
      const on = tab.classList.contains('active');
      tab.id = panelId + '-btn';
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-controls', panelId);
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', tab.id);
      tab.addEventListener('keydown', e => {
        const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (!step) return;
        const next = tabs[(i + step + tabs.length) % tabs.length];
        next.focus();
        next.click();
      });
    });
  });
}

// ===== ACCORDION =====
function toggleAccordion(header) {
  const body = header.nextElementSibling;
  const isOpen = header.classList.contains('open');
  header.classList.toggle('open', !isOpen);
  header.setAttribute('aria-expanded', String(!isOpen));
  body.classList.toggle('open', !isOpen);
}

// ===== SCROLL OFFSET FOR THE STICKY HEADER =====
function getHeaderHeight() {
  const header = document.querySelector('.hub-header');
  return header ? header.offsetHeight + 12 : 76;
}
function scrollToId(targetId) {
  const target = document.getElementById(targetId);
  if (!target) return;
  const top = target.getBoundingClientRect().top + window.scrollY - getHeaderHeight();
  window.scrollTo(0, Math.max(0, top));
}

// ===== ACTIVE NAV HIGHLIGHTING =====
function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - getHeaderHeight() - 20;
    if (window.scrollY >= sectionTop) current = section.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) link.classList.add('active');
  });
}

window.addEventListener('scroll', updateActiveNav);

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  // Treaty tables and country list
  const row = cells => '<tr>' + cells.map(c => '<td>' + c + '</td>').join('') + '</tr>';
  document.getElementById('code16Rows').innerHTML = Object.entries(treatyData.code16).map(([c, v]) => row([c, ...v])).join('');
  document.getElementById('code20Rows').innerHTML = Object.entries(treatyData.code20).map(([c, v]) => row([c, ...v])).join('');
  const names = [...new Set([...Object.keys(treatyData.code16), ...Object.keys(treatyData.code20), 'Canada', 'India', 'Russia'])].sort();
  document.getElementById('treatyCountry').innerHTML += names.map(n => '<option value="' + n + '">' + n + '</option>').join('') + '<option value="OTHER">My country is not listed</option>';
  document.getElementById('yearsInUS').addEventListener('change', updateResidencyHints);

  // Keyboard access for the expanding sections
  document.querySelectorAll('.accordion-header').forEach(h => {
    h.setAttribute('role', 'button');
    h.setAttribute('tabindex', '0');
    h.setAttribute('aria-expanded', 'false');
    h.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleAccordion(h); }
    });
  });

  restoreChecklist();
  updateChecklist();
  setupTabs();
  updateActiveNav();

  // Handle direct URL hash on page load (e.g., opening file://...#fica)
  if (window.location.hash) {
    const targetId = window.location.hash.slice(1);
    const jump = () => scrollToId(targetId);
    setTimeout(jump, 100);
    window.addEventListener('load', jump);
  }
});

// ===== FICA EXEMPTION CHECKER =====
document.getElementById('ficaVisa').addEventListener('change', function() {
  const visa = this.value;
  const yearsGroup = document.getElementById('ficaYearsGroup');
  const workGroup = document.getElementById('ficaWorkGroup');
  const result = document.getElementById('ficaResult');
  result.style.display = 'none';
  if (visa === 'f1' || visa === 'j1_student' || visa === 'j1_scholar' || visa === 'm1') {
    yearsGroup.style.display = 'block';
    workGroup.style.display = 'block';
  } else {
    yearsGroup.style.display = 'none';
    workGroup.style.display = 'none';
  }
});

function checkFICAExemption() {
  const visa = document.getElementById('ficaVisa').value;
  const years = document.getElementById('ficaYears').value;
  const work = document.getElementById('ficaWork').value;
  const resultDiv = document.getElementById('ficaResult');
  const resultContent = document.getElementById('ficaResultContent');

  const ask = text => {
    resultContent.innerHTML = '<p>' + text + '</p>';
    resultDiv.style.display = 'block';
  };

  if (!visa) return ask('Answer question 1 first.');

  let html = '';

  if (visa === 'f2_j2') {
    html = `<div style="color:#b3172f;font-size:15px;font-weight:700;margin-bottom:8px;">Not Exempt from FICA</div>
    <p style="font-size:15px;">F-2, J-2, and M-2 dependent visa holders are <strong>not exempt</strong> from FICA taxes. Social Security and Medicare taxes apply to your wages.</p>`;
  } else if (visa === 'h1b' || visa === 'other') {
    html = `<div style="color:#b3172f;font-size:15px;font-weight:700;margin-bottom:8px;">Not Exempt from FICA</div>
    <p style="font-size:15px;">H-1B, H-4, L-1, O-1, and other work visa holders are <strong>not exempt</strong> from FICA taxes. Social Security and Medicare taxes apply to your wages. However, check if your country has a <strong>Totalization Agreement</strong> with the U.S. that may affect your liability.</p>`;
  } else if (visa === 'j1_scholar') {
    if (!years) return ask('Answer question 2. Any part of a calendar year counts as a full year.');
    if (years === '1' || years === '2') {
      html = `<div style="color:#14603f;font-size:15px;font-weight:700;margin-bottom:8px;">Likely Exempt from FICA</div>
      <p style="font-size:15px;">J-1 Research Scholars and Professors are generally exempt from FICA for the first <strong>2 calendar years</strong> in the U.S. You are in year ${years}, so you should be exempt.</p>
      <p style="font-size:15px;margin-top:8px;"><strong>Action:</strong> Provide your employer with a copy of your DS-2019 and visa to confirm your exempt status.</p>`;
    } else {
      html = `<div style="color:#6b4e00;font-size:15px;font-weight:700;margin-bottom:8px;">May No Longer Be Exempt</div>
      <p style="font-size:15px;">J-1 Research Scholars and Professors are exempt for the first 2 calendar years. You have been in the U.S. for ${years === '6plus' ? '6+' : years} years. You may have become a resident alien under the Substantial Presence Test, making FICA applicable.</p>
      <p style="font-size:15px;margin-top:8px;"><strong>Action:</strong> Use the Residency Test Tool (Section 2) to determine your current tax residency status. Consult a tax professional if needed.</p>`;
    }
  } else if (visa === 'f1' || visa === 'j1_student' || visa === 'm1') {
    if (!years) return ask('Answer question 2. Any part of a calendar year counts as a full year.');
    if (!work) return ask('Answer question 3.');

    const visaLabel = visa === 'f1' ? 'F-1' : visa === 'j1_student' ? 'J-1' : 'M-1';
    const yearNum = years === '6plus' ? 6 : parseInt(years);

    if (yearNum >= 6) {
      html = `<div style="color:#6b4e00;font-size:15px;font-weight:700;margin-bottom:8px;">Likely No Longer Exempt</div>
      <p style="font-size:15px;">You are in calendar year 6 or later on an ${visaLabel} visa. You have likely become a <strong>resident alien</strong> for tax purposes under the Substantial Presence Test, which means FICA taxes now apply to your wages.</p>
      <p style="font-size:15px;margin-top:8px;"><strong>Exception:</strong> If you are enrolled at least half-time and employed by your school, you may still qualify for the <strong>student FICA exemption</strong> under IRC §3121(b)(10).</p>`;
    } else if (work === 'unauthorized') {
      html = `<div style="color:#b3172f;font-size:15px;font-weight:700;margin-bottom:8px;">Not Exempt from FICA</div>
      <p style="font-size:15px;">The FICA exemption only applies to employment <strong>authorized by USCIS</strong> and consistent with the purpose of your visa. Unauthorized employment is not exempt from FICA (or income tax).</p>`;
    } else {
      const workLabel = work === 'oncampus' ? 'on-campus employment' : work === 'cpt' ? 'CPT off-campus employment' : 'OPT off-campus employment';
      html = `<div style="color:#14603f;font-size:15px;font-weight:700;margin-bottom:8px;">Likely exempt from FICA</div>
      <p style="font-size:15px;">Based on your answers, you likely qualify for the FICA exemption:</p>
      <ul style="font-size:15px;padding-left:18px;margin-top:8px;line-height:2;">
        <li>Visa: <strong>${visaLabel}</strong> </li>
        <li>Years in U.S.: <strong>${years === '6plus' ? '6+' : years} year(s)</strong> — nonresident alien status </li>
        <li>Employment: <strong>${workLabel}</strong> — USCIS-authorized </li>
      </ul>
      <p style="font-size:15px;margin-top:10px;"><strong>Action:</strong> If your employer is withholding FICA taxes, provide them with a copy of your visa, I-20/DS-2019, and a written statement citing IRC §3121(b)(19). If they will not refund the tax, see the Form 843 steps below.</p>`;
    }
  }

  resultContent.innerHTML = html;
  resultDiv.style.display = 'block';
}

/* ===== SIDEBAR TOGGLE ===== */
function toggleSidebar() {
  const sidebar = document.getElementById('mainSidebar');
  const revealBtn = document.getElementById('sidebarRevealBtn');
  if (!sidebar) return;
  const isCollapsed = sidebar.classList.toggle('collapsed');
  if (revealBtn) revealBtn.classList.toggle('visible', isCollapsed);
  try { localStorage.setItem('sidebarCollapsed', isCollapsed ? '1' : '0'); } catch (e) { /* storage blocked */ }
}

// Restore sidebar state on load
(function() {
  document.addEventListener('DOMContentLoaded', function() {
    const sidebar = document.getElementById('mainSidebar');
    const revealBtn = document.getElementById('sidebarRevealBtn');
    let saved = null;
    try { saved = localStorage.getItem('sidebarCollapsed'); } catch (e) { /* storage blocked */ }
    if (sidebar && saved === '1') {
      sidebar.classList.add('collapsed');
      if (revealBtn) revealBtn.classList.add('visible');
    }
  });
})();
