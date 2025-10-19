import { NavLink } from "react-router-dom";
import { clp } from "../utils/format";
import { useCart } from "../context/CartContext";
import { useUser } from "../context/UserContext";

const Navbar = () => {
  const { total } = useCart();
  const { token, logout } = useUser();

  const safeTotal = isNaN(total) ? 0 : total;

  const linkClass = ({ isActive }) =>
    "btn btn-outline-light" + (isActive ? " fw-bold" : "");

  const handleLogout = () => {
    logout();
  };

  return (
    <nav className="navbar navbar-expand-lg bg-dark navbar-dark">
      <div className="container">
        <NavLink to="/" className="navbar-brand d-flex align-items-center gap-2">
          <span role="img" aria-label="pizza">🍕</span>
          <strong>Pizzería Mamma Mía</strong>
        </NavLink>

        <div className="ms-auto d-flex gap-2">
          <NavLink to="/" className={linkClass} end>
            🍕 Home
          </NavLink>

          {token ? (
            <>
              <NavLink to="/profile" className={linkClass}>
                👤 Profile
              </NavLink>
              <button className="btn btn-outline-light" onClick={handleLogout}>
                🔒 Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={linkClass}>
                🔐 Login
              </NavLink>
              <NavLink to="/register" className={linkClass}>
                🔐 Register
              </NavLink>
            </>
          )}
          <NavLink to="/cart" className="btn btn-success">
            🛒 Total: ${clp(safeTotal)}
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;