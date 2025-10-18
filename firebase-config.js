// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional 
  const firebaseConfig = {
  apiKey: "AIzaSyCzsD5tw_THjK0NOSpyRws9tq0xAm-7eSQ",
  authDomain: "studio-7809937417-1a4b3.firebaseapp.com",
  projectId: "studio-7809937417-1a4b3",
  storageBucket: "studio-7809937417-1a4b3.firebasestorage.app",
  messagingSenderId: "777563711405",
  appId: "1:777563711405:web:96fb788c09e2e9bc3ae324"
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };