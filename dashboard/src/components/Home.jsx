import React, { useEffect, useState } from "react";
import axios from "axios";
import Dashboard from "./Dashboard";
import TopBar from "./TopBar";

const Home = () => {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:3002/verify-user", { withCredentials: true })
      .then((res) => {
        if (res.data.authenticated) {
          setUser(res.data.user);
          setLoading(false);
        } else {
          // Apne Frontend app ka exact port check kar lena (e.g., 5173 ya 3000)
          window.location.href = "http://localhost:5173/login";
        }
      })
      .catch(() => {
        window.location.href = "http://localhost:5173/login";
      });
  }, []);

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