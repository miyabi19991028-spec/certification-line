import { useState,useEffect } from 'react'
import './App.css'
import SignIn from './components/SignIn'
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase";
import SignOut from './components/SignOut';

export default function App() {
  const [user,setUser] = useState(null);

  useEffect(() => {
    return onAuthStateChanged(auth,setUser);
  },[]);


  return user ? (
    <div>

    <p>ログイン中 :{user.displayName}</p>
    <img src={user.photoURL} alt="" />
    <SignOut />
     
    </div>
  ):(
    <SignIn />
  );
}
