// ============================================================
// firebase/firebase-config.js
// Isi nilai di bawah ini dengan konfigurasi Firebase project kamu.
// Dapatkan dari: Firebase Console > Project Settings > Your apps
// ============================================================

const firebaseConfig = {
  apiKey: "AIzaSyAWbj4tfuGQ8jFCQ60I-PxIxGJ5U_lDFIA",
  authDomain: "db-roomora.firebaseapp.com",
  databaseURL: "https://db-roomora-default-rtdb.firebaseio.com",
  projectId: "db-roomora",
  storageBucket: "db-roomora.firebasestorage.app",
  messagingSenderId: "485585946211",
  appId: "1:485585946211:web:cd04c59f8aedf359af1a56"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Export global instances
const auth = firebase.auth();
const db   = firebase.database();
