import { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";



const Navbar = () => {
  const [lang, setLang] = useState("En");

  return (
    <nav className="navbar">
      <div className="navbar-rasm">
         <img src="https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRQHAVzpBJbvKpPFjicZeEQaF--bi7moNwXarFQTCDOGOUu23Tn" alt="" className="navbar-logo" />
      </div>

      <ul className="navbar-links">
        <li><Link to="/restaurants">Restaurants</Link></li>
        <li><Link to="/food-history">Food History</Link></li>
        <li><Link to="/about">About Our Service</Link></li>
        <li><Link to="/pricing">Pricing</Link></li>
      </ul>

      <div className="navbar-actions">
        <div className="navbar-lang">
          {["O'z", "Py", "En"].map((l) => (
            <button
              key={l}
              className={`lang-btn ${lang === l ? "active" : ""}`}
              onClick={() => setLang(l)}
            >
              {l}
            </button>
          ))}
        </div>

        <Link to="/login" className="btn btn-login">
          Login
        </Link>

        <Link to="/register" className="btn btn-register">
          Register
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;