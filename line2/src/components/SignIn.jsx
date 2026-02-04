import React from "react";
import firebase from "firebase/compat/app";
import { auth } from "../firebase";
import Button from "@mui/material/Button";

function SignIn() {
  const signInWithGoogle = async () => {
    const provider = new firebase.auth.GoogleAuthProvider();
    try {
      await auth.signInWithPopup(provider);
    } catch (error) {
      console.error("ログイン失敗:", error);
    }
  };

  return (
    <div className="signIn">
      <Button variant="contained" onClick={signInWithGoogle}>
        Googleでサインイン
      </Button>
    </div>
  );
}

export default SignIn;