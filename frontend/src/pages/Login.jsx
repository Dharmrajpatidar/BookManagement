// Login page
import axios from "../api/axios";

export default function Login({ onLogin }) {
    console.log("Login component rendered");
  const handleLogin = async () => {
    await axios.post("/login?username=admin&password=admin");
    onLogin();
  };

  return <button onClick={handleLogin}>Login</button>;
}
