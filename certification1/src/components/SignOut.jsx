import React from 'react'
import { auth } from "../firebase";
import  { signOut } from "firebase/auth";
function SignOut() {

    const handleSignOut = async () => {
        await signOut (auth);

    }

  return (
    <div>
        <button onClick={handleSignOut}>
            ログアウト
        </button>
    </div>
  )
}

export default SignOut
