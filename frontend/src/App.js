import React, { useState } from "react";
import "./index.css";
import forestVideo from './assets/forest.mp4';

function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isLogin, setIsLogin] = useState(true); 

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = isLogin ? "/api/login" : "/api/signup";

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      setMessage(data.message || data.error);
    } catch (err) {
      setMessage("Server error, try again!");
    }
  };

  return (
    <div className="login-overlay">
      <video className="video-bg" autoPlay loop muted>
        <source src={forestVideo} type="video/mp4" />
      </video>

      <h1>Welcome to Eduify 🌿</h1>
      <p>Relax, enjoy your learning, and start your studies with peace.</p>

      <form onSubmit={handleSubmit} style={{ marginTop: "30px" }}>
        <input
          className="input"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          className="input"
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ marginTop: "10px" }}
        />
        <button className="login-btn" type="submit" style={{ marginTop: "20px" }}>
          {isLogin ? "Login" : "Signup"}
        </button>
      </form>

      <p
        onClick={() => { setIsLogin(!isLogin); setMessage(""); }}
        style={{ marginTop: "20px", cursor: "pointer", color: "#c7cfd6" }}
      >
        {isLogin ? "Don't have an account? Signup" : "Already have an account? Login"}
      </p>

      {message && <p style={{ marginTop: "15px", color: "#000000ff" }}>{message}</p>}
    </div>
  );
}

export default App;
