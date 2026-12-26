import { auth } from '../lib/firebase.js';
import { renderCalendar } from '../features/calendar.js';

export function renderApp(root, user) {
  renderCalendar(root);
}
