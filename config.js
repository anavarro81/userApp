import { initializeApp } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-app.js";
import {
  getFirestore,
} from "https://www.gstatic.com/firebasejs/12.12.1/firebase-firestore.js";

const firebaseConfig = {
 apiKey: "AIzaSyAKux4zBmYxrpUQq9mzQGrbQuQquTiBMPY",
 authDomain: "userdata-8e6ff.firebaseapp.com",
 projectId: "userdata-8e6ff",
 storageBucket: "userdata-8e6ff.firebasestorage.app",
 messagingSenderId: "359754154316",
 appId: "1:359754154316:web:7bc8593f86ed644c8c4fe9"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };