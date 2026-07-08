import { TiShoppingCart } from "react-icons/ti";
import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShopContext } from "../store/ShopContext";

function Header() {
  const [selectedTab, setSelectedTab] = useState("Home");
  const { getTotalCartItems } = useContext(ShopContext);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const isAdmin = localStorage.getItem("role") === "admin";

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <header className="text-bg-dark fixed-top shadow">
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container-fluid">
          {/* BRAND */}
          <Link to="/" className="navbar-brand fw-bold">
            MyShop
          </Link>

          {/* TOGGLE */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div
            className="collapse navbar-collapse justify-content-between"
            id="navbarNav"
          >
            {/* LEFT LINKS */}
            <ul className="navbar-nav">
              {["Home", "Men", "Women", "Kids"].map((tab) => (
                <li
                  key={tab}
                  className="nav-item"
                  onClick={() => setSelectedTab(tab)}
                >
                  <Link
                    to={
                      tab === "Home"
                        ? "/"
                        : tab === "Men"
                        ? "/mens"
                        : tab === "Women"
                        ? "/womens"
                        : "/kids"
                    }
                    className={`nav-link text-${
                      selectedTab === tab ? "secondary" : "white"
                    }`}
                  >
                    {tab}
                  </Link>
                </li>
              ))}
            </ul>

            {/* RIGHT SIDE */}
            <div className="d-flex align-items-center">
              {!token ? (
                <>
                  <Link to="/login">
                    <button className="btn btn-outline-light me-2">Login</button>
                  </Link>
                  <Link to="/register">
                    <button className="btn btn-warning me-3">Register</button>
                  </Link>
                </>
              ) : (
                <>
                  {isAdmin && (
                    <Link to="/admin" className="btn btn-primary me-3">
                      Admin
                    </Link>
                  )}
                  <button
                    className="btn btn-danger me-3"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </>
              )}

              <Link to="/cart" className="position-relative">
                <TiShoppingCart size={32} color="white" />
                {getTotalCartItems() > 0 && (
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                    {getTotalCartItems()}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Header;
