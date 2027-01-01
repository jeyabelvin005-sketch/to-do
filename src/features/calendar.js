import { db, auth } from '../lib/firebase.js';
import { formatDate, getToday } from '../lib/date.js';
import { escapeHtml } from '../lib/escape.js';
import { toast, confirmToast } from '../lib/toast.js';

let currentYear = new Date().getFullYear();
let currentMonth = new Date().getMonth();
let selectedDate = getToday();
let view = 'calendar';

const tasksCol = () => db.collection('users').doc(auth.currentUser.uid).collection('tasks');
const monthNames = ['JANUARY','FEBRUARY','MARCH','APRIL','MAY','JUNE','JULY','AUGUST','SEPTEMBER','OCTOBER','NOVEMBER','DECEMBER'];
const monthTamil = ['ஜனவரி','பிப்ரவரி','மார்ச்','ஏப்ரல்','மே','ஜூன்','ஜூலை','ஆகஸ்ட்','செப்டம்பர்','அக்டோபர்','நவம்பர்','டிசம்பர்'];
const tamilDays = ['திங்கள்','செவ்வாய்','புதன்','வியாழன்','வெள்ளி','சனி','ஞாயிறு'];
const shortDays = ['MON','TUE','WED','THU','FRI','SAT','SUN'];

const css = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Inter:wght@300;400;500;600&display=swap');

.calendar-page {
  --ink: #010001;
  --panel: #133336;
  --panel-2: #184147;
  --line: #285F6B;
  --accent: #367D8A;
  --white: #FFFFFF;
  --muted: rgba(255, 255, 255, 0.68);
  --dim: rgba(255, 255, 255, 0.42);

  background: var(--ink);
  color: var(--white);
  min-height: 100vh;
  font-family: 'Inter', -apple-system, sans-serif;
  background-image: radial-gradient(ellipse at 50% 0%, rgba(54,125,138,0.28) 0%, rgba(1,0,1,0) 60%);
  padding-bottom: 48px;
}
.calendar-page * { box-sizing: border-box; }

.cal-top {
  border-bottom: 1px solid var(--line);
  padding: 18px 28px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  background: rgba(1,0,1,0.85);
  backdrop-filter: blur(8px);
}
.cal-brand { font-family: 'Cormorant Garamond', serif; font-size: 26px; font-weight: 600; letter-spacing: 4px; line-height: 1; }
.cal-brand small { display: block; font-family: 'Inter', sans-serif; font-size: 9px; letter-spacing: 3px; color: var(--accent); margin-top: 4px; font-weight: 500; }
.cal-btn { background: transparent; color: var(--white); border: 1px solid var(--accent); padding: 8px 18px; font-size: 10px; font-weight: 500; letter-spacing: 2px; text-transform: uppercase; cursor: pointer; transition: 0.2s; border-radius: 2px; }
.cal-btn:hover { background: var(--accent); color: var(--ink); }
.cal-btn-solid { background: var(--accent); color: var(--white); border-color: var(--accent); }
.cal-btn-solid:hover { background: var(--white); color: var(--ink); border-color: var(--white); }

.cal-wrap { max-width: 1120px; margin: 0 auto; padding: 28px 20px 0; }

.cal-month { display: flex; justify-content: space-between; align-items: flex-end; padding: 0 4px 18px; border-bottom: 1px solid var(--line); flex-wrap: wrap; gap: 16px; }
.cal-month-title { display: flex; align-items: baseline; gap: 14px; flex-wrap: wrap; }
.cal-month-title .en { font-family: 'Cormorant Garamond', serif; font-size: 38px; font-weight: 600; letter-spacing: 5px; line-height: 1; }
.cal-month-title .ta { font-family: 'Cormorant Garamond', serif; font-size: 22px; font-style: italic; color: var(--accent); line-height: 1; }
.cal-month-title .yr { font-size: 12px; letter-spacing: 3px; color: var(--dim); margin-left: 4px; }
.cal-nav { display: flex; gap: 8px; }

