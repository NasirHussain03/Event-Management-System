import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";

export default function Header() {
  const { user, logout } = useContext(AuthContext);
  const { items } = useContext(CartContext);
  const nav = useNavigate();
  const count = items.reduce((s, it) => s + Number(it.qty || 0), 0);
  return (
    <header className="header container">
      <div className="brand">
        <Link to="/">
          <strong>EventMgmt</strong>
        </Link>
      </div>
      <nav className="nav">
        <Link to="/">Products</Link>
        <Link to="/vendor">Vendor</Link>
        <Link to="/admin">Admin</Link>
      </nav>
      <div className="header-right">
        <input
          className="search"
          placeholder="Search products..."
          aria-label="Search"
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              const q = e.target.value.trim();
              if (q) nav(`/products?q=${encodeURIComponent(q)}`);
            }
          }}
        />
        <Link to="/cart" className="cart-link">
          Cart <span className="badge">{count}</span>
        </Link>
        {user ? (
          <>
            <span className="greet">Hi, {user.name}</span>
            <button
              className="btn"
              onClick={() => {
                logout();
                nav("/");
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <Link to="/login" className="login-link">
            Login
          </Link>
        )}
      </div>
    </header>
  );
}
