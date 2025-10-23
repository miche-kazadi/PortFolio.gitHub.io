import { NavLink } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Nav() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
      <div className="container">
        <NavLink to="/" className="navbar-brand fw-bold fs-2 text-primary">
          my portfolio
        </NavLink>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active fw-semibold" : ""} text-success`
                }
              >
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active fw-semibold" : ""} text-warning`
                }
              >
                About me
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                to="/project"
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active fw-semibold" : ""}text-info`
                }
              >
                Projects
              </NavLink>
            </li>
              <li className="nav-item">
              <NavLink
                to="/connect"
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active fw-semibold" : ""}text-info`
                }
              >
                Contact me
              </NavLink>
            </li>
            
          </ul>
        </div>
      </div>
    </nav>
  );
}
