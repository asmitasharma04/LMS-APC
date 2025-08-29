//////import React from "react";
//////import { Link } from "react-router-dom";
//////import "./Navbar.css";
//////
//////export default function Navbar() {
//////  const user = JSON.parse(localStorage.getItem("user") || "null");
//////
//////  return (
//////    <nav style={{ padding: "12px", background: "#f4f4f4" }}>
//////      <Link to="/">Home</Link> |{" "}
//////      <Link to="/courses">Courses</Link> |{" "}
//////
//////      {user?.role === "ADMIN" && (
//////        <>
//////          <Link to="/admin/courses">Manage Courses</Link> |{" "}
//////          <Link to="/admin/new">Add Course</Link> |{" "}
//////        </>
//////      )}
//////
//////      {user?.role === "USER" && (
//////        <>
//////          <Link to="/user">My Dashboard</Link> |{" "}
//////        </>
//////      )}
//////
//////      {user ? (
//////        <button
//////          onClick={() => {
//////            localStorage.removeItem("user");
//////            window.location.href = "/login";
//////          }}
//////          style={{ marginLeft: "10px" }}
//////        >
//////          Logout
//////        </button>
//////      ) : (
//////        <Link to="/login">Login</Link>
//////      )}
//////    </nav>
//////  );
//////}
////
////
////
////// src/components/Navbar.js
////import React from 'react';
////import { Link } from 'react-router-dom';
////import './Navbar.css';
////
////export default function Navbar() {
////  const user = JSON.parse(localStorage.getItem('user') || 'null');
////
////  return (
////    <nav style={{ padding: '12px', background: '#f4f4f4' }}>
////      <Link to="/">Home</Link> |{' '}
////      <Link to="/courses">Courses</Link> |{' '}
////      {user?.role === 'ADMIN' ? (
////        <>
////          <Link to="/admin/courses">Manage Courses</Link> |{' '}
////          <Link to="/admin/new">Add Course</Link> |{' '}
////        </>
////      ) : user?.role === 'USER' ? (
////        <>
////          <Link to="/user">My Dashboard</Link> |{' '}
////        </>
////      ) : null}
////      {user ? (
////        <button
////          onClick={() => {
////            localStorage.removeItem('user');
////            window.location.href = '/login';
////          }}
////          style={{ marginLeft: '10px' }}
////        >
////          Logout
////        </button>
////      ) : (
////        <Link to="/login">Login</Link>
////      )}
////    </nav>
////  );
////}
//
//
//import React from 'react';
//import './Navbar.css';
//import { Link, useLocation } from 'react-router-dom';
//
//export default function Navbar() {
//  const location = useLocation();
//  const user = JSON.parse(localStorage.getItem('user') || 'null');
//
//  // Hide navbar on login and register pages
//  if (location.pathname === '/login' || location.pathname === '/register') {
//    return null;
//  }
//
//  return (
//    <nav>
//      <Link to="/">Home</Link> |{' '}
//      <Link to="/courses">Courses</Link> |{' '}
//      {user?.role === 'ADMIN' && (
//        <>
//          <Link to="/admin/courses">Manage Courses</Link> |{' '}
//          <Link to="/admin/new">Add Course</Link> |{' '}
//        </>
//      )}
//      {user?.role === 'USER' && (
//        <>
//          <Link to="/user">My Dashboard</Link> |{' '}
//        </>
//      )}
//      {user ? (
//        <button
//          onClick={() => {
//            localStorage.removeItem('user');
//            window.location.href = '/login';
//          }}
//        >
//          Logout
//        </button>
//      ) : (
//        <Link to="/login">Login</Link>
//      )}
//    </nav>
//  );
//}
import React from 'react';
import './Navbar.css';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  // Hide navbar on login and register pages
  if (location.pathname === '/login' || location.pathname === '/register') {
    return null;
  }

  return (
    <nav>
      <Link to="/">Home</Link> |{' '}
      <Link to="/courses">Courses</Link> |{' '}

      {/* Admin Navbar */}
      {user?.role === 'ADMIN' && (
        <>
          <Link to="/admin">Admin Dashboard</Link> |{' '}
          <Link to="/admin/courses">Manage Courses</Link> |{' '}
          <Link to="/admin/new">Add Course</Link> |{' '}
          <Link to="/admin/assessments">Manage Assessments</Link> |{' '}
        </>
      )}

      {/* User Navbar */}
      {user?.role === 'USER' && (
        <>
          <Link to="/user">My Dashboard</Link> |{' '}
          <Link to="/user/assessments">My Assessments</Link> |{' '}
        </>
      )}

      {/* Auth */}
      {user ? (
        <button
          onClick={() => {
            localStorage.removeItem('user');
            window.location.href = '/login';
          }}
        >
          Logout
        </button>
      ) : (
        <Link to="/login">Login</Link>
      )}
    </nav>
  );
}