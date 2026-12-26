(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var e={apiKey:`AIzaSyAfaahiYJ4SZ3ffUEd-RgAfOWTiLsXh2qE`,authDomain:`todo-tracker-69db1.firebaseapp.com`,projectId:`todo-tracker-69db1`,storageBucket:`todo-tracker-69db1.firebasestorage.app`,messagingSenderId:`200031883510`,appId:`1:200031883510:web:010f7ee01ecbd82dc05cd7`,measurementId:`G-B2DBM7EY8T`};if(!window.firebase)throw Error(`Firebase CDN scripts must load before app modules.`);window.firebase.apps.length?window.firebase.app():window.firebase.initializeApp(e);var t=window.firebase.auth(),n=window.firebase.firestore();function r(e){e.innerHTML=`
    <form class="auth-form" id="loginForm">
      <div class="auth-error" id="loginError"></div>
      <input class="input" type="email" id="loginEmail" placeholder="Email" required autocomplete="email">
      <input class="input" type="password" id="loginPassword" placeholder="Password" required minlength="6" autocomplete="current-password">
      <a href="#" class="auth-link" id="forgotLink">Forgot password?</a>
      <button class="btn btn-primary" type="submit" id="loginBtn">Login</button>
    </form>`;let n=e.querySelector(`#loginForm`),r=e.querySelector(`#loginError`),a=e.querySelector(`#loginBtn`);n.addEventListener(`submit`,async n=>{n.preventDefault(),r.textContent=``,r.style.color=``,a.disabled=!0,a.textContent=`Signing in...`;try{await t.signInWithEmailAndPassword(e.querySelector(`#loginEmail`).value.trim(),e.querySelector(`#loginPassword`).value)}catch(e){r.textContent=i(e.code),a.disabled=!1,a.textContent=`Login`}}),e.querySelector(`#forgotLink`).addEventListener(`click`,async n=>{n.preventDefault();let a=e.querySelector(`#loginEmail`).value.trim();if(!a)r.textContent=`Enter your email first.`;else try{await t.sendPasswordResetEmail(a),r.style.color=`var(--success)`,r.textContent=`Reset link sent to your email.`}catch(e){r.textContent=i(e.code)}})}function i(e){return{"auth/invalid-email":`Invalid email.`,"auth/user-not-found":`No account with that email.`,"auth/wrong-password":`Wrong password.`,"auth/invalid-credential":`Invalid email or password.`,"auth/email-already-in-use":`Email already registered.`,"auth/weak-password":`Password too short.`,"auth/too-many-requests":`Too many attempts. Try later.`,"auth/network-request-failed":`Network error.`}[e]||`Something went wrong.`}function a(e){return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`}function o(){return a(new Date)}var s=null;function c(e,t=`info`,n=3e3){let r=(s||(s=document.createElement(`div`),s.className=`toast-wrap`,document.body.appendChild(s)),s),i=document.createElement(`div`);i.className=`toast ${t}`,i.textContent=e,r.appendChild(i),setTimeout(()=>i.remove(),n)}var l=new Date().getFullYear(),u=new Date().getMonth(),d=o(),f=`calendar`,p=()=>n.collection(`users`).doc(t.currentUser.uid).collection(`tasks`),m=[`JANUARY`,`FEBRUARY`,`MARCH`,`APRIL`,`MAY`,`JUNE`,`JULY`,`AUGUST`,`SEPTEMBER`,`OCTOBER`,`NOVEMBER`,`DECEMBER`],h=[`ஜனவரி`,`பிப்ரவரி`,`மார்ச்`,`ஏப்ரல்`,`மே`,`ஜூன்`,`ஜூலை`,`ஆகஸ்ட்`,`செப்டம்பர்`,`அக்டோபர்`,`நவம்பர்`,`டிசம்பர்`],g=[`திங்கள்`,`செவ்வாய்`,`புதன்`,`வியாழன்`,`வெள்ளி`,`சனி`,`ஞாயிறு`],_=[`MON`,`TUE`,`WED`,`THU`,`FRI`,`SAT`,`SUN`],v=`
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Inter:wght@300;400;500;600&display=swap');

.calendar-page {
  --ink: #010001;
  --panel: #133336;
  --panel-2: #184147;
  --line: #285F6B;
  --accent: #367D8A;
  --accent-soft: rgba(54, 125, 138, 0.22);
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

/* Top bar */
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
.cal-brand {
  font-family: 'Cormorant Garamond', serif;
  font-size: 26px;
  font-weight: 600;
  letter-spacing: 4px;
  line-height: 1;
}
.cal-brand small {
  display: block;
  font-family: 'Inter', sans-serif;
  font-size: 9px;
  letter-spacing: 3px;
  color: var(--accent);
  margin-top: 4px;
  font-weight: 500;
}
.cal-btn {
  background: transparent;
  color: var(--white);
  border: 1px solid var(--accent);
  padding: 8px 18px;
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 2px;
  text-transform: uppercase;
  cursor: pointer;
  transition: 0.2s;
  border-radius: 2px;
}
.cal-btn:hover {
  background: var(--accent);
  color: var(--ink);
}
.cal-btn-solid {
  background: var(--accent);
  color: var(--white);
  border-color: var(--accent);
}
.cal-btn-solid:hover {
  background: var(--white);
  color: var(--ink);
  border-color: var(--white);
}

/* Main container */
.cal-wrap {
  max-width: 1120px;
  margin: 0 auto;
  padding: 28px 20px 0;
}

/* Month header */
.cal-month {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  padding: 0 4px 18px;
  border-bottom: 1px solid var(--line);
  flex-wrap: wrap;
  gap: 16px;
}
.cal-month-title {
  display: flex;
  align-items: baseline;
  gap: 14px;
  flex-wrap: wrap;
}
.cal-month-title .en {
  font-family: 'Cormorant Garamond', serif;
  font-size: 38px;
  font-weight: 600;
  letter-spacing: 5px;
  line-height: 1;
}
.cal-month-title .ta {
  font-family: 'Cormorant Garamond', serif;
  font-size: 22px;
  font-style: italic;
  color: var(--accent);
  line-height: 1;
}
.cal-month-title .yr {
  font-size: 12px;
  letter-spacing: 3px;
  color: var(--dim);
  margin-left: 4px;
}
.cal-nav {
  display: flex;
  gap: 8px;
}

/* Weekday strip */
.cal-weekdays {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  border-bottom: 1px solid var(--line);
  background: var(--panel);
  margin-top: 2px;
}
.cal-weekday {
  text-align: center;
  padding: 11px 4px;
  line-height: 1.25;
  border-right: 1px solid rgba(40,95,107,0.45);
}
.cal-weekday:last-child { border-right: none; }
.cal-weekday .ta {
  display: block;
  font-size: 11px;
  font-weight: 500;
  color: var(--white);
  white-space: nowrap;
}
.cal-weekday .en {
  display: block;
  font-size: 8px;
  letter-spacing: 2px;
  color: var(--accent);
  margin-top: 3px;
  font-weight: 600;
}

/* Calendar grid */
.cal-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 8px;
  padding: 14px 0 0;
}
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
  transition: 0.18s ease;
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
  border: 1px dashed rgba(40,95,107,0.28);
  cursor: default;
  pointer-events: none;
}
.cal-cell.today {
  border-color: var(--white);
  box-shadow: inset 0 0 0 1px var(--white);
}
.cal-cell.selected {
  background: var(--panel-2);
  border-color: var(--white);
}
.cal-cell-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  min-height: 18px;
}
.cal-cell-dayname {
  font-size: 8px;
  letter-spacing: 1.8px;
  color: var(--accent);
  font-weight: 600;
  text-transform: uppercase;
  white-space: nowrap;
}
.cal-cell-count {
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 0.5px;
  color: var(--white);
  background: rgba(1,0,1,0.55);
  border: 1px solid var(--line);
  padding: 1px 6px;
  border-radius: 20px;
  white-space: nowrap;
}
.cal-cell-count.complete {
  background: var(--white);
  color: var(--ink);
  border-color: var(--white);
}
.cal-cell-num {
  font-family: 'Cormorant Garamond', serif;
  font-size: 38px;
  font-weight: 500;
  color: var(--white);
  line-height: 1;
  margin: 2px 0;
}
.cal-cell-foot {
  font-size: 8px;
  letter-spacing: 1.6px;
  color: var(--dim);
  text-transform: uppercase;
  white-space: nowrap;
}

