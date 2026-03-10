// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDmC0rb-CbHSAvtbwZHHKOWmVbt8CE4imI",
  authDomain: "weather-dashboard-299d4.firebaseapp.com",
  projectId: "weather-dashboard-299d4",
  storageBucket: "weather-dashboard-299d4.firebasestorage.app",
  messagingSenderId: "1030943097090",
  appId: "1:1030943097090:web:7c27ad25e1c750152f821b",
  measurementId: "G-SJ81M7LN06"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);