.cal-weekdays { display: grid; grid-template-columns: repeat(7, 1fr); border-bottom: 1px solid var(--line); background: var(--panel); margin-top: 2px; }
.cal-weekday { text-align: center; padding: 11px 4px; line-height: 1.25; border-right: 1px solid rgba(40,95,107,0.45); }
.cal-weekday:last-child { border-right: none; }
.cal-weekday .ta { display: block; font-size: 11px; font-weight: 500; color: var(--white); white-space: nowrap; }
.cal-weekday .en { display: block; font-size: 8px; letter-spacing: 2px; color: var(--accent); margin-top: 3px; font-weight: 600; }

.cal-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 8px; padding: 14px 0 0; }
.cal-cell {
  background: var(--panel);
  border: 1px solid rgba(40,95,107,0.7);
  border-radius: 5px;
  min-height: 108px;
  padding: 10px 10px 9px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
  cursor: pointer;
  transition: 0.25s ease;
  user-select: none;
  overflow: hidden;
}
.cal-cell:hover {
  background: var(--panel-2);
  border-color: var(--accent);
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0,0,0,0.45);
}
.cal-cell.empty { background: transparent; border: 1px dashed rgba(40,95,107,0.28); cursor: default; pointer-events: none; }

/* LEVEL 2: Full day complete — strong teal/gold glow + sparkles */
.cal-cell.all-done {
  background: linear-gradient(145deg, #133336, #1f5c66);
  border-color: #56d6e6;
  box-shadow: 0 0 18px rgba(54, 216, 230, 0.55), inset 0 0 14px rgba(86, 214, 230, 0.3);
  animation: fullGlow 2.6s ease-in-out infinite;
}
.cal-cell.all-done .cal-cell-num {
  color: #ffffff;
  text-shadow: 0 0 12px rgba(255, 255, 255, 0.85);
}
.cal-cell.all-done .cal-cell-count {
  background: #ffffff;
  color: #010001;
  border-color: #ffffff;
  box-shadow: 0 0 10px rgba(255,255,255,0.6);
}
.cal-sparkle {
  position: absolute;
  pointer-events: none;
  font-size: 12px;
  color: #ffffff;
  text-shadow: 0 0 8px #7ceeff, 0 0 14px #ffd700;
  animation: twinkle 2.4s ease-in-out infinite;
  opacity: 0.9;
}
.cal-sparkle.s1 { top: 6px; right: 28px; animation-delay: 0s; }
.cal-sparkle.s2 { bottom: 14px; right: 10px; animation-delay: 0.8s; font-size: 10px; }
.cal-sparkle.s3 { top: 42%; left: 8px; animation-delay: 1.5s; font-size: 9px; }

@keyframes fullGlow {
  0%, 100% {
    box-shadow: 0 0 14px rgba(54, 216, 230, 0.45), inset 0 0 12px rgba(86, 214, 230, 0.25);
    border-color: #56d6e6;
  }
  50% {
    box-shadow: 0 0 26px rgba(120, 240, 255, 0.85), 0 0 40px rgba(255, 215, 0, 0.28), inset 0 0 18px rgba(120, 240, 255, 0.45);
    border-color: #aef7ff;
  }
}
@keyframes twinkle {
  0%, 100% { transform: scale(0.75) rotate(0deg); opacity: 0.35; }
  50% { transform: scale(1.25) rotate(20deg); opacity: 1; }
}

/* LEVEL 1: Partial day — small glow + tiny pulse */
.cal-cell.partial-done {
  border-color: #3e9aa8;
  box-shadow: 0 0 10px rgba(54, 125, 138, 0.45), inset 0 0 8px rgba(54, 125, 138, 0.18);
  animation: softPulse 3s ease-in-out infinite;
}
.cal-cell.partial-done .cal-cell-count {
  background: rgba(54, 125, 138, 0.55);
  border-color: #56d6e6;
  color: #ffffff;
}
@keyframes softPulse {
  0%, 100% { box-shadow: 0 0 8px rgba(54, 125, 138, 0.35); }
  50% { box-shadow: 0 0 15px rgba(86, 214, 230, 0.65); }
}

/* Missed tasks on a past date — subtle warning ring */
.cal-cell.has-missed {
  border-color: rgba(255, 110, 110, 0.65);
}
.cal-cell.has-missed .cal-cell-count {
  border-color: rgba(255, 110, 110, 0.8);
  color: #ffd5d5;
}

.cal-cell.today { border-color: var(--white); box-shadow: inset 0 0 0 1px var(--white); }
.cal-cell.selected { background: var(--panel-2); border-color: var(--white); }

.cal-cell-top { display: flex; justify-content: space-between; align-items: center; min-height: 18px; position: relative; z-index: 2; }
.cal-cell-dayname { font-size: 8px; letter-spacing: 1.8px; color: var(--accent); font-weight: 600; text-transform: uppercase; white-space: nowrap; }
.cal-cell-count { font-size: 9px; font-weight: 600; letter-spacing: 0.5px; color: var(--white); background: rgba(1,0,1,0.55); border: 1px solid var(--line); padding: 1px 6px; border-radius: 20px; white-space: nowrap; transition: 0.25s; }
.cal-cell-num { font-family: 'Cormorant Garamond', serif; font-size: 38px; font-weight: 500; color: var(--white); line-height: 1; margin: 2px 0; position: relative; z-index: 2; }
.cal-cell-foot { font-size: 8px; letter-spacing: 1.6px; color: var(--dim); text-transform: uppercase; white-space: nowrap; position: relative; z-index: 2; }

/* ===== DAY TASKS PAGE ===== */
.day-wrap { max-width: 760px; margin: 0 auto; padding: 32px 20px 0; }
.day-back-row { margin-bottom: 24px; }
.day-hero { border-bottom: 1px solid var(--line); padding-bottom: 22px; margin-bottom: 24px; display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 12px; }
.day-hero-kicker { font-size: 10px; letter-spacing: 3px; color: var(--accent); text-transform: uppercase; font-weight: 600; margin-bottom: 6px; }
.day-hero-title { font-family: 'Cormorant Garamond', serif; font-size: 36px; font-weight: 600; letter-spacing: 1px; line-height: 1.1; }
.day-progress { text-align: right; }
.day-progress .num { font-family: 'Cormorant Garamond', serif; font-size: 32px; font-weight: 600; line-height: 1; color: var(--white); }
.day-progress .lbl { font-size: 9px; letter-spacing: 2px; color: var(--accent); text-transform: uppercase; }

.day-add-box { display: flex; gap: 10px; margin-bottom: 24px; }
.day-input { flex: 1; background: var(--panel); border: 1px solid var(--line); color: var(--white); padding: 12px 16px; font-size: 13px; border-radius: 3px; }
.day-input:focus { outline: none; border-color: var(--accent); }
.day-input::placeholder { color: var(--dim); }

.day-list { display: flex; flex-direction: column; gap: 10px; }
.day-task-card { background: var(--panel); border: 1px solid rgba(40,95,107,0.75); border-radius: 4px; padding: 15px 18px; display: flex; align-items: center; justify-content: space-between; gap: 14px; transition: 0.18s; }
.day-task-card:hover { border-color: var(--accent); }
.day-task-card.is-done { background: rgba(54,125,138,0.18); border-color: var(--accent); }
.day-task-left { display: flex; align-items: center; gap: 14px; flex: 1; min-width: 0; }
.day-check { width: 26px; height: 26px; border-radius: 50%; border: 1.5px solid var(--accent); background: var(--ink); color: var(--white); display: flex; align-items: center; justify-content: center; font-size: 12px; cursor: pointer; flex-shrink: 0; transition: 0.18s; }
.day-check:hover { border-color: var(--white); }
.day-check.done { background: var(--white); color: var(--ink); border-color: var(--white); }
.day-task-text { font-size: 14px; font-weight: 400; color: var(--white); word-break: break-word; }
.day-task-card.is-done .day-task-text { text-decoration: line-through; color: var(--muted); }
.day-task-actions { display: flex; align-items: center; gap: 8px; }
.day-del { background: transparent; border: 1px solid rgba(255,255,255,0.18); color: var(--muted); padding: 5px 10px; font-size: 9px; letter-spacing: 1.5px; text-transform: uppercase; cursor: pointer; border-radius: 2px; }
.day-del:hover { border-color: #ff6b6b; color: #ff6b6b; }
.day-empty { text-align: center; padding: 48px 20px; border: 1px dashed var(--line); border-radius: 4px; color: var(--dim); }
.day-empty .big { font-family: 'Cormorant Garamond', serif; font-size: 24px; color: var(--white); margin-bottom: 6px; }
.day-future-note { background: rgba(54,125,138,0.18); border: 1px solid var(--line); padding: 10px 14px; font-size: 12px; color: var(--muted); border-radius: 4px; margin-bottom: 16px; }

@media (max-width: 760px) {
  .cal-top { padding: 14px 16px; }
  .cal-wrap, .day-wrap { padding: 18px 12px 0; }
  .cal-month-title .en { font-size: 26px; letter-spacing: 3px; }
  .cal-month-title .ta { font-size: 16px; }
  .cal-grid { gap: 4px; }
  .cal-cell { min-height: 74px; padding: 6px; }
  .cal-cell-num { font-size: 24px; }
  .cal-cell-dayname { display: none; }
  .cal-cell-foot { display: none; }
  .cal-weekday .ta { font-size: 9px; }
  .cal-weekday .en { font-size: 7px; }
  .day-hero-title { font-size: 26px; }
}
`;

function ensureStyles() {
  let s = document.getElementById('cal-styles');
  if (!s) { s = document.createElement('style'); s.id = 'cal-styles'; document.head.appendChild(s); }
  s.textContent = css;
}

export async function renderCalendar(root) {
  ensureStyles();
  root.innerHTML = `<div class="calendar-page" id="calRoot"></div>`;
  await loadAllTasks();
  renderView();
}

async function loadAllTasks() {
  const snap = await tasksCol().orderBy('createdAt', 'asc').get();
  window.__allTasks = snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

function renderView() {
  const host = document.getElementById('calRoot');
  if (!host) return;
  if (view === 'day') renderDayPage(host);
  else renderMonthPage(host);
}

function renderMonthPage(host) {
  const todayStr = getToday();
  const tasks = window.__allTasks || [];

  host.innerHTML = `
    <div class="cal-top">
      <div class="cal-brand">TO-DO<small>MONTHLY CALENDAR</small></div>
      <button class="cal-btn" id="logoutBtn">Logout</button>
    </div>
    <div class="cal-wrap">
      <div class="cal-month">
        <div class="cal-month-title">
          <span class="en">${monthNames[currentMonth]}</span>
          <span class="ta">${monthTamil[currentMonth]}</span>
          <span class="yr">${currentYear}</span>
        </div>
        <div class="cal-nav">
          <button class="cal-btn" id="prevMonth">‹ Prev</button>
          <button class="cal-btn" id="todayBtn">Today</button>
          <button class="cal-btn" id="nextMonth">Next ›</button>
        </div>
      </div>
      <div class="cal-weekdays">
        ${shortDays.map((d, i) => `<div class="cal-weekday"><span class="ta">${tamilDays[i]}</span><span class="en">${d}</span></div>`).join('')}
      </div>
      <div class="cal-grid" id="dateGrid"></div>
    </div>
  `;

  const grid = host.querySelector('#dateGrid');
  const firstDay = new Date(currentYear, currentMonth, 1);
  let startOffset = firstDay.getDay();
  startOffset = startOffset === 0 ? 6 : startOffset - 1;
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  let html = '';
  for (let i = 0; i < startOffset; i++) html += `<div class="cal-cell empty"></div>`;

  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const dt = new Date(currentYear, currentMonth, d);
    const dayIdx = dt.getDay() === 0 ? 6 : dt.getDay() - 1;

    const activeTasks = tasks.filter(t => (t.createdDate || formatDate(new Date(t.createdAt || Date.now()))) <= dateStr);
    const total = activeTasks.length;
    const doneCount = activeTasks.filter(t => t.completions && t.completions[dateStr]).length;
    const isPast = dateStr < todayStr;
    const allDone = total > 0 && doneCount === total;
    const partialDone = total > 0 && doneCount > 0 && doneCount < total;
    const hasMissed = isPast && total > 0 && doneCount < total;

    const cls = ['cal-cell'];
    if (dateStr === todayStr) cls.push('today');
    if (dateStr === selectedDate) cls.push('selected');
    if (allDone) cls.push('all-done');
    else if (partialDone) cls.push('partial-done');
    if (hasMissed) cls.push('has-missed');

    const countBadge = total > 0 ? `<span class="cal-cell-count">${doneCount}/${total}</span>` : '';

    let sparkles = '';
    if (allDone) {
      sparkles = `<span class="cal-sparkle s1">✦</span><span class="cal-sparkle s2">✧</span><span class="cal-sparkle s3">✨</span>`;
    }

    html += `
      <div class="${cls.join(' ')}" data-date="${dateStr}">
        ${sparkles}
        <div class="cal-cell-top">
          <span class="cal-cell-dayname">${shortDays[dayIdx]}</span>
          ${countBadge}
        </div>
        <div class="cal-cell-num">${d}</div>
        <div class="cal-cell-foot">${allDone ? 'COMPLETE ✦' : dateStr === todayStr ? 'TODAY' : 'VIEW TASKS'}</div>
      </div>
    `;
  }

  grid.innerHTML = html;
  grid.querySelectorAll('.cal-cell[data-date]').forEach(cell => {
    cell.addEventListener('click', () => {
      selectedDate = cell.dataset.date;
      view = 'day';
      renderView();
    });
  });

  host.querySelector('#logoutBtn').addEventListener('click', () => auth.signOut());
  host.querySelector('#prevMonth').addEventListener('click', () => shiftMonth(-1));
  host.querySelector('#nextMonth').addEventListener('click', () => shiftMonth(1));
  host.querySelector('#todayBtn').addEventListener('click', () => {
    const now = new Date();
    currentYear = now.getFullYear(); currentMonth = now.getMonth(); selectedDate = getToday();
    renderView();
  });
}

function renderDayPage(host) {
  const todayStr = getToday();
  const isFuture = selectedDate > todayStr;
  const dt = new Date(selectedDate + 'T00:00:00');
  const weekdayLong = dt.toLocaleDateString('en-US', { weekday: 'long' });
  const fullDate = dt.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

  const tasks = (window.__allTasks || []).filter(t => {
    const created = t.createdDate || formatDate(new Date(t.createdAt || Date.now()));
    return created <= selectedDate;
  });
  const doneCount = tasks.filter(t => t.completions && t.completions[selectedDate]).length;

  const listHtml = tasks.length === 0
    ? `<div class="day-empty"><div class="big">No tasks for this day</div><div>Add your first task above.</div></div>`
    : tasks.map(t => {
        const done = !!(t.completions && t.completions[selectedDate]);
        return `
          <div class="day-task-card ${done ? 'is-done' : ''}">
            <div class="day-task-left">
              <button class="day-check ${done ? 'done' : ''}" data-toggle="${t.id}" ${isFuture ? 'disabled' : ''}>${done ? '✓' : ''}</button>
              <span class="day-task-text">${escapeHtml(t.text)}</span>
            </div>
            <div class="day-task-actions">
              <button class="day-del" data-del="${t.id}">Delete</button>
            </div>
          </div>
        `;
      }).join('');

  host.innerHTML = `
    <div class="cal-top">
      <div class="cal-brand">TO-DO<small>DAY TASKS</small></div>
      <button class="cal-btn" id="logoutBtn">Logout</button>
    </div>
    <div class="day-wrap">
      <div class="day-back-row"><button class="cal-btn" id="backBtn">← Back to Calendar</button></div>
      <div class="day-hero">
        <div>
          <div class="day-hero-kicker">${weekdayLong}</div>
          <div class="day-hero-title">${fullDate}</div>
        </div>
        <div class="day-progress">
          <div class="num">${doneCount}/${tasks.length}</div>
          <div class="lbl">Completed</div>
        </div>
      </div>
      ${isFuture ? `<div class="day-future-note">Future date — you can plan tasks now.</div>` : ''}
      <div class="day-add-box">
        <input class="day-input" id="dayTaskInput" placeholder="Add a task for ${fullDate}..." maxlength="100" />
        <button class="cal-btn cal-btn-solid" id="dayAddBtn">Add Task</button>
      </div>
      <div class="day-list">${listHtml}</div>
    </div>
  `;

  host.querySelector('#logoutBtn').addEventListener('click', () => auth.signOut());
  host.querySelector('#backBtn').addEventListener('click', () => { view = 'calendar'; renderView(); });

  const input = host.querySelector('#dayTaskInput');
  const addBtn = host.querySelector('#dayAddBtn');
  const addNew = async () => {
    const text = input.value.trim();
    if (!text) return toast('Enter a task first', 'error');
    if (text.length > 100) return toast('Max 100 characters', 'error');
    const task = { text, createdDate: selectedDate, completions: {}, createdAt: Date.now() };
    const ref = await tasksCol().add(task);
    window.__allTasks = window.__allTasks || [];
    window.__allTasks.push({ id: ref.id, ...task });
    toast('Task added', 'success');
    renderView();
  };
  addBtn.addEventListener('click', addNew);
  input.addEventListener('keypress', e => { if (e.key === 'Enter') addNew(); });
  host.querySelectorAll('[data-toggle]').forEach(btn => btn.addEventListener('click', () => toggleTaskForDay(btn.dataset.toggle)));
  host.querySelectorAll('[data-del]').forEach(btn => btn.addEventListener('click', () => deleteTaskForDay(btn.dataset.del)));
}

async function toggleTaskForDay(taskId) {
  if (selectedDate > getToday()) return toast('Cannot complete a future date', 'error');
  const tasks = window.__allTasks || [];
  const task = tasks.find(t => t.id === taskId);
  if (!task) return;
  task.completions = task.completions || {};
  const prev = !!task.completions[selectedDate];
  if (prev) delete task.completions[selectedDate];
  else task.completions[selectedDate] = true;
  renderView();
  try {
    await tasksCol().doc(taskId).update({ completions: task.completions });
  } catch (e) {
    if (prev) task.completions[selectedDate] = true;
    else delete task.completions[selectedDate];
    renderView();
    toast('Could not save', 'error');
  }
}

async function deleteTaskForDay(taskId) {
  const task = (window.__allTasks || []).find(t => t.id === taskId);
  if (!task) return;
  if (!(await confirmToast(`Delete "${task.text}"?`))) return;
  await tasksCol().doc(taskId).delete();
  window.__allTasks = (window.__allTasks || []).filter(t => t.id !== taskId);
  renderView();
}

function shiftMonth(delta) {
  currentMonth += delta;
  if (currentMonth < 0) { currentMonth = 11; currentYear--; }
  if (currentMonth > 11) { currentMonth = 0; currentYear++; }
  renderView();
}
