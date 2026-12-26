export const firebaseConfig = {
  apiKey: "AIzaSyAfaahiYJ4SZ3ffUEd-RgAfOWTiLsXh2qE",
  authDomain: "todo-tracker-69db1.firebaseapp.com",
  projectId: "todo-tracker-69db1",
  storageBucket: "todo-tracker-69db1.firebasestorage.app",
  messagingSenderId: "200031883510",
  appId: "1:200031883510:web:010f7ee01ecbd82dc05cd7",
  measurementId: "G-B2DBM7EY8T"
};

if (!window.firebase) throw new Error('Firebase CDN scripts must load before app modules.');
const app = window.firebase.apps.length ? window.firebase.app() : window.firebase.initializeApp(firebaseConfig);
export const auth = window.firebase.auth();
export const db = window.firebase.firestore();
