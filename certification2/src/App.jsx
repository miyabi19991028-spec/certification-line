import { useState,useEffect } from 'react'
import './App.css'
import SignIn from './components/SignIn'
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase";
import Line from './components/Line';

function App() {
  const [user,setUser] = useState(null);
  useEffect(() => {
    return onAuthStateChanged(auth,setUser);

  }),[];

  return user ? 
     <Line user={user} /> :<SignIn />;


 
  
}

export default App
