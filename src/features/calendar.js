import { db, auth } from '../lib/firebase.js';
import { formatDate, getToday } from '../lib/date.js';
import { escapeHtml } from '../lib/escape.js';
import { toast, confirmToast } from '../lib/toast.js';

let currentYear = new Date().getFullYear();
let currentMonth = new Date().getMonth();
let selectedDate = getToday();
let view = 'calendar';
let dayNotes = {};

const tasksCol = () => db.collection('users').doc(auth.currentUser.uid).collection('tasks');
const notesDoc = () => db.collection('users').doc(auth.currentUser.uid).collection('notes').doc(selectedDate);

const monthNames = ['JANUARY','FEBRUARY','MARCH','APRIL','MAY','JUNE','JULY','AUGUST','SEPTEMBER','OCTOBER','NOVEMBER','DECEMBER'];
const monthTamil = ['ஜனவரி','பிப்ரவரி','மார்ச்','ஏப்ரல்','மே','ஜூன்','ஜூலை','ஆகஸ்ட்','செப்டம்பர்','அக்டோபர்','நவம்பர்','டிசம்பர்'];
const tamilDays = ['திங்கள்','செவ்வாய்','புதன்','வியாழன்','வெள்ளி','சனி','ஞாயிறு'];
const shortDays = ['MON','TUE','WED','THU','FRI','SAT','SUN'];

const css = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Inter:wght@300;400;500;600;700&display=swap');

.calendar-page {
  --ink: #010001;
  --panel: #133336;
  --panel-2: #184147;
  --line: #285F6B;
  --accent: #367D8A;
  --white: #FFFFFF;
  --muted: rgba(255, 255, 255, 0.72);
  --dim: rgba(255, 255, 255, 0.45);

  background: var(--ink);
  color: var(--white);
  min-height: 100vh;
  width: 100%;
  font-family: 'Inter', -apple-system, sans-serif;
  background-image: radial-gradient(ellipse at 50% 0%, rgba(54,125,138,0.28) 0%, rgba(1,0,1,0) 60%);
  padding-bottom: 24px;
  display: flex;
  flex-direction: column;
}
.calendar-page * { box-sizing: border-box; }

.cal-top {
  border-bottom: 1px solid var(--line);
  padding: 16px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  background: rgba(1,0,1,0.85);
  backdrop-filter: blur(8px);
  flex-shrink: 0;
}
.cal-brand { font-family: 'Cormorant Garamond', serif; font-size: 28px; font-weight: 700; letter-spacing: 4px; line-height: 1; }
.cal-brand small { display: block; font-family: 'Inter', sans-serif; font-size: 10px; letter-spacing: 3px; color: var(--accent); margin-top: 4px; font-weight: 600; }
.cal-btn { background: transparent; color: var(--white); border: 1px solid var(--accent); padding: 9px 18px; font-size: 11px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; cursor: pointer; transition: 0.2s; border-radius: 3px; }
.cal-btn:hover { background: var(--accent); color: var(--ink); }
.cal-btn-solid { background: var(--accent); color: var(--white); border-color: var(--accent); }
.cal-btn-solid:hover { background: var(--white); color: var(--ink); border-color: var(--white); }

.cal-wrap {
  width: 100%;
  max-width: 1120px;
  margin: 0 auto;
  padding: 16px 12px 0;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.cal-month {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 2px 14px;
  border-bottom: 1px solid var(--line);
  flex-wrap: wrap;
  gap: 10px;
}
.cal-month-title { display: flex; align-items: baseline; gap: 10px; flex-wrap: wrap; }
.cal-month-title .en { font-family: 'Cormorant Garamond', serif; font-size: 40px; font-weight: 700; letter-spacing: 4px; line-height: 1; }
.cal-month-title .ta { font-family: 'Cormorant Garamond', serif; font-size: 24px; font-style: italic; color: var(--accent); line-height: 1; }
.cal-month-title .yr { font-size: 14px; letter-spacing: 2px; color: var(--dim); margin-left: 4px; font-weight: 600; }
.cal-nav { display: flex; gap: 6px; }

.cal-weekdays {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  border-bottom: 1px solid var(--line);
  background: var(--panel);
  margin-top: 2px;
}
.cal-weekday {
  text-align: center;
  padding: 10px 2px;
  line-height: 1.2;
  border-right: 1px solid rgba(40,95,107,0.45);
}
.cal-weekday:last-child { border-right: none; }
.cal-weekday .ta { display: block; font-size: 12px; font-weight: 600; color: var(--white); white-space: nowrap; }
.cal-weekday .en { display: block; font-size: 9px; letter-spacing: 1.5px; color: var(--accent); margin-top: 2px; font-weight: 700; }

.cal-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  grid-auto-rows: minmax(0, 1fr);
  gap: 6px;
  padding: 10px 0 0;
  flex: 1;
}

.cal-cell {
  background: var(--panel);
  border: 1px solid rgba(40,95,107,0.7);
  border-radius: 6px;
  min-height: 112px;
  padding: 8px 8px 6px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
  cursor: pointer;
  transition: 0.2s ease;
  user-select: none;
  overflow: hidden;
}
.cal-cell:hover {
  background: var(--panel-2);
  border-color: var(--accent);
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0,0,0,0.45);
}
.cal-cell.empty {
  background: transparent;
  border: 1px dashed rgba(40,95,107,0.25);
  cursor: default;
  pointer-events: none;
}

.cal-cell.all-done {
  background: linear-gradient(145deg, #133336 0%, #1e5f6b 100%);
  border-color: #7ef2ff;
  box-shadow:
    0 0 20px rgba(86, 214, 230, 0.75),
    0 0 38px rgba(255, 215, 0, 0.28),
    inset 0 0 16px rgba(126, 242, 255, 0.4);
}
.cal-cell.all-done .cal-cell-num {
  color: #ffffff;
  text-shadow: 0 0 14px rgba(255, 255, 255, 0.95), 0 0 24px rgba(126, 242, 255, 0.8);
}
.cal-cell.all-done .cal-cell-count {
  background: #ffffff;
  color: #010001;
  border-color: #ffffff;
  box-shadow: 0 0 10px rgba(255,255,255,0.8);
  font-weight: 800;
}

.cal-sparkle {
  position: absolute;
  pointer-events: none;
  color: #ffffff;
  text-shadow: 0 0 8px #7ceeff, 0 0 14px #ffd700;
  line-height: 1;
  z-index: 1;
}
.cal-sparkle.s1 { top: 4px; right: 22px; font-size: 13px; }
.cal-sparkle.s2 { top: 26px; right: 6px; font-size: 10px; color: #ffe66d; }
.cal-sparkle.s3 { bottom: 18px; right: 10px; font-size: 12px; }
.cal-sparkle.s4 { top: 46%; left: 6px; font-size: 11px; color: #aef7ff; }
.cal-sparkle.s5 { bottom: 6px; left: 34%; font-size: 10px; color: #ffe66d; }
.cal-sparkle.s6 { top: 12px; left: 18px; font-size: 9px; opacity: 0.85; }

.cal-cell.partial-done {
  border-color: #46a7b5;
  box-shadow: 0 0 10px rgba(70, 167, 181, 0.45), inset 0 0 8px rgba(54, 125, 138, 0.2);
}
.cal-cell.partial-done .cal-cell-count {
  background: rgba(54, 125, 138, 0.65);
  border-color: #67d4e2;
  color: #ffffff;
}

.cal-cell.has-missed { border-color: rgba(255, 110, 110, 0.65); }
.cal-cell.has-missed .cal-cell-count { border-color: rgba(255, 110, 110, 0.8); color: #ffd5d5; }
.cal-cell.today { border-color: var(--white); box-shadow: inset 0 0 0 1.5px var(--white); }
.cal-cell.selected { background: var(--panel-2); border-color: var(--white); }

.cal-cell-top { display: flex; justify-content: space-between; align-items: center; min-height: 18px; position: relative; z-index: 2; }
.cal-cell-dayname { font-size: 9px; letter-spacing: 1.6px; color: var(--accent); font-weight: 700; text-transform: uppercase; white-space: nowrap; }
.cal-cell-count {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.3px;
  color: var(--white);
  background: rgba(1,0,1,0.6);
  border: 1px solid var(--line);
  padding: 2px 7px;
  border-radius: 20px;
  white-space: nowrap;
}
.cal-cell-num { font-family: 'Cormorant Garamond', serif; font-size: 44px; font-weight: 700; color: var(--white); line-height: 1; margin: auto 0; position: relative; z-index: 2; }
.cal-cell-foot { font-size: 9px; letter-spacing: 1.4px; color: var(--dim); text-transform: uppercase; white-space: nowrap; position: relative; z-index: 2; font-weight: 600; }

/* ===== DAY TASKS + MEMORY NOTE PAGE ===== */
.day-wrap { width: 100%; max-width: 760px; margin: 0 auto; padding: 24px 16px 0; flex: 1; display: flex; flex-direction: column; }
.day-back-row { margin-bottom: 18px; }
.day-hero { border-bottom: 1px solid var(--line); padding-bottom: 18px; margin-bottom: 20px; display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 12px; }
.day-hero-kicker { font-size: 11px; letter-spacing: 3px; color: var(--accent); text-transform: uppercase; font-weight: 700; margin-bottom: 4px; }
.day-hero-title { font-family: 'Cormorant Garamond', serif; font-size: 36px; font-weight: 700; letter-spacing: 1px; line-height: 1.1; }
.day-progress { text-align: right; }
.day-progress .num { font-family: 'Cormorant Garamond', serif; font-size: 36px; font-weight: 700; line-height: 1; color: var(--white); }
.day-progress .lbl { font-size: 10px; letter-spacing: 2px; color: var(--accent); text-transform: uppercase; font-weight: 600; }

.day-add-box { display: flex; gap: 8px; margin-bottom: 20px; }
.day-input { flex: 1; background: var(--panel); border: 1px solid var(--line); color: var(--white); padding: 12px 14px; font-size: 14px; border-radius: 4px; }
.day-input:focus { outline: none; border-color: var(--accent); }
.day-input::placeholder { color: var(--dim); }

.day-list { display: flex; flex-direction: column; gap: 10px; }
.day-task-card { background: var(--panel); border: 1px solid rgba(40,95,107,0.75); border-radius: 5px; padding: 14px 16px; display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.day-task-card.is-done { background: rgba(54,125,138,0.22); border-color: var(--accent); }
.day-task-left { display: flex; align-items: center; gap: 12px; flex: 1; min-width: 0; }
.day-check { width: 28px; height: 28px; border-radius: 50%; border: 1.5px solid var(--accent); background: var(--ink); color: var(--white); display: flex; align-items: center; justify-content: center; font-size: 13px; cursor: pointer; flex-shrink: 0; font-weight: 700; }
.day-check.done { background: var(--white); color: var(--ink); border-color: var(--white); }
.day-task-text { font-size: 15px; color: var(--white); word-break: break-word; }
.day-task-card.is-done .day-task-text { text-decoration: line-through; color: var(--muted); }
.day-del { background: transparent; border: 1px solid rgba(255,255,255,0.2); color: var(--muted); padding: 6px 10px; font-size: 10px; letter-spacing: 1.2px; text-transform: uppercase; cursor: pointer; border-radius: 3px; }
.day-empty { text-align: center; padding: 36px 16px; border: 1px dashed var(--line); border-radius: 5px; color: var(--dim); }
.day-empty .big { font-family: 'Cormorant Garamond', serif; font-size: 24px; color: var(--white); margin-bottom: 4px; }

/* Memory / Note Box */
.note-box {
  margin-top: 28px;
  background: linear-gradient(145deg, #102c2f, #133336);
  border: 1px solid var(--line);
  border-radius: 6px;
  padding: 18px;
}
.note-title {
  font-family: 'Cormorant Garamond', serif;
  font-size: 22px;
  font-weight: 700;
  letter-spacing: 1px;
  margin-bottom: 4px;
  color: var(--white);
}
.note-sub {
  font-size: 11px;
  color: var(--accent);
  letter-spacing: 1.5px;
  text-transform: uppercase;
  margin-bottom: 12px;
  font-weight: 600;
}
.note-textarea {
  width: 100%;
  min-height: 130px;
  background: var(--ink);
  border: 1px solid var(--line);
  border-radius: 4px;
  color: var(--white);
  padding: 12px 14px;
  font-size: 14px;
  line-height: 1.5;
  resize: vertical;
  font-family: inherit;
}
.note-textarea:focus { outline: none; border-color: var(--accent); }
.note-textarea::placeholder { color: var(--dim); }
.note-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 10px;
  gap: 10px;
  flex-wrap: wrap;
}
.note-status {
  font-size: 11px;
  color: var(--dim);
  letter-spacing: 1px;
}

@media (max-width: 760px) {
  .calendar-page { padding-bottom: 0; }
  .cal-top { padding: 14px 14px; }
  .cal-wrap { padding: 12px 8px 0; }
  .cal-month { padding-bottom: 10px; }
  .cal-month-title .en { font-size: 32px; letter-spacing: 3px; }
  .cal-month-title .ta { font-size: 20px; }
  .cal-month-title .yr { font-size: 12px; }
  .cal-weekday { padding: 8px 1px; }
  .cal-weekday .ta { font-size: 10px; }
  .cal-weekday .en { font-size: 8px; }
  .cal-grid {
    gap: 4px;
    padding-top: 8px;
    grid-auto-rows: minmax(84px, 1fr);
    flex: 1;
  }
  .cal-cell {
    min-height: 84px;
    padding: 5px 4px 4px;
  }
  .cal-cell-dayname { display: none; }
  .cal-cell-foot { display: none; }
  .cal-cell-num { font-size: 38px; margin: auto 0; }
  .cal-cell-count {
    font-size: 14px;
    padding: 2px 8px;
    font-weight: 800;
  }
  .cal-sparkle.s1 { font-size: 11px; }
  .cal-sparkle.s2 { font-size: 9px; }
  .cal-sparkle.s3 { font-size: 10px; }
  .cal-sparkle.s4 { font-size: 9px; }
  .cal-sparkle.s5 { font-size: 8px; }
  .cal-sparkle.s6 { display: none; }
  .cal-nav .cal-btn { padding: 7px 10px; font-size: 9px; }
  .day-wrap { padding: 18px 12px 24px; }
  .day-hero-title { font-size: 28px; }
  .note-title { font-size: 20px; }
  .note-textarea { min-height: 110px; }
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

async function loadNoteForDate(dateStr) {
  try {
    const doc = await db.collection('users').doc(auth.currentUser.uid).collection('notes').doc(dateStr).get();
    return doc.exists ? (doc.data().text || '') : '';
  } catch (e) {
    return dayNotes[dateStr] || '';
  }
}

async function saveNoteForDate(dateStr, text) {
  dayNotes[dateStr] = text;
  await db.collection('users').doc(auth.currentUser.uid).collection('notes').doc(dateStr).set({
    date: dateStr,
    text,
    updatedAt: Date.now()
  }, { merge: true });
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
      sparkles = `
        <span class="cal-sparkle s1">✦</span>
        <span class="cal-sparkle s2">✧</span>
        <span class="cal-sparkle s3">✨</span>
        <span class="cal-sparkle s4">✦</span>
        <span class="cal-sparkle s5">✧</span>
        <span class="cal-sparkle s6">✦</span>
      `;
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

async function renderDayPage(host) {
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
  const savedNote = await loadNoteForDate(selectedDate);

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

      <div class="note-box">
        <div class="note-title">Daily Note & Memories</div>
        <div class="note-sub">Reminders • Happy moments • Thoughts</div>
        <textarea id="dayNoteInput" class="note-textarea" placeholder="Write something to remember about this day...">${escapeHtml(savedNote)}</textarea>
        <div class="note-actions">
          <span class="note-status" id="noteStatus">${savedNote ? 'Saved note loaded' : 'No note yet'}</span>
          <button class="cal-btn cal-btn-solid" id="saveNoteBtn">Save Note</button>
        </div>
      </div>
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

  const noteInput = host.querySelector('#dayNoteInput');
  const saveNoteBtn = host.querySelector('#saveNoteBtn');
  const noteStatus = host.querySelector('#noteStatus');
  saveNoteBtn.addEventListener('click', async () => {
    saveNoteBtn.disabled = true;
    saveNoteBtn.textContent = 'Saving...';
    try {
      await saveNoteForDate(selectedDate, noteInput.value);
      noteStatus.textContent = 'Saved just now ✓';
      toast('Note saved', 'success');
    } catch (e) {
      noteStatus.textContent = 'Save failed';
      toast('Could not save note', 'error');
    } finally {
      saveNoteBtn.disabled = false;
      saveNoteBtn.textContent = 'Save Note';
    }
  });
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
