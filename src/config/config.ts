// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAA1nlpzlMyUuqpbvrI_th8FaieV_yiBNo",
  authDomain: "nucleo3-afb7b.firebaseapp.com",
  databaseURL: "https://nucleo3-afb7b-default-rtdb.firebaseio.com",
  projectId: "nucleo3-afb7b",
  storageBucket: "nucleo3-afb7b.firebasestorage.app",
  messagingSenderId: "873238506758",
  appId: "1:873238506758:web:3fb4bdac39296547150287",
  measurementId: "G-YESPFLRSVK"
};


const app = initializeApp(firebaseConfig);
export const db = getDatabase(app)
export const auth = getAuth(app)