/* ===== DAY TASKS PAGE ===== */
.day-wrap {
  max-width: 760px;
  margin: 0 auto;
  padding: 32px 20px 0;
}
.day-back-row {
  margin-bottom: 24px;
}
.day-hero {
  border-bottom: 1px solid var(--line);
  padding-bottom: 22px;
  margin-bottom: 24px;
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 12px;
}
.day-hero-kicker {
  font-size: 10px;
  letter-spacing: 3px;
  color: var(--accent);
  text-transform: uppercase;
  font-weight: 600;
  margin-bottom: 6px;
}
.day-hero-title {
  font-family: 'Cormorant Garamond', serif;
  font-size: 36px;
  font-weight: 600;
  letter-spacing: 1px;
  line-height: 1.1;
}
.day-hero-sub {
  font-size: 12px;
  color: var(--muted);
  margin-top: 4px;
}
.day-progress {
  text-align: right;
}
.day-progress .num {
  font-family: 'Cormorant Garamond', serif;
  font-size: 32px;
  font-weight: 600;
  line-height: 1;
  color: var(--white);
}
.day-progress .lbl {
  font-size: 9px;
  letter-spacing: 2px;
  color: var(--accent);
  text-transform: uppercase;
}

.day-add-box {
  display: flex;
  gap: 10px;
  margin-bottom: 24px;
}
.day-input {
  flex: 1;
  background: var(--panel);
  border: 1px solid var(--line);
  color: var(--white);
  padding: 12px 16px;
  font-size: 13px;
  border-radius: 3px;
}
.day-input:focus {
  outline: none;
  border-color: var(--accent);
}
.day-input::placeholder {
  color: var(--dim);
}

