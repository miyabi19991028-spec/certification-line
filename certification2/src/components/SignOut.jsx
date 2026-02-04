import React from 'react'
import { signOut } from "firebase/auth";
import { auth } from "../firebase";

function SignOut() {
const handleSignOut = async () => {
  await signOut(auth);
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