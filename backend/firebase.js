


// backend/firebase.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyDuelRzCp8Siz4PQvpBvFm_jT6UCYMdu_w",
  authDomain: "smart-academic-platform.firebaseapp.com",
  projectId: "smart-academic-platform",
  storageBucket: "smart-academic-platform.firebasestorage.app",
  messagingSenderId: "663174481320",
  appId: "1:663174481320:web:e11ae955eedb9d63bf099d"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// ✅ LOGIN FUNCTION
window.loginUser = function (email, password) {
  signInWithEmailAndPassword(auth, email, password)
    .then(() => {
      alert("Login Successful ✅");
      window.location.href = "dashboard.html";
    })
    .catch((error) => {
      alert(error.message);
    });
};