.day-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.day-task-card {
  background: var(--panel);
  border: 1px solid rgba(40,95,107,0.75);
  border-radius: 4px;
  padding: 15px 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  transition: 0.18s;
}
.day-task-card:hover {
  border-color: var(--accent);
}
.day-task-card.is-done {
  background: rgba(54,125,138,0.18);
  border-color: var(--accent);
}
.day-task-left {
  display: flex;
  align-items: center;
  gap: 14px;
  flex: 1;
  min-width: 0;
}
.day-check {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  border: 1.5px solid var(--accent);
  background: var(--ink);
  color: var(--white);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  cursor: pointer;
  flex-shrink: 0;
  transition: 0.18s;
}
.day-check:hover {
  border-color: var(--white);
}
.day-check.done {
  background: var(--white);
  color: var(--ink);
  border-color: var(--white);
}
.day-task-text {
  font-size: 14px;
  font-weight: 400;
  color: var(--white);
  word-break: break-word;
}
.day-task-card.is-done .day-task-text {
  text-decoration: line-through;
  color: var(--muted);
}
.day-task-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}
.day-del {
  background: transparent;
  border: 1px solid rgba(255,255,255,0.18);
  color: var(--muted);
  padding: 5px 10px;
  font-size: 9px;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  cursor: pointer;
  border-radius: 2px;
}
.day-del:hover {
  border-color: #ff6b6b;
  color: #ff6b6b;
}
.day-empty {
  text-align: center;
  padding: 48px 20px;
  border: 1px dashed var(--line);
  border-radius: 4px;
  color: var(--dim);
}
.day-empty .big {
  font-family: 'Cormorant Garamond', serif;
  font-size: 24px;
  color: var(--white);
  margin-bottom: 6px;
}
.day-future-note {
  background: rgba(54,125,138,0.18);
  border: 1px solid var(--line);
  padding: 10px 14px;
  font-size: 12px;
  color: var(--muted);
  border-radius: 4px;
  margin-bottom: 16px;
}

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
`;async function y(e){(function(){let e=document.getElementById(`cal-styles`);e||(e=document.createElement(`style`),e.id=`cal-styles`,document.head.appendChild(e)),e.textContent=v})(),e.innerHTML=`<div class="calendar-page" id="calRoot"></div>`,await b(),x()}async function b(){let e=await p().orderBy(`createdAt`,`asc`).get();window.__allTasks=e.docs.map(e=>({id:e.id,...e.data()}))}function x(){let e=document.getElementById(`calRoot`);e&&(f===`day`?function(e){let n=o(),r=d>n,i=new Date(d+`T00:00:00`),s=i.toLocaleDateString(`en-US`,{weekday:`long`}),l=i.toLocaleDateString(`en-US`,{month:`long`,day:`numeric`,year:`numeric`}),u=(window.__allTasks||[]).filter(e=>(e.createdDate||a(new Date(e.createdAt||Date.now())))<=d),m=u.filter(e=>e.completions&&e.completions[d]).length,h=u.length===0?`<div class="day-empty">
         <div class="big">No tasks for this day</div>
         <div>Add your first task above.</div>
       </div>`:u.map(e=>{let t=!!(e.completions&&e.completions[d]);return`
          <div class="day-task-card ${t?`is-done`:``}">
            <div class="day-task-left">
              <button class="day-check ${t?`done`:``}" data-toggle="${e.id}" ${r?`disabled`:``} title="Toggle done">
                ${t?`✓`:``}
              </button>
              <span class="day-task-text">${function(e){return String(e).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#039;`})[e])}(e.text)}</span>
            </div>
            <div class="day-task-actions">
              <button class="day-del" data-del="${e.id}">Delete</button>
            </div>
          </div>
        `}).join(``);e.innerHTML=`
    <div class="cal-top">
      <div class="cal-brand">
        TO-DO
        <small>DAY TASKS</small>
      </div>
      <button class="cal-btn" id="logoutBtn">Logout</button>
    </div>

    <div class="day-wrap">
      <div class="day-back-row">
        <button class="cal-btn" id="backBtn">← Back to Calendar</button>
      </div>

      <div class="day-hero">
        <div>
          <div class="day-hero-kicker">${s}</div>
          <div class="day-hero-title">${l}</div>
        </div>
        <div class="day-progress">
          <div class="num">${m}/${u.length}</div>
          <div class="lbl">Completed</div>
        </div>
      </div>

      ${r?`<div class="day-future-note">Future date — you can plan tasks now, completion unlocks on that day.</div>`:``}

      <div class="day-add-box">
        <input class="day-input" id="dayTaskInput" placeholder="Add a task for ${l}..." maxlength="100" />
        <button class="cal-btn cal-btn-solid" id="dayAddBtn">Add Task</button>
      </div>

      <div class="day-list">${h}</div>
    </div>
  `,e.querySelector(`#logoutBtn`).addEventListener(`click`,()=>t.signOut()),e.querySelector(`#backBtn`).addEventListener(`click`,()=>{f=`calendar`,x()});let g=e.querySelector(`#dayTaskInput`),_=e.querySelector(`#dayAddBtn`),v=async()=>{let e=g.value.trim();if(!e)return c(`Enter a task first`,`error`);if(e.length>100)return c(`Max 100 characters`,`error`);if((window.__allTasks||[]).some(t=>t.text.toLowerCase()===e.toLowerCase()))return c(`Task already exists`,`error`);let t={text:e,createdDate:d,completions:{},createdAt:Date.now()},n=await p().add(t);window.__allTasks=window.__allTasks||[],window.__allTasks.push({id:n.id,...t}),c(`Task added`,`success`),x()};_.addEventListener(`click`,v),g.addEventListener(`keypress`,e=>{e.key===`Enter`&&v()}),e.querySelectorAll(`[data-toggle]`).forEach(e=>{e.addEventListener(`click`,()=>S(e.dataset.toggle))}),e.querySelectorAll(`[data-del]`).forEach(e=>{e.addEventListener(`click`,()=>C(e.dataset.del))})}(e):function(e){let n=o(),r=window.__allTasks||[];e.innerHTML=`
    <div class="cal-top">
      <div class="cal-brand">
        TO-DO
        <small>MONTHLY CALENDAR</small>
      </div>
      <button class="cal-btn" id="logoutBtn">Logout</button>
    </div>

    <div class="cal-wrap">
      <div class="cal-month">
        <div class="cal-month-title">
          <span class="en">${m[u]}</span>
          <span class="ta">${h[u]}</span>
          <span class="yr">${l}</span>
        </div>
        <div class="cal-nav">
          <button class="cal-btn" id="prevMonth">‹ Prev</button>
          <button class="cal-btn" id="todayBtn">Today</button>
          <button class="cal-btn" id="nextMonth">Next ›</button>
        </div>
      </div>

      <div class="cal-weekdays">
        ${_.map((e,t)=>`
          <div class="cal-weekday">
            <span class="ta">${g[t]}</span>
            <span class="en">${e}</span>
          </div>
        `).join(``)}
      </div>

      <div class="cal-grid" id="dateGrid"></div>
    </div>
  `;let i=e.querySelector(`#dateGrid`),s=new Date(l,u,1).getDay();s=s===0?6:s-1;let c=new Date(l,u+1,0).getDate(),p=``;for(let e=0;e<s;e++)p+=`<div class="cal-cell empty"></div>`;for(let e=1;e<=c;e++){let t=`${l}-${String(u+1).padStart(2,`0`)}-${String(e).padStart(2,`0`)}`,i=new Date(l,u,e),o=i.getDay()===0?6:i.getDay()-1,s=[`cal-cell`];t===n&&s.push(`today`),t===d&&s.push(`selected`);let c=r.filter(e=>(e.createdDate||a(new Date(e.createdAt||Date.now())))<=t),f=c.filter(e=>e.completions&&e.completions[t]).length,m=c.length,h=m>0?`<span class="cal-cell-count ${m>0&&f===m?`complete`:``}">${f}/${m}</span>`:``;p+=`
      <div class="${s.join(` `)}" data-date="${t}">
        <div class="cal-cell-top">
          <span class="cal-cell-dayname">${_[o]}</span>
          ${h}
        </div>
        <div class="cal-cell-num">${e}</div>
        <div class="cal-cell-foot">${t===n?`TODAY`:`VIEW TASKS`}</div>
      </div>
    `}i.innerHTML=p,i.querySelectorAll(`.cal-cell[data-date]`).forEach(e=>{e.addEventListener(`click`,()=>{d=e.dataset.date,f=`day`,x()})}),e.querySelector(`#logoutBtn`).addEventListener(`click`,()=>t.signOut()),e.querySelector(`#prevMonth`).addEventListener(`click`,()=>w(-1)),e.querySelector(`#nextMonth`).addEventListener(`click`,()=>w(1)),e.querySelector(`#todayBtn`).addEventListener(`click`,()=>{let e=new Date;l=e.getFullYear(),u=e.getMonth(),d=o(),x()})}(e))}async function S(e){if(d>o())return c(`Cannot complete a future date`,`error`);let t=(window.__allTasks||[]).find(t=>t.id===e);if(!t)return;t.completions=t.completions||{};let n=!!t.completions[d];n?delete t.completions[d]:t.completions[d]=!0,x();try{await p().doc(e).update({completions:t.completions})}catch{n?t.completions[d]=!0:delete t.completions[d],x(),c(`Could not save`,`error`)}}async function C(e){let t=(window.__allTasks||[]).find(t=>t.id===e);if(t&&await function(e){return new Promise(t=>{let n=document.createElement(`div`);n.className=`modal-backdrop`,n.innerHTML=`
      <div class="modal">
        <h3>Confirm</h3>
        <p style="color:var(--text-dim);margin-bottom:20px;">${e}</p>
        <div style="display:flex;gap:8px;justify-content:flex-end;">
          <button class="btn btn-ghost" data-a="no">Cancel</button>
          <button class="btn btn-danger" data-a="yes">Confirm</button>
        </div>
      </div>`,document.body.appendChild(n),n.addEventListener(`click`,e=>{let r=e.target.dataset.a;(r===`yes`||r===`no`)&&(n.remove(),t(r===`yes`)),e.target===n&&(n.remove(),t(!1))})})}(`Delete "${t.text}"?`))try{await p().doc(e).delete(),window.__allTasks=(window.__allTasks||[]).filter(t=>t.id!==e),c(`Task deleted`,`success`),x()}catch{c(`Could not delete`,`error`)}}function w(e){(u+=e)<0&&(u=11,l--),u>11&&(u=0,l++),x()}var T=document.getElementById(`app`);t.onAuthStateChanged(e=>{e?function(e,t){y(e)}(T,e):function(e){e.innerHTML=`
    <div class="auth-page">
      <div class="auth-card">
        <h1>to-do</h1>
        <p class="sub">Sign in to track your tasks</p>
        <div class="auth-tabs">
          <button class="active" data-tab="login">Login</button>
          <button data-tab="signup">Sign up</button>
        </div>
        <div id="auth-body"></div>
      </div>
    </div>`;let a=e.querySelector(`#auth-body`),o=e.querySelectorAll(`.auth-tabs button`);o.forEach(e=>e.addEventListener(`click`,()=>{o.forEach(e=>e.classList.remove(`active`)),e.classList.add(`active`),e.dataset.tab===`login`?r(a):function(e){e.innerHTML=`
    <form class="auth-form" id="signupForm">
      <div class="auth-error" id="signupError"></div>
      <input class="input" type="text" id="signupName" placeholder="Display name" required minlength="2" maxlength="20" autocomplete="off">
      <input class="input" type="email" id="signupEmail" placeholder="Email" required autocomplete="email">
      <input class="input" type="password" id="signupPassword" placeholder="Password (min 6)" required minlength="6" autocomplete="new-password">
      <input class="input" type="password" id="signupConfirm" placeholder="Confirm password" required minlength="6" autocomplete="new-password">
      <button class="btn btn-primary" type="submit" id="signupBtn">Create account</button>
    </form>`;let r=e.querySelector(`#signupForm`),a=e.querySelector(`#signupError`),o=e.querySelector(`#signupBtn`);r.addEventListener(`submit`,async r=>{r.preventDefault(),a.textContent=``;let s=e.querySelector(`#signupName`).value.trim(),c=e.querySelector(`#signupEmail`).value.trim(),l=e.querySelector(`#signupPassword`).value,u=e.querySelector(`#signupConfirm`).value;if(!/^[a-zA-Z0-9_ ]+$/.test(s))a.textContent=`Use letters, numbers, spaces, underscore only.`;else if(l!==u)a.textContent=`Passwords do not match.`;else{o.disabled=!0,o.textContent=`Creating...`;try{let e=await t.createUserWithEmailAndPassword(c,l);await n.collection(`users`).doc(e.user.uid).set({email:c,displayName:s,createdAt:Date.now(),updatedAt:Date.now()},{merge:!0})}catch(e){a.textContent=i(e.code),o.disabled=!1,o.textContent=`Create account`}}})}(a)})),r(a)}(T)});