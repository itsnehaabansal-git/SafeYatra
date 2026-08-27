import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

function AuthBanner() {

  const [user, setUser] = useState(null);

  useEffect(() => {

    const currentUser =
      JSON.parse(localStorage.getItem("user"));

    setUser(currentUser);

  }, []);

  return (

    <section className="auth-banner">

      <div>

        <h2>

          {user
            ? `Welcome back, ${user.displayName.split(" ")[0]} 👋`
            : "Welcome to SafeYatra"}

        </h2>

        <p>

          {user
            ? "Your account is ready. Continue your journey safely."
            : "Sign in to unlock AI assistance, emergency tools and personalized travel experience."}

        </p>

      </div>

      <div className="auth-buttons">

        {user ? (

          <Link to="/profile">

            <button className="profile-home-btn">

              👤 My Profile

            </button>

          </Link>

        ) : (

          <>

            <Link to="/login">

              <button className="login-home-btn">

                Login

              </button>

            </Link>

            <Link to="/signup">

              <button className="signup-home-btn">

                Sign Up

              </button>

            </Link>

          </>

        )}

      </div>

    </section>

  );

}

export default AuthBanner;