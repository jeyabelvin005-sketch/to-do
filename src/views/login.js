import { auth, db } from '../lib/firebase.js';

export function renderLogin(root) {
  root.innerHTML = `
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
    </div>`;
  const body = root.querySelector('#auth-body');
  const tabs = root.querySelectorAll('.auth-tabs button');
  tabs.forEach(t => t.addEventListener('click', () => {
    tabs.forEach(x => x.classList.remove('active'));
    t.classList.add('active');
    t.dataset.tab === 'login' ? showLogin(body) : showSignup(body);
  }));
  showLogin(body);
}

function showLogin(body) {
  body.innerHTML = `
    <form class="auth-form" id="loginForm">
      <div class="auth-error" id="loginError"></div>
      <input class="input" type="email" id="loginEmail" placeholder="Email" required autocomplete="email">
      <input class="input" type="password" id="loginPassword" placeholder="Password" required minlength="6" autocomplete="current-password">
      <a href="#" class="auth-link" id="forgotLink">Forgot password?</a>
      <button class="btn btn-primary" type="submit" id="loginBtn">Login</button>
    </form>`;
  const form = body.querySelector('#loginForm');
  const err = body.querySelector('#loginError');
  const btn = body.querySelector('#loginBtn');
  form.addEventListener('submit', async e => {
    e.preventDefault();
    err.textContent = ''; err.style.color = '';
    btn.disabled = true; btn.textContent = 'Signing in...';
    try {
      await auth.signInWithEmailAndPassword(
        body.querySelector('#loginEmail').value.trim(),
        body.querySelector('#loginPassword').value
      );
    } catch (ex) {
      err.textContent = friendly(ex.code);
      btn.disabled = false; btn.textContent = 'Login';
    }
  });
  body.querySelector('#forgotLink').addEventListener('click', async e => {
    e.preventDefault();
    const email = body.querySelector('#loginEmail').value.trim();
    if (!email) { err.textContent = 'Enter your email first.'; return; }
    try {
      await auth.sendPasswordResetEmail(email);
      err.style.color = 'var(--success)';
      err.textContent = 'Reset link sent to your email.';
    } catch (ex) { err.textContent = friendly(ex.code); }
  });
}

function showSignup(body) {
  body.innerHTML = `
    <form class="auth-form" id="signupForm">
      <div class="auth-error" id="signupError"></div>
      <input class="input" type="text" id="signupName" placeholder="Display name" required minlength="2" maxlength="20" autocomplete="off">
      <input class="input" type="email" id="signupEmail" placeholder="Email" required autocomplete="email">
      <input class="input" type="password" id="signupPassword" placeholder="Password (min 6)" required minlength="6" autocomplete="new-password">
      <input class="input" type="password" id="signupConfirm" placeholder="Confirm password" required minlength="6" autocomplete="new-password">
      <button class="btn btn-primary" type="submit" id="signupBtn">Create account</button>
    </form>`;
  const form = body.querySelector('#signupForm');
  const err = body.querySelector('#signupError');
  const btn = body.querySelector('#signupBtn');
  form.addEventListener('submit', async e => {
    e.preventDefault();
    err.textContent = '';
    const name = body.querySelector('#signupName').value.trim();
    const email = body.querySelector('#signupEmail').value.trim();
    const pwd = body.querySelector('#signupPassword').value;
    const conf = body.querySelector('#signupConfirm').value;
    if (!/^[a-zA-Z0-9_ ]+$/.test(name)) { err.textContent = 'Use letters, numbers, spaces, underscore only.'; return; }
    if (pwd !== conf) { err.textContent = 'Passwords do not match.'; return; }
    btn.disabled = true; btn.textContent = 'Creating...';
    try {
      const cred = await auth.createUserWithEmailAndPassword(email, pwd);
      await db.collection('users').doc(cred.user.uid).set({
        email, displayName: name, createdAt: Date.now(), updatedAt: Date.now()
      }, { merge: true });
    } catch (ex) {
      err.textContent = friendly(ex.code);
      btn.disabled = false; btn.textContent = 'Create account';
    }
  });
}

function friendly(code) {
  const map = {
    'auth/invalid-email': 'Invalid email.',
    'auth/user-not-found': 'No account with that email.',
    'auth/wrong-password': 'Wrong password.',
    'auth/invalid-credential': 'Invalid email or password.',
    'auth/email-already-in-use': 'Email already registered.',
    'auth/weak-password': 'Password too short.',
    'auth/too-many-requests': 'Too many attempts. Try later.',
    'auth/network-request-failed': 'Network error.'
  };
  return map[code] || 'Something went wrong.';
}
