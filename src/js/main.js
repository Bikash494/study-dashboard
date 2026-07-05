/**
 * Main application entry point
 */
import '../css/variables.css';
import '../css/base.css';
import '../css/layout.css';
import '../css/components.css';

import { PHASES, ROADMAP, PATTERNS, SALARY } from './roadmap.js';
import * as state from './state.js';
import { $, $$, el, escapeHtml, showToast, formatMinutes, highlightJava } from './utils.js';

// ═══════════════════════════════════════════
// Header
// ═══════════════════════════════════════════
function renderHeader() {
  const h = $('#header');
  const completed = state.getCompletedCount();
  const total = ROADMAP.length;
  const problems = state.getCompletedProblems(ROADMAP);
  const streak = state.getStreak();

  h.innerHTML = `
    <div class="header-inner">
      <div class="header-left">
        <h1>80-Day Interview Prep Dashboard</h1>
        <div class="subtitle">Target: 30 LPA · Java + Spring Boot + DevOps + K8s · 4 hrs/day</div>
      </div>
      <div class="header-stats">
        <div class="stat-pill">
          <div class="stat-icon">📅</div>
          <div><div class="stat-val">${completed}</div><div class="stat-lbl">Days / ${total}</div></div>
        </div>
        <div class="stat-pill">
          <div class="stat-icon">💻</div>
          <div><div class="stat-val">${problems}</div><div class="stat-lbl">Problems</div></div>
        </div>
        <div class="stat-pill">
          <div class="stat-icon">🔥</div>
          <div><div class="stat-val">${streak}</div><div class="stat-lbl">Streak</div></div>
        </div>
        <div class="stat-pill">
          <div class="stat-icon">📊</div>
          <div><div class="stat-val">${Math.round(completed / total * 100)}%</div><div class="stat-lbl">Progress</div></div>
        </div>
      </div>
    </div>`;
}

// ═══════════════════════════════════════════
// Tabs
// ═══════════════════════════════════════════
const TABS = [
  { id: 'roadmap',   icon: '📅', label: 'Roadmap' },
  { id: 'progress',  icon: '📊', label: 'Progress' },
  { id: 'patterns',  icon: '🧩', label: 'Patterns' },
  { id: 'salary',    icon: '💰', label: '30 LPA' },
  { id: 'interview', icon: '🎤', label: 'Interview Q&A' },
];

let activeTab = 'roadmap';

function renderTabs() {
  const nav = $('#tabs');
  nav.innerHTML = TABS.map(t => `
    <div class="tab ${t.id === activeTab ? 'active' : ''}" data-tab="${t.id}">
      <span class="tab-icon">${t.icon}</span>${t.label}
      ${t.id === 'roadmap' ? `<span class="tab-count">${state.getCompletedCount()}/${ROADMAP.length}</span>` : ''}
    </div>
  `).join('');

  $$('.tab', nav).forEach(tab => {
    tab.addEventListener('click', () => {
      activeTab = tab.dataset.tab;
      renderTabs();
      renderSections();
    });
  });
}

function renderSections() {
  $$('.section').forEach(s => s.classList.remove('active'));
  const section = $(`#section-${activeTab}`);
  if (section) section.classList.add('active');

  if (activeTab === 'progress') renderProgress();
  if (activeTab === 'roadmap') renderRoadmap();
}

// ═══════════════════════════════════════════
// Roadmap Tab
// ═══════════════════════════════════════════
let filters = { phase: 'all', week: 'all', search: '' };

