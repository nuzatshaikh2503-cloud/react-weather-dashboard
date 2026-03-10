// Firebase setup for Firestore
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDmC0rb-CbHSAvtbwZHHKOWmVbt8CE4imI",
  authDomain: "weather-dashboard-299d4.firebaseapp.com",
  projectId: "weather-dashboard-299d4",
  storageBucket: "weather-dashboard-299d4.appspot.com",
  messagingSenderId: "1030943097090",
  appId: "1:1030943097090:web:7c27ad25e1c750152f821b"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);