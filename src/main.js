import './styles/base.css';
import './styles/layout.css';
import './styles/components.css';
import './styles/pages.css';
import { auth } from './lib/firebase.js';
import { renderLogin } from './views/login.js';
import { renderApp } from './views/app.js';

const root = document.getElementById('app');
auth.onAuthStateChanged(user => {
  if (user) renderApp(root, user);
  else renderLogin(root);
});
