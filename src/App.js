//import React from "react";
//import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
//import Login from "./pages/Login";
//import Register from "./pages/Register";
//import Home from "./pages/Home";
//import "./index.css";
//
//export default function App() {
//  return (
//    <BrowserRouter>
//      <Routes>
//        <Route path="/" element={<Navigate to="/login" replace />} />
//        <Route path="/login" element={<Login/>} />
//        <Route path="/register" element={<Register/>} />
//        <Route path="/home" element={<Home/>} />
//      </Routes>
//    </BrowserRouter>
//  );
//}
///////2///////////////////////////////////////////////
//import React from "react";
//import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
//import Home from "./pages/Home"; // from step 1
//import CoursesList from "./pages/courses/CoursesList";
//import CourseDetails from "./pages/courses/CourseDetails";
//import AdminCourses from "./pages/courses/AdminCourses";
//import AdminCourseForm from "./pages/courses/AdminCourseForm.js";
//
//import Login from "./pages/Login";
//import Register from "./pages/Register";
//
//export default function App() {
//  return (
//    <BrowserRouter>
//      <Routes>
//        <Route path="/" element={<Navigate to="/courses" replace />} />
//        <Route path="/login" element={<Login/>} />
//        <Route path="/register" element={<Register/>} />
//
//        {/* user-facing */}
//        <Route path="/courses" element={<CoursesList/>} />
//        <Route path="/courses/:id" element={<CourseDetails/>} />
//
//        {/* admin */}
//        <Route path="/admin/courses" element={<AdminCourses/>} />
//        <Route path="/admin/courses/new" element={<AdminCourseForm/>} />
//        <Route path="/admin/courses/:id/edit" element={<AdminCourseForm/>} />
//
//        <Route path="/home" element={<Home/>} />
//      </Routes>
//    </BrowserRouter>
//  );
//}










//======================3============================
//import React from "react";
//import { BrowserRouter, Routes, Route } from "react-router-dom";
//
//import Home from "./pages/Home";
//import Login from "./pages/Login";
//import Register from "./pages/Register";
//import CoursesList from "./pages/courses/CoursesList";
//import CourseDetails from "./pages/courses/CourseDetails";
//import AdminCourses from "./pages/courses/AdminCourses";
//import AdminCourseForm from "./pages/courses/AdminCourseForm.js";
//import Navbar from "./components/Navbar";
//
//function UserDashboard() {
//  return (
//    <div style={{ padding: 24 }}>
//      <h2>User Dashboard</h2>
//      <p>Welcome to your personalized dashboard!</p>
//    </div>
//  );
//}
//
//function AdminDashboard() {
//  return (
//    <div style={{ padding: 24 }}>
//      <h2>Admin Dashboard</h2>
//      <p>Manage courses and users here.</p>
//    </div>
//  );
//}
//
//export default function App() {
//  return (
//    <BrowserRouter>
//      <Navbar />
//      <Routes>
//        <Route path="/" element={<Home />} />
//        <Route path="/login" element={<Login />} />
//         <Route path="/register" element={<Register/>} />
//
//        {/* Shared pages */}
//        <Route path="/courses" element={<CoursesList />} />
//        <Route path="/courses/:id" element={<CourseDetails />} />
//
//        {/* Admin pages */}
//        <Route path="/admin" element={<AdminDashboard />} />
//        <Route path="/admin/courses" element={<AdminCourses />} />
//        <Route path="/admin/new" element={<AdminCourseForm />} />
//
//        {/* User pages */}
//        <Route path="/user" element={<UserDashboard />} />
//      </Routes>
//    </BrowserRouter>
//  );
//}



