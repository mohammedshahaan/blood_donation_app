// src/components/NavBar.js
import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function NavBar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav>
      <div style={{ maxWidth: 900, margin: "0 auto", display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ flex: 1 }}>
          <Link to="/" style={{ fontWeight: 800, fontSize: 18, color: "white" }}>LifeLink</Link>
        </div>

        <div>
          <Link to="/search">Search Donors</Link>
          <Link to="/requests" style={{ marginLeft: 8 }}>Requests</Link>

          {token ? (
            <>
              <Link to="/add-donor" style={{ marginLeft: 8 }}>Add Donor</Link>
              <Link to="/create-request" style={{ marginLeft: 8 }}>Create Request</Link>
              <button onClick={logout} style={{ marginLeft: 12, padding: "6px 10px", borderRadius: 6 }}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/register" style={{ marginLeft: 8 }}>Register</Link>
              <Link to="/login" style={{ marginLeft: 8 }}>Login</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
