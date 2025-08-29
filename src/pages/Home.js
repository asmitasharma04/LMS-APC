//import React from "react";
//
//export default function Home() {
//  const user = JSON.parse(localStorage.getItem("user") || "null");
//  return (
//    <div style={{ padding: 24 }}>
//      <h1>Home</h1>
//      {user ? (
//        <>
//          <p>Hello, <b>{user.name}</b> 👋</p>
//          <p>Your role: <b>{user.role}</b></p>
//          <button onClick={() => { localStorage.removeItem("user"); window.location.href="/login"; }}>
//            Logout
//          </button>
//        </>
//      ) : (
//        <p>Please <a href="/login">login</a>.</p>
//      )}
//    </div>
//  );
//}

import React from "react";
import "./Home.css";
import { Link } from "react-router-dom";


export default function Home() {
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <div style={{ padding: 24 }}>
      <h1>Home</h1>
      {user ? (
        <>
          <p>Hello, <b>{user.name}</b> 👋</p>
          <p>Your role: <b>{user.role}</b></p>

          {/* Role-based dashboards */}
          {user.role === "ADMIN" ? (
            <Link to="/admin">Go to Admin Dashboard</Link>
          ) : (
            <Link to="/user">Go to User Dashboard</Link>
          )}

          <br /><br />
          <button onClick={handleLogout}>Logout</button>
        </>
      ) : (
        <p>Please <a href="/login">login</a>.</p>
      )}
    </div>
  );
}