// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAC1Rvm9PTXltvh8IXlcp1O3UtOPZC4d8U",
  authDomain: "certification-af230.firebaseapp.com",
  projectId: "certification-af230",
  storageBucket: "certification-af230.firebasestorage.app",
  messagingSenderId: "508739597460",
  appId: "1:508739597460:web:e87b0a2f997638dbaf7081"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);