// src/App.js
//import React from 'react';
//import { BrowserRouter, Routes, Route } from 'react-router-dom';
//import Home from './pages/Home';
//import Login from './pages/Login';
//import Register from './pages/Register';
//import CoursesList from './pages/courses/CoursesList';
//import CourseDetails from './pages/courses/CourseDetails';
//import AdminCourses from './pages/courses/AdminCourses';
//import AdminCourseForm from './pages/courses/AdminCourseForm';
//import Navbar from './components/Navbar';
//import ProtectedRoute from './components/ProtectedRoute';
//
//function UserDashboard() {
//  return (
//    <div style={{ padding: 24 }}>
//      <h2>User Dashboard</h2>
//      <p>Welcome to your personalized dashboard!</p>
//    </div>
//  );
//}
//
//function AdminDashboard() {
//  return (
//    <div style={{ padding: 24 }}>
//      <h2>Admin Dashboard</h2>
//      <p>Manage courses and users here.</p>
//    </div>
//  );
//}
//
//export default function App() {
//  return (
//    <BrowserRouter>
//      <Navbar />
//      <Routes>
//        <Route path="/" element={<Home />} />
//        <Route path="/login" element={<Login />} />
//        <Route path="/register" element={<Register />} />
//
//        {/* Shared pages */}
//        <Route path="/courses" element={<CoursesList />} />
//        <Route path="/courses/:id" element={<CourseDetails />} />
//
//        {/* Admin pages */}
//        <Route
//          path="/admin"
//          element={
//            <ProtectedRoute allowedRoles={['ADMIN']}>
//              <AdminDashboard />
//            </ProtectedRoute>
//          }
//        />
//        <Route
//          path="/admin/courses"
//          element={
//            <ProtectedRoute allowedRoles={['ADMIN']}>
//              <AdminCourses />
//            </ProtectedRoute>
//          }
//        />
//        <Route
//          path="/admin/new"
//          element={
//            <ProtectedRoute allowedRoles={['ADMIN']}>
//              <AdminCourseForm />
//            </ProtectedRoute>
//          }
//        />
//
//        {/* User pages */}
//        <Route
//          path="/user"
//          element={
//            <ProtectedRoute allowedRoles={['USER']}>
//              <UserDashboard />
//            </ProtectedRoute>
//          }
//        />
//      </Routes>
//    </BrowserRouter>
//  );
//}



// src/App.js
//import React from 'react';
//import { BrowserRouter, Routes, Route } from 'react-router-dom';
//import Home from './pages/Home';
//import Login from './pages/Login';
//import Register from './pages/Register';
//import CoursesList from './pages/courses/CoursesList';
//import CourseDetails from './pages/courses/CourseDetails';
//import AdminCourses from './pages/courses/AdminCourses';
//import AdminCourseForm from './pages/courses/AdminCourseForm';
//import Navbar from './components/Navbar';
//import ProtectedRoute from './components/ProtectedRoute';
//
//function UserDashboard() {
//  return (
//    <div style={{ padding: 24 }}>
//      <h2>User Dashboard</h2>
//      <p>Welcome to your personalized dashboard!</p>
//    </div>
//  );
//}
//
//function AdminDashboard() {
//  return (
//    <div style={{ padding: 24 }}>
//      <h2>Admin Dashboard</h2>
//      <p>Manage courses and users here.</p>
//    </div>
//  );
//}
//
//export default function App() {
//  return (
//    <BrowserRouter>
//      <Navbar />
//      <Routes>
//        <Route path="/" element={<Home />} />
//        <Route path="/login" element={<Login />} />
//        <Route path="/register" element={<Register />} />
//
//        {/* Shared pages */}
//        <Route path="/courses" element={<CoursesList />} />
//        <Route path="/courses/:id" element={<CourseDetails />} />
//
//        {/* Admin pages */}
//        <Route
//          path="/admin"
//          element={
//            <ProtectedRoute allowedRoles={['ADMIN']}>
//              <AdminDashboard />
//            </ProtectedRoute>
//          }
//        />
//        <Route
//          path="/admin/courses"
//          element={
//            <ProtectedRoute allowedRoles={['ADMIN']}>
//              <AdminCourses />
//            </ProtectedRoute>
//          }
//        />
//        <Route
//          path="/admin/new"
//          element={
//            <ProtectedRoute allowedRoles={['ADMIN']}>
//              <AdminCourseForm />
//            </ProtectedRoute>
//          }
//        />
//
//        {/* User pages */}
//        <Route
//          path="/user"
//          element={
//            <ProtectedRoute allowedRoles={['USER']}>
//              <UserDashboard />
//            </ProtectedRoute>
//          }
//        />
//      </Routes>
//    </BrowserRouter>
//  );
//}
//