function renderRoadmapTab() {
  const main = $('#main');
  const section = el('div', { className: 'section active', id: 'section-roadmap' });

  // Phase overview cards
  const phaseGrid = el('div', { className: 'card-grid' });
  for (const p of PHASES) {
    const daysInRange = ROADMAP.filter(d => d.day >= p.days[0] && d.day <= p.days[1]);
    const done = daysInRange.filter(d => state.isDayCompleted(d.day)).length;
    const pct = Math.round((done / daysInRange.length) * 100);

    phaseGrid.appendChild(el('div', { className: 'phase-card', style: `border-left-color:${p.color}` },
      el('h3', {}, `${p.icon} ${p.name}`),
      el('div', { className: 'phase-meta' }, `Day ${p.days[0]}-${p.days[1]} · ${daysInRange.length} days · ${done} done (${pct}%)`),
      el('p', {}, p.goal),
      el('div', { className: 'progress-bar', style: 'margin-top:10px' },
        el('div', { className: 'progress-fill', style: `width:${pct}%;background:${p.color}` })
      ),
      el('div', { className: 'info-box why', style: 'margin-top:12px' }, p.why),
    ));
  }
  section.appendChild(el('div', { className: 'card' },
    el('div', { className: 'card-title' }, '🗺️ Roadmap Overview'),
    phaseGrid,
  ));

  // Filter bar
  const filterBar = el('div', { className: 'filter-bar' });
  const phaseSelect = el('select', { id: 'filter-phase' },
    el('option', { value: 'all' }, 'All Phases'),
    ...PHASES.map(p => el('option', { value: p.id }, p.name))
  );
  const weekSelect = el('select', { id: 'filter-week' },
    el('option', { value: 'all' }, 'All Weeks'),
    ...[...new Set(ROADMAP.map(d => d.week))].sort((a, b) => a - b).map(w => el('option', { value: w }, `Week ${w}`))
  );
  const searchInput = el('input', { type: 'text', id: 'filter-search', placeholder: '🔍 Search topics, problems...' });
  const expandBtn = el('button', { className: 'btn btn-ghost btn-sm', onClick: () => { state.expandAll(ROADMAP.map(d => d.day)); renderDayList(); } }, 'Expand All');
  const collapseBtn = el('button', { className: 'btn btn-ghost btn-sm', onClick: () => { state.collapseAll(); renderDayList(); } }, 'Collapse All');

  phaseSelect.addEventListener('change', () => { filters.phase = phaseSelect.value; renderDayList(); });
  weekSelect.addEventListener('change', () => { filters.week = weekSelect.value; renderDayList(); });
  searchInput.addEventListener('input', () => { filters.search = searchInput.value; renderDayList(); });

  filterBar.append(phaseSelect, weekSelect, searchInput, expandBtn, collapseBtn);
  section.appendChild(filterBar);

  // Day list container
  section.appendChild(el('div', { id: 'day-list' }));
  main.appendChild(section);
  renderDayList();
}

function renderDayList() {
  const container = $('#day-list');
  if (!container) return;
  container.innerHTML = '';

  let days = [...ROADMAP];
  if (filters.phase !== 'all') days = days.filter(d => d.phase === filters.phase);
  if (filters.week !== 'all') days = days.filter(d => d.week === parseInt(filters.week));
  if (filters.search) {
    const q = filters.search.toLowerCase();
    days = days.filter(d =>
      d.topic.toLowerCase().includes(q) ||
      d.subtopic.toLowerCase().includes(q) ||
      d.problems.some(p => p.toLowerCase().includes(q))
    );
  }

  for (const day of days) {
    container.appendChild(createDayCard(day));
  }
}

