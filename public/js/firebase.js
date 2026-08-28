// Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.17.1/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.17.1/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyBSSRXa3F0p_Dj6Ywt9hwspzX6dFWGYXYk",
    authDomain: "proyectofinalspa.firebaseapp.com",
    projectId: "proyectofinalspa",
    storageBucket: "proyectofinalspa.firebasestorage.app",
    messagingSenderId: "589845089056",
    appId: "1:589845089056:web:c9d2a525f805dbe1d5a545",
    measurementId: "G-11PSS79MM4"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);