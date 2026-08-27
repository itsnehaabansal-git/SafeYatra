import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../firebase";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    // Placeholder for email/password login
    alert("Email & Password login will be added later.");

  };

  const googleLogin = async () => {

    try {

      const result = await signInWithPopup(auth, provider);

      localStorage.setItem(
        "user",
        JSON.stringify(result.user)
      );

      navigate("/profile");

    } catch (error) {

      alert(error.message);

    }

  };

  return (

    <div className="login-container">

      <div className="login-box">

        <h2>Welcome Back 👋</h2>

        <form onSubmit={handleLogin}>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
          />

          <button
            type="submit"
            className="login-btn"
          >
            Login
          </button>

        </form>

        <div className="divider">
          <span>OR</span>
        </div>

        <button
          className="google-btn"
          onClick={googleLogin}
        >
          Continue with Google
        </button>

        <p className="login-link">
          Don't have an account? <span>Sign Up</span>
        </p>

      </div>

    </div>

  );

}

export default Login;