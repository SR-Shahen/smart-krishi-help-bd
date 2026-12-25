
import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="navbar-brand">
        🌱 Smart Krishi Help BD
      </NavLink>

      <div className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/crops">Crop Information</NavLink>
        <NavLink to="/diseases">Crop Diseases</NavLink>
        <NavLink to="/location">Location</NavLink>
        <NavLink to="/ask-for-help">Ask for Help</NavLink>
        <NavLink to="/about">About Us</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
