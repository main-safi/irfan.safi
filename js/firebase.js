// ================================
// Firebase SDK (v10+ Modular)
// ================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// ================================
// Firebase Config
// ================================

const firebaseConfig = {
  apiKey: "AIzaSyC6MoOd7Gm87mTrpDHk9sEVwTjhij-6yKE",
  authDomain: "irfansafi-portfolio.firebaseapp.com",
  projectId: "irfansafi-portfolio",
  storageBucket: "irfansafi-portfolio.firebasestorage.app",
  messagingSenderId: "62166407231",
  appId: "1:62166407231:web:426b35677255942913008a"
};

// ================================
// Initialize Firebase
// ================================

const app = initializeApp(firebaseConfig);

// Firestore
const db = getFirestore(app);

// Export for use in app.js
export { db };
