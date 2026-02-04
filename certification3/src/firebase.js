// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD30gV3RmY0riOmQjSXued6jyPo4fjOUh4",
  authDomain: "certification2-a4283.firebaseapp.com",
  projectId: "certification2-a4283",
  storageBucket: "certification2-a4283.firebasestorage.app",
  messagingSenderId: "991707857028",
  appId: "1:991707857028:web:4fa2e26fea5e9bfe1082d1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);