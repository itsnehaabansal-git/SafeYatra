import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";

function Profile() {

  const [user, setUser] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {

    const currentUser = JSON.parse(localStorage.getItem("user"));

    if (!currentUser) {

      navigate("/login");

    } else {

      setUser(currentUser);

    }

  }, [navigate]);



  const logout = async () => {

    await signOut(auth);

    localStorage.removeItem("user");

    navigate("/login");

  };



  if (!user) return null;

  return (

    <div className="profile-page">

      <div className="profile-card">

        <img
          src={user.photoURL}
          alt="Profile"
        />

        <h2>{user.displayName}</h2>

        <p>
           {user.email}
        </p>

        <p>
           SafeYatra User
        </p>

        <p>
           Logged in with Google
        </p>

        <button
          className="logout-btn"
          onClick={logout}
        >
          Logout
        </button>

      </div>

    </div>

  );

}

export default Profile;