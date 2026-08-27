import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  createUserWithEmailAndPassword,
  signInWithPopup,
  updateProfile,
} from "firebase/auth";

import { auth, provider } from "../firebase";
import Navbar from "../components/Navbar";

function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();

    if (!name || !email || !password || !confirmPassword) {
      alert("Please fill all fields.");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters.");
      return;
    }

    try {
      const userCredential =
        await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );

      await updateProfile(userCredential.user, {
        displayName: name,
      });

      const updatedUser = {
        ...userCredential.user,
        displayName: name,
      };

      localStorage.setItem(
        "user",
        JSON.stringify(updatedUser)
      );

      alert("Account created successfully!");

      navigate("/profile");

    } catch (error) {
      alert(error.message);
    }
  };

  const googleSignup = async () => {
    try {

      const result = await signInWithPopup(
        auth,
        provider
      );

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
    <>
      <Navbar />

      <div className="login-container">

        <div className="login-box">

          <h2>Create Your SafeYatra Account 🚀</h2>

          <form onSubmit={handleSignup}>

            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
            />

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
            />

            <input
              type={
                showPassword
                  ? "text"
                  : "password"
              }
              placeholder="Create Password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
            />

            <input
              type={
                showPassword
                  ? "text"
                  : "password"
              }
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) =>
                setConfirmPassword(
                  e.target.value
                )
              }
            />

            <p
              className="show-password"
              onClick={() =>
                setShowPassword(
                  !showPassword
                )
              }
            >
              {showPassword
                ? "🙈 Hide Password"
                : "👁 Show Password"}
            </p>

            <button
              type="submit"
              className="login-btn"
            >
              Create Account
            </button>

          </form>

          <div className="divider">
            <span>OR</span>
          </div>

          <button
            className="google-btn"
            onClick={googleSignup}
          >
            Continue with Google
          </button>

          <p className="login-link">

            Already have an account?

            <Link to="/login">
              <span> Login</span>
            </Link>

          </p>

        </div>

      </div>
    </>
  );
}

export default Signup;