import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Menu = ({ user }) => {
  const [selectedMenu, setSelectedMenu] = useState(0);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  const API_URL =
    (typeof import.meta !== "undefined" && import.meta.env?.VITE_API_URL) ||
    process.env.REACT_APP_API_URL ||
    "https://zerodha-kou6.onrender.com";

  const FRONTEND_URL =
    (typeof import.meta !== "undefined" && import.meta.env?.VITE_FRONTEND_URL) ||
    process.env.REACT_APP_FRONTEND_URL ||
    "https://zerodha-eight-pi.vercel.app";

  const handleMenuClick = (index) => {
    setSelectedMenu(index);
  };

  const handleProfileClick = () => {
    setIsProfileDropdownOpen(!isProfileDropdownOpen);
  };

  // Logout Handler
  const handleLogout = async () => {
    try {
      await axios.post(
        `${API_URL}/logout`,
        {},
        { withCredentials: true } // Cookie clear karne ke liye zaroori
      );
      // Cookie delete hone ke baad wapas Frontend Login page par redirect karein
      window.location.href = `${FRONTEND_URL}/login`;
    } catch (err) {
      console.error("Logout error:", err);
      // Fallback: agar network error bhi ho toh login page par bhej dein
      window.location.href = `${FRONTEND_URL}/login`;
    }
  };

  const menuClass = "menu";
  const activeMenuClass = "menu selected";

  // Logged-in user ke initials nikalne ke liye (e.g., "sumitbjs" -> "SU")
  const initials = user?.username
    ? user.username.slice(0, 2).toUpperCase()
    : "ZU";

  return (
    <div className="menu-container">
      <img src="logo.png" alt="Kite Logo" style={{ width: "50px" }} />
      <div className="menus">
        <ul>
          <li>
            <Link style={{ textDecoration: "none" }} to="/" onClick={() => handleMenuClick(0)}>
              <p className={selectedMenu === 0 ? activeMenuClass : menuClass}>Dashboard</p>
            </Link>
          </li>
          <li>
            <Link style={{ textDecoration: "none" }} to="/orders" onClick={() => handleMenuClick(1)}>
              <p className={selectedMenu === 1 ? activeMenuClass : menuClass}>Orders</p>
            </Link>
          </li>
          <li>
            <Link style={{ textDecoration: "none" }} to="/holdings" onClick={() => handleMenuClick(2)}>
              <p className={selectedMenu === 2 ? activeMenuClass : menuClass}>Holdings</p>
            </Link>
          </li>
          <li>
            <Link style={{ textDecoration: "none" }} to="/positions" onClick={() => handleMenuClick(3)}>
              <p className={selectedMenu === 3 ? activeMenuClass : menuClass}>Positions</p>
            </Link>
          </li>
          <li>
            <Link style={{ textDecoration: "none" }} to="/funds" onClick={() => handleMenuClick(4)}>
              <p className={selectedMenu === 4 ? activeMenuClass : menuClass}>Funds</p>
            </Link>
          </li>
          <li>
            <Link style={{ textDecoration: "none" }} to="/apps" onClick={() => handleMenuClick(5)}>
              <p className={selectedMenu === 5 ? activeMenuClass : menuClass}>Apps</p>
            </Link>
          </li>
        </ul>

        <hr />

        {/* Profile Section + Logout Dropdown */}
        <div className="profile" onClick={handleProfileClick} style={{ position: "relative", cursor: "pointer" }}>
          <div className="avatar">{initials}</div>
          <p className="username">{user?.username || "USERID"}</p>

          {isProfileDropdownOpen && (
            <div
              style={{
                position: "absolute",
                top: "45px",
                right: "0",
                backgroundColor: "#ffffff",
                border: "1px solid #e0e0e0",
                borderRadius: "6px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                padding: "10px 14px",
                minWidth: "150px",
                zIndex: 1000,
              }}
            >
              <p style={{ margin: "0 0 8px 0", fontSize: "0.85rem", color: "#666", borderBottom: "1px solid #eee", paddingBottom: "6px" }}>
                Signed in as <strong>{user?.username}</strong>
              </p>
              <button
                onClick={handleLogout}
                style={{
                  width: "100%",
                  padding: "6px 10px",
                  backgroundColor: "#df514c",
                  color: "#fff",
                  border: "none",
                  borderRadius: "4px",
                  fontSize: "0.85rem",
                  cursor: "pointer",
                }}
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Menu;