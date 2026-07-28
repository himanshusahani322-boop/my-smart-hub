
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyActA4-0tk4fn8b4-H3zjPZbEfI3-0rIDI",
  authDomain: "smart-project-hub-903af.firebaseapp.com",
  projectId: "smart-project-hub-903af",
  storageBucket: "smart-project-hub-903af.firebasestorage.app",
  messagingSenderId: "755680107289",
  appId: "1:755680107289:web:ef9b55675eecb9f83f4388",
  measurementId: "G-JXP60ZS7DN"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const analytics = getAnalytics(app);