import { Link, useLocation } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Navbar() {
  const location = useLocation();

  // Ocultar la navbar en Login y Register
  if (location.pathname === "/" || location.pathname === "/register") {
    return null;
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary px-3">
      <Link className="navbar-brand fw-bold" to="/dashboard">
        TransporteApp
      </Link>

      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="navbarNav">
        <ul className="navbar-nav ms-auto">
          <li className="nav-item">
            <Link className="nav-link" to="/dashboard">
              Dashboard
            </Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link" to="/viajes">
              Viajes
            </Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link" to="/choferes">
              Choferes
            </Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link" to="/perfil">
              Perfil
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
