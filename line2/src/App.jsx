import "./App.css";
import Line from "./components/Line";
import SignIn from "./components/SignIn";
import { auth } from "./firebase";
import { useAuthState } from "react-firebase-hooks/auth";

function App() {
  const [user, loading, error] = useAuthState(auth);

  if (loading) {
    return <div className="App">読み込み中…</div>;
  }

  if (error) {
    return <div className="App">エラーが発生しました</div>;
  }

  return <div className="App">{user ? <Line /> : <SignIn />}</div>;
}

export default App;