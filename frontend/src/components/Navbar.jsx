import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <h2 className="navbar-logo">Safoua Academy</h2>
      <ul className="navbar-menu">
        <li className="navbar-item">
          <Link to="/courses" className="navbar-link">Cours</Link>
        </li>
        <li className="navbar-item">
          <Link to="/teachers" className="navbar-link">Enseignants</Link>
        </li>
        <li className="navbar-item">
          <Link to="/community" className="navbar-link">Communauté</Link>
        </li>
        <li className="navbar-item">
          <Link to="/start" className="navbar-cta">Commencer</Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;