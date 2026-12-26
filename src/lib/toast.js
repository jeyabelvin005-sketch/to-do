let wrap = null;

function ensureWrap() {
  if (!wrap) {
    wrap = document.createElement('div');
    wrap.className = 'toast-wrap';
    document.body.appendChild(wrap);
  }
  return wrap;
}

export function toast(message, type = 'info', ms = 3000) {
  const w = ensureWrap();
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.textContent = message;
  w.appendChild(el);
  setTimeout(() => el.remove(), ms);
}

export function confirmToast(message) {
  return new Promise(resolve => {
    const back = document.createElement('div');
    back.className = 'modal-backdrop';
    back.innerHTML = `
      <div class="modal">
        <h3>Confirm</h3>
        <p style="color:var(--text-dim);margin-bottom:20px;">${message}</p>
        <div style="display:flex;gap:8px;justify-content:flex-end;">
          <button class="btn btn-ghost" data-a="no">Cancel</button>
          <button class="btn btn-danger" data-a="yes">Confirm</button>
        </div>
      </div>`;
    document.body.appendChild(back);
    back.addEventListener('click', e => {
      const a = e.target.dataset.a;
      if (a === 'yes' || a === 'no') {
        back.remove();
        resolve(a === 'yes');
      }
      if (e.target === back) { back.remove(); resolve(false); }
    });
  });
}