function createDayCard(day) {
  const done = state.isDayCompleted(day.day);
  const expanded = state.isDayExpanded(day.day);
  const card = el('div', { className: `day-card ${done ? 'completed' : ''} ${expanded ? 'expanded' : ''}`, dataset: { day: day.day } });

  // Head
  const head = el('div', { className: 'day-head', onClick: () => {
    state.toggleDayExpanded(day.day);
    card.classList.toggle('expanded');
  }});

  const headLeft = el('div', { className: 'day-head-left' },
    el('div', { className: 'day-num' }, `Day ${day.day} · Week ${day.week} · ${PHASES.find(p => p.id === day.phase)?.icon || ''}`),
    el('div', { className: 'day-topic' }, day.topic),
    el('div', { className: 'day-subtopic' }, day.subtopic),
  );

  const metaRow = el('div', { className: 'day-meta-row' },
    el('span', {}, `⏱️ ${formatMinutes(day.totalMinutes)}`),
    el('span', {}, `📝 ${day.problems.length}`),
    ...day.study.filter(s => s.difficulty).map(s => el('span', { className: `tag tag-${s.difficulty.toLowerCase()}` }, s.difficulty)),
  );

  const headRight = el('div', { className: 'day-head-right' },
    metaRow,
    el('span', { className: `tag ${done ? 'tag-done' : 'tag-pending'}` }, done ? '✅ Done' : 'Pending'),
    el('span', { className: 'day-chevron' }, '▼'),
  );

  head.append(headLeft, headRight);
  card.appendChild(head);

  // Body
  const body = el('div', { className: 'day-body' });
  const bodyInner = el('div', { className: 'day-body-inner' });

  for (const item of day.study) {
    bodyInner.appendChild(createStudyItem(item));
  }

  // Checkbox
  const checkRow = el('div', { className: 'check-row' });
  const checkbox = el('input', { type: 'checkbox', id: `check-${day.day}` });
  checkbox.checked = done;
  checkbox.addEventListener('click', (e) => {
    e.stopPropagation();
    const nowDone = state.toggleDayCompleted(day.day);
    card.classList.toggle('completed', nowDone);
    checkbox.checked = nowDone;
    label.textContent = nowDone ? 'Completed! 🎉' : 'Mark as completed';
    renderHeader();
    renderTabs();
    if (nowDone) showToast(`Day ${day.day} completed! 🎉`);
  });
  const label = el('label', { for: `check-${day.day}` }, done ? 'Completed! 🎉' : 'Mark as completed');
  checkRow.append(checkbox, label);
  bodyInner.appendChild(checkRow);

  body.appendChild(bodyInner);
  card.appendChild(body);
  return card;
}

function createStudyItem(item) {
  const div = el('div', { className: `study-item ${item.type}` });

  const head = el('div', { className: 'study-item-head' },
    el('div', { className: 'study-item-title' },
      el('span', { className: `tag tag-${item.type}` }, item.type.toUpperCase()),
      ` ${item.title}`,
      item.difficulty ? ` ` : '',
      item.difficulty ? el('span', { className: `tag tag-${item.difficulty.toLowerCase()}` }, item.difficulty) : '',
    ),
    el('div', { className: 'study-item-dur' }, `${item.duration} min`),
  );
  div.appendChild(head);

  if (item.why) {
    div.appendChild(el('div', { className: 'info-box why' },
      el('span', { className: 'info-box-label' }, '💡 Why this matters: '), item.why
    ));
  }
  if (item.pattern) {
    div.appendChild(el('div', { className: 'info-box pattern' },
      el('span', { className: 'info-box-label' }, '🔑 Pattern: '), item.pattern
    ));
  }
  if (item.approach) {
    div.appendChild(el('div', { className: 'info-box approach' },
      el('span', { className: 'info-box-label' }, '🧠 Approach: '), item.approach
    ));
  }
  if (item.code) {
    div.appendChild(el('div', { className: 'code-block', html: highlightJava(item.code) }));
  }
  if (item.answer) {
    div.appendChild(el('div', { className: 'info-box answer' },
      el('span', { className: 'info-box-label' }, '✅ Answer: '), item.answer
    ));
  }
  return div;
}

// ═══════════════════════════════════════════
// Progress Tab
// ═══════════════════════════════════════════
let charts = {};

function renderProgressTab() {
  const main = $('#main');
  const section = el('div', { className: 'section', id: 'section-progress' });
  section.innerHTML = `
    <div class="chart-row">
      <div class="card"><div class="card-title">📈 Weekly Progress</div><div class="chart-box"><canvas id="chart-weekly"></canvas></div></div>
      <div class="card"><div class="card-title">🎯 Phase Completion</div><div class="chart-box"><canvas id="chart-phase"></canvas></div></div>
    </div>
    <div class="chart-row">
      <div class="card"><div class="card-title">📊 Study Type Distribution</div><div class="chart-box"><canvas id="chart-type"></canvas></div></div>
      <div class="card"><div class="card-title">🔥 Daily Study Time</div><div class="chart-box"><canvas id="chart-time"></canvas></div></div>
    </div>
    <div class="card"><div class="card-title">🏆 Problems by Difficulty</div><div class="chart-box" style="height:180px"><canvas id="chart-diff"></canvas></div></div>
    <div class="card"><div class="card-title">📋 Overall Progress</div><div id="overall-stats"></div></div>
  `;
  main.appendChild(section);
}

async function renderProgress() {
  // Load Chart.js dynamically
  if (!window.Chart) {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js';
    document.head.appendChild(script);
    await new Promise(r => script.onload = r);
  }

  Object.values(charts).forEach(c => c.destroy());
  charts = {};

  const weeks = [...new Set(ROADMAP.map(d => d.week))].sort((a, b) => a - b);
  const chartOpts = {
    responsive: true, maintainAspectRatio: false,
    plugins: { legend: { labels: { color: '#94a3b8', font: { size: 11 } } } },
    scales: {
      x: { ticks: { color: '#64748b', font: { size: 10 } }, grid: { color: '#1e293b' } },
      y: { ticks: { color: '#64748b', font: { size: 10 } }, grid: { color: '#1e293b' } },
    },
  };

  // Weekly progress
  const weeklyDone = weeks.map(w => ROADMAP.filter(d => d.week === w && state.isDayCompleted(d.day)).length);
  const weeklyTotal = weeks.map(w => ROADMAP.filter(d => d.week === w).length);
  charts.weekly = new Chart($('#chart-weekly'), {
    type: 'bar',
    data: {
      labels: weeks.map(w => `W${w}`),
      datasets: [
        { label: 'Done', data: weeklyDone, backgroundColor: 'rgba(34,197,94,0.7)', borderRadius: 4 },
        { label: 'Total', data: weeklyTotal, backgroundColor: 'rgba(100,116,139,0.2)', borderRadius: 4 },
      ],
    },
    options: chartOpts,
  });

  // Phase doughnut
  const phaseDone = PHASES.map(p => ROADMAP.filter(d => d.day >= p.days[0] && d.day <= p.days[1] && state.isDayCompleted(d.day)).length);
  charts.phase = new Chart($('#chart-phase'), {
    type: 'doughnut',
    data: {
      labels: PHASES.map(p => p.name.split(':')[0]),
      datasets: [{ data: phaseDone, backgroundColor: PHASES.map(p => p.color), borderWidth: 0 }],
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: '#94a3b8' } } } },
  });

  // Study type
  const completedDays = ROADMAP.filter(d => state.isDayCompleted(d.day));
  const typeCount = {};
  completedDays.forEach(d => d.study.forEach(s => { typeCount[s.type] = (typeCount[s.type] || 0) + 1; }));
  const typeColors = { concept: '#8b5cf6', code: '#3b82f6', interview: '#ec4899', review: '#eab308', rest: '#06b6d4', planning: '#f97316' };
  charts.type = new Chart($('#chart-type'), {
    type: 'polarArea',
    data: {
      labels: Object.keys(typeCount).map(k => k[0].toUpperCase() + k.slice(1)),
      datasets: [{ data: Object.values(typeCount), backgroundColor: Object.keys(typeCount).map(k => (typeColors[k] || '#64748b') + '80') }],
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: '#94a3b8' } } } },
  });

  // Study time
  charts.time = new Chart($('#chart-time'), {
    type: 'line',
    data: {
      labels: ROADMAP.map(d => `D${d.day}`),
      datasets: [{
        label: 'Minutes',
        data: ROADMAP.map(d => d.totalMinutes),
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59,130,246,0.08)',
        fill: true, tension: 0.4, pointRadius: 2,
      }],
    },
    options: chartOpts,
  });

  // Difficulty
  const diff = { Easy: 0, Medium: 0, Hard: 0 };
  ROADMAP.forEach(d => d.study.forEach(s => { if (s.difficulty) diff[s.difficulty]++; }));
  charts.diff = new Chart($('#chart-diff'), {
    type: 'bar',
    data: {
      labels: ['Easy', 'Medium', 'Hard'],
      datasets: [{ data: Object.values(diff), backgroundColor: ['rgba(34,197,94,0.6)', 'rgba(234,179,8,0.6)', 'rgba(239,68,68,0.6)'], borderRadius: 4 }],
    },
    options: { ...chartOpts, indexAxis: 'y', plugins: { legend: { display: false } } },
  });

  // Overall stats
  const total = ROADMAP.length;
  const done = state.getCompletedCount();
  const pct = Math.round((done / total) * 100);
  const totalP = state.getTotalProblems(ROADMAP);
  const doneP = state.getCompletedProblems(ROADMAP);
  const totalMins = ROADMAP.reduce((s, d) => s + d.totalMinutes, 0);
  const doneMins = ROADMAP.filter(d => state.isDayCompleted(d.day)).reduce((s, d) => s + d.totalMinutes, 0);

  $('#overall-stats').innerHTML = `
    <div class="stat-grid">
      <div class="stat-card"><div class="val" style="color:var(--blue)">${pct}%</div><div class="lbl">Overall</div></div>
      <div class="stat-card"><div class="val" style="color:var(--green)">${done}/${total}</div><div class="lbl">Days</div></div>
      <div class="stat-card"><div class="val" style="color:var(--purple)">${doneP}/${totalP}</div><div class="lbl">Problems</div></div>
      <div class="stat-card"><div class="val" style="color:var(--orange)">${Math.round(doneMins/60)}h/${Math.round(totalMins/60)}h</div><div class="lbl">Study Time</div></div>
      <div class="stat-card"><div class="val" style="color:var(--cyan)">${state.getStreak()}</div><div class="lbl">Streak</div></div>
    </div>`;
}

// ═══════════════════════════════════════════
// Patterns Tab
// ═══════════════════════════════════════════
function renderPatternsTab() {
  const main = $('#main');
  const section = el('div', { className: 'section', id: 'section-patterns' });
  section.innerHTML = `
    <div class="card">
      <div class="card-title">🧩 Coding Patterns Cheat Sheet</div>
      <p style="font-size:13px;color:var(--text-2);margin-bottom:16px;">These patterns cover 90%+ of interview coding problems. Learn to RECOGNIZE which pattern to apply.</p>
      <div class="card-grid" id="coding-patterns"></div>
    </div>
    <div class="card">
      <div class="card-title">🏛️ System Design Patterns</div>
      <div class="card-grid" id="design-patterns"></div>
    </div>
  `;
  main.appendChild(section);

  // Coding patterns
  const freqColors = { 'Very High': 'var(--red)', 'High': 'var(--orange)', 'Medium': 'var(--yellow)', 'Low-Med': 'var(--green)' };
  $('#coding-patterns').innerHTML = PATTERNS.coding.map(p => `
    <div class="pattern-card">
      <h4>${p.name}</h4>
      <div class="freq" style="color:${freqColors[p.freq] || 'var(--text-3)'}">Frequency: ${p.freq}</div>
      <p>${p.desc}</p>
      <div class="problems">Examples: ${p.problems.join(', ')}</div>
    </div>
  `).join('');

  // Design patterns
  $('#design-patterns').innerHTML = PATTERNS.systemDesign.map(p => `
    <div class="pattern-card">
      <h4>${p.name}</h4>
      <p>${p.desc}</p>
    </div>
  `).join('');
}

// ═══════════════════════════════════════════
// Salary Tab
// ═══════════════════════════════════════════
function renderSalaryTab() {
  const main = $('#main');
  const section = el('div', { className: 'section', id: 'section-salary' });
  section.innerHTML = `
    <div class="card">
      <div class="card-title">💰 30 LPA Salary Breakdown</div>
      <div class="salary-grid">
        ${SALARY.components.map(c => `
          <div class="salary-item">
            <div class="amount" style="color:${c.color}">${c.range}</div>
            <div class="label">${c.name}</div>
            <div class="pct">${c.pct}</div>
            <div class="desc">${c.desc}</div>
          </div>
        `).join('')}
      </div>
      <div class="card-title" style="font-size:15px">📝 Negotiation Tips</div>
      <ul style="list-style:none;padding:0">
        ${SALARY.tips.map(t => `<li style="padding:6px 0;font-size:13px;color:var(--text-2);border-bottom:1px solid var(--bg-3)">💡 ${t}</li>`).join('')}
      </ul>
    </div>
    <div class="card">
      <div class="card-title">🏢 Target Companies</div>
      <div class="card-grid">
        <div class="phase-card" style="border-left-color:var(--red)">
          <h3>🎯 Dream (FAANG+)</h3>
          <p>Google, Amazon, Microsoft, Meta, Apple</p>
          <div class="info-box why">TC: 35-60+ LPA · Process: 4-6 weeks · Difficulty: High</div>
        </div>
        <div class="phase-card" style="border-left-color:var(--blue)">
          <h3>🎯 Target</h3>
          <p>Flipkart, Myntra, Nike, Jio Hotstar, SolarWinds</p>
          <div class="info-box why">TC: 25-40 LPA · Process: 2-4 weeks · Difficulty: Medium-High</div>
        </div>
        <div class="phase-card" style="border-left-color:var(--green)">
          <h3>🛡️ Safety</h3>
          <p>Razorpay, CRED, PhonePe, Swiggy, Zomato</p>
          <div class="info-box why">TC: 22-35 LPA · Process: 1-3 weeks · Difficulty: Medium</div>
        </div>
      </div>
    </div>
  `;
  main.appendChild(section);
}

// ═══════════════════════════════════════════
// Interview Q&A Tab
// ═══════════════════════════════════════════
function renderInterviewTab() {
  const main = $('#main');
  const section = el('div', { className: 'section', id: 'section-interview' });

  const questions = [];
  ROADMAP.forEach(d => {
    d.study.forEach(s => {
      if (s.type === 'interview') {
        questions.push({ day: d.day, topic: d.topic, ...s });
      }
    });
  });

  section.innerHTML = `
    <div class="card">
      <div class="card-title">🎤 Interview Questions (${questions.length})</div>
      <p style="font-size:13px;color:var(--text-2);margin-bottom:16px;">Click any question to reveal the answer. These are the most commonly asked questions across all phases.</p>
      <div id="qa-list">
        ${questions.map(q => `
          <div class="qa-item" onclick="this.classList.toggle('open')">
            <div class="qa-head">
              <div class="qa-q">${q.title}</div>
              <div class="qa-day">Day ${q.day}</div>
              <div class="qa-chevron">▼</div>
            </div>
            <div class="qa-body">
              <div class="qa-body-inner">
                <div class="info-box answer"><span class="info-box-label">✅ Answer: </span>${q.answer}</div>
                ${q.why ? `<div class="info-box why" style="margin-top:8px"><span class="info-box-label">💡 Why: </span>${q.why}</div>` : ''}
                <div style="margin-top:8px;font-size:11px;color:var(--text-3)">Topic: ${q.topic}</div>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
  main.appendChild(section);
}

// ═══════════════════════════════════════════
// Initialize
// ═══════════════════════════════════════════
function init() {
  renderHeader();
  renderTabs();
  renderRoadmapTab();
  renderProgressTab();
  renderPatternsTab();
  renderSalaryTab();
  renderInterviewTab();
  renderSections();
}

document.addEventListener('DOMContentLoaded', init);