//import React from 'react';
//import { BrowserRouter, Routes, Route } from 'react-router-dom';
//import Home from './pages/Home';
//import Login from './pages/Login';
//import Register from './pages/Register';
//import CoursesList from './pages/courses/CoursesList';
//import CourseDetails from './pages/courses/CourseDetails';
//import AdminCourses from './pages/courses/AdminCourses';
//import AdminCourseForm from './pages/courses/AdminCourseForm';
//import Navbar from './components/Navbar';
//import ProtectedRoute from './components/ProtectedRoute';
//import AdminAssessments from './pages/assessments/AdminAssessments';
//import ManageQuestions from './pages/assessments/ManageQuestions';
//import TakeAssessment from './pages/assessments/TakeAssessment';
//
//function UserDashboard() {
//  return (
//    <div style={{ padding: 24 }}>
//      <h2>User Dashboard</h2>
//      <p>Welcome to your personalized dashboard!</p>
//    </div>
//  );
//}
//
//function AdminDashboard() {
//  return (
//    <div style={{ padding: 24 }}>
//      <h2>Admin Dashboard</h2>
//      <p>Manage courses and users here.</p>
//    </div>
//  );
//}
//
//export default function App() {
//  return (
//    <BrowserRouter>
//      <Navbar />
//      <Routes>
//        {/* Public Pages */}
//        <Route path="/" element={<Home />} />
//        <Route path="/login" element={<Login />} />
//        <Route path="/register" element={<Register />} />
//        <Route path="/courses" element={<CoursesList />} />
//        <Route path="/courses/:id" element={<CourseDetails />} />
//
//        {/* Admin-Only Routes */}
//        <Route
//          path="/admin"
//          element={
//            <ProtectedRoute allowedRoles={['ADMIN']}>
//              <AdminDashboard />
//            </ProtectedRoute>
//          }
//        />
//        <Route
//          path="/admin/courses"
//          element={
//            <ProtectedRoute allowedRoles={['ADMIN']}>
//              <AdminCourses />
//            </ProtectedRoute>
//          }
//        />
//        <Route
//          path="/admin/new"
//          element={
//            <ProtectedRoute allowedRoles={['ADMIN']}>
//              <AdminCourseForm />
//            </ProtectedRoute>
//          }
//        />
//        <Route
//          path="/admin/courses/:courseId/assessments"
//          element={
//            <ProtectedRoute allowedRoles={['ADMIN']}>
//              <AdminAssessments />
//            </ProtectedRoute>
//          }
//        />
//        <Route
//          path="/admin/assessments/:assessmentId/questions"
//          element={
//            <ProtectedRoute allowedRoles={['ADMIN']}>
//              <ManageQuestions />
//            </ProtectedRoute>
//          }
//        />
//
//        {/* User-Only Routes */}
//        <Route
//          path="/user"
//          element={
//            <ProtectedRoute allowedRoles={['USER']}>
//              <UserDashboard />
//            </ProtectedRoute>
//          }
//        />
//        <Route
//          path="/assessments/:assessmentId/take"
//          element={
//            <ProtectedRoute allowedRoles={['USER']}>
//              <TakeAssessment />
//            </ProtectedRoute>
//          }
//        />
//      </Routes>
//    </BrowserRouter>
//  );
//}
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import CoursesList from './pages/courses/CoursesList';
import CourseDetails from './pages/courses/CourseDetails';
import AdminCourses from './pages/courses/AdminCourses';
import AdminCourseForm from './pages/courses/AdminCourseForm';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

// Corrected imports for Assessments
import AdminAssessments from './pages/admin/AdminAssessments';
import ManageQuestions from './pages/admin/ManageQuestions';
import TakeAssessment from './pages/user/TakeAssessment';

function UserDashboard() {
  return (
    <div style={{ padding: 24 }}>
      <h2>User Dashboard</h2>
      <p>Welcome to your personalized dashboard!</p>
    </div>
  );
}

function AdminDashboard() {
  return (
    <div style={{ padding: 24 }}>
      <h2>Admin Dashboard</h2>
      <p>Manage courses and assessments here.</p>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        {/* Public Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/courses" element={<CoursesList />} />
        <Route path="/courses/:id" element={<CourseDetails />} />

        {/* Admin-Only Routes */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={['ADMIN']}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/courses"
          element={
            <ProtectedRoute allowedRoles={['ADMIN']}>
              <AdminCourses />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/new"
          element={
            <ProtectedRoute allowedRoles={['ADMIN']}>
              <AdminCourseForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/assessments"
          element={
            <ProtectedRoute allowedRoles={['ADMIN']}>
              <AdminAssessments />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/assessments/:assessmentId/questions"
          element={
            <ProtectedRoute allowedRoles={['ADMIN']}>
              <ManageQuestions />
            </ProtectedRoute>
          }
        />

        {/* User-Only Routes */}
        <Route
          path="/user"
          element={
            <ProtectedRoute allowedRoles={['USER']}>
              <UserDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/user/assessments"
          element={
            <ProtectedRoute allowedRoles={['USER']}>
              <TakeAssessment />
            </ProtectedRoute>
          }
        />
        <Route
          path="/assessments/:assessmentId/take"
          element={
            <ProtectedRoute allowedRoles={['USER']}>
              <TakeAssessment />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}