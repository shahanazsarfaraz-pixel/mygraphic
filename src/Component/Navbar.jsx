
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-primary navbar-dark sticky-top py-lg-0 px-lg-5">

      <Link to="/" className="navbar-brand ms-3 d-lg-none">
        MENU
      </Link>

      <button
        type="button"
        className="navbar-toggler me-3"
        data-bs-toggle="collapse"
        data-bs-target="#navbarCollapse"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="navbarCollapse">

        <div className="navbar-nav me-auto p-3 p-lg-0">
          <Link to="/" className="nav-item nav-link">Home</Link>
          <Link to="/about" className="nav-item nav-link">About Us</Link>
          <Link to="/service" className="nav-item nav-link">Services</Link>
          <Link to="/project" className="nav-item nav-link">Projects</Link>

          <div className="nav-item dropdown">
            <a href="#" className="nav-link dropdown-toggle" data-bs-toggle="dropdown">
              Pages
            </a>

            <div className="dropdown-menu border-0 rounded-0 rounded-bottom m-0">
              <Link to="/features" className="dropdown-item">Features</Link>
              <Link to="/team" className="dropdown-item">Our Team</Link>
              <Link to="/testimonial" className="dropdown-item">Testimonial</Link>
            </div>
          </div>

          <Link to="/contact" className="nav-item nav-link">Contact Us</Link>
        </div>

        <a
          href="https://htmlcodex.com/downloading/?item=2366"
          className="btn btn-sm btn-light rounded-pill py-2 px-4 d-none d-lg-block"
        >
          Buy Pro Version
        </a>

      </div>
    </nav>
  );
}

export default Navbar;
