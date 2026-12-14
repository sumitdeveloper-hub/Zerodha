import React, { useEffect, useState } from "react";
import axios from "axios";
import Dashboard from "./Dashboard";
import TopBar from "./TopBar";

const Home = () => {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  const API_URL =
    (typeof import.meta !== "undefined" && import.meta.env?.VITE_API_URL) ||
    process.env.REACT_APP_API_URL ||
    "https://zerodha-kou6.onrender.com";

  const FRONTEND_URL =
    (typeof import.meta !== "undefined" && import.meta.env?.VITE_FRONTEND_URL) ||
    process.env.REACT_APP_FRONTEND_URL ||
    "https://zerodha-eight-pi.vercel.app";

  useEffect(() => {
    axios
      .get(`${API_URL}/verify-user`, { withCredentials: true })
      .then((res) => {
        if (res.data.authenticated) {
          setUser(res.data.user);
          setLoading(false);
        } else {
          window.location.href = `${FRONTEND_URL}/login`;
        }
      })
      .catch(() => {
        window.location.href = `${FRONTEND_URL}/login`;
      });
  }, [API_URL, FRONTEND_URL]);

  if (loading) {
    return (
      <div style={{ textAlign: "center", marginTop: "20%" }}>
        <h5>Loading Kite Dashboard...</h5>
      </div>
    );
  }

  return (
    <>
      <TopBar user={user} />
      <Dashboard />
    </>
  );
};

export default Home;