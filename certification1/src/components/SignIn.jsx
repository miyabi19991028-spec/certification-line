import React from 'react'
import { auth } from "../firebase";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";


function SignIn() {

    const signWithGoogle = async () => {
        const provider =new GoogleAuthProvider();
        await signInWithPopup(auth,provider);
    }
  return (
    <div>
        <button  onClick={signWithGoogle}>
            Googleでログイン
        </button>
    </div>
  )
}

export default SignIn