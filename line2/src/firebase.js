import firebase from "firebase/compat/app";
import "firebase/compat/auth";
import "firebase/compat/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDT_QRdtH4ay3wuaVaboiIlsNtQLZffueA",
  authDomain: "line-clone-72793.firebaseapp.com",
  projectId: "line-clone-72793",
  storageBucket: "line-clone-72793.appspot.com",
  messagingSenderId: "344650339675",
  appId: "1:344650339675:web:443e33d6b9b70af692367e",
};

firebase.initializeApp(firebaseConfig);

const db = firebase.firestore();
const auth = firebase.auth();

export { db, auth };