import { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db, auth } from "../firebase";
import { Button, Input } from "@mui/material";
import SendIcon from "@mui/icons-material/Send";

function SendMessage({ scroll }) {
  const [message, setMessage] = useState("");

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    const { uid, photoURL } = auth.currentUser;

    await addDoc(collection(db, "messages"), {
      text: message,
      photoURL,
      uid,
      createdAt: serverTimestamp(),
    });

    setMessage("");
    scroll.current.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <form onSubmit={sendMessage}>
      <div className="sendMsg">
        <Input
          placeholder="メッセージを入力"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          style={{ width: "78%" }}
        />
        <Button type="submit">
          <SendIcon style={{ color: "#7AC2FF" }} />
        </Button>
      </div>
    </form>
  );
}

export default SendMessage;