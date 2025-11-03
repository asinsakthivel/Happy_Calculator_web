import {useState} from "react";
import "./header.css";
import logo from "../photos/logo.jpg";
import { Link } from "react-router-dom";


const Header = () => {
  const [showLoginOptions, setShowLoginOptions] = useState(false);

  const toggleLoginOptions = () => {
    setShowLoginOptions((prev) => !prev);
  };
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-light">
        <div className="logo-title">
          <img src={logo} alt="Logo" width="40" height="40" />
          <h6>Happy Calculation</h6>
        </div>

        <div className="icon-bar">
          <Link to="/" className="icon-item">
            <i className="bi bi-house-door-fill fs-4" title="Home"></i>
            <span>Home</span>
          </Link>
          <Link to="/calculator" className="icon-item">
            <i className="bi bi-calculator fs-4" title="Calculator"></i>
            <span>Calc</span>
          </Link>
          <Link to="/receipt" className="icon-item">
            <i className="bi bi-receipt fs-4" title="Receipt"></i>
            <span>Receipt</span>
          </Link>
          <Link to="/tag" className="icon-item">
            <i className="bi bi-tag fs-4" title="Tag"></i>
            <span>Discount</span>
          </Link>
          <Link to="/currency" className="icon-item">
            <i className="bi bi-currency-dollar fs-4" title="Currency"></i>
            <span>Money</span>
          </Link>
          <Link to="/percentage" className="icon-item">
            <i className="bi bi-percent fs-4" title="Percent"></i>
            <span>Percent</span>
          </Link>
        </div>

        {/* Right side container */}
        <div className="right-section">
          <div className="input-group search-group">
            <input
              type="text"
              className="form-control"
              placeholder="Search"
              aria-label="Search"
            />
            <span className="input-group-text">
              <i className="bi bi-search fs-5"></i>
            </span>
          </div>
          <div
            className="ac-item text-decoration-none text-dark d-flex flex-column align-items-center position-relative"
            onClick={toggleLoginOptions}
            style={{ cursor: "pointer" }}
          >
            <i className="bi bi-person-circle fs-4 account-icon" title="Account"></i>
            <span>Login</span>

            {showLoginOptions && (
              <div className="login-dropdown position-absolute " >
                <Link to="/login/user" className="dropdown-item">User Login</Link>
                <Link to="/login/admin" className="dropdown-item">Admin Login</Link>
              </div>

            )}
          </div>
        </div>
      </nav>
    </>
  );
};

export default Header;
