import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyAAjPMvzOX_gXUb4yrIC8e_Zwx8cs3V8qQ",
    authDomain: "groomgo-web.firebaseapp.com",
    projectId: "groomgo-web",
    storageBucket: "groomgo-web.firebasestorage.app",
    messagingSenderId: "82543661320",
    appId: "1:82543661320:web:9d9fc0a8c2d3ea377c1cbd"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export instances to use in other files
export const auth = getAuth(app);
export const db = getFirestore(app);
export const config = firebaseConfig;