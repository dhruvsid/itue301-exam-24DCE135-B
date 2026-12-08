import * as React from "react";
import { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Register from "./pages/Register";
import BookAppointment from "./pages/BookAppointment";
import MyAppointments from "./pages/MyAppointments";

const DoctorPanel = lazy(() => import("./pages/DoctorPanel"));

function Shell() {
  const { user, logout } = useAuth();

  return (
    <BrowserRouter>
      <div className="app">
        <header className="nav">
          <Link className="brand" to="/">Medi<span>Slot</span></Link>
          <nav>
            <Link to="/">Book appointment</Link>
            {user && <Link to="/appointments">My appointments</Link>}
            {user?.role === "doctor" && <Link to="/doctor">Doctor panel</Link>}
          </nav>
          <div>
            {user
              ? <button className="outline" onClick={logout}>Sign out</button>
              : <Link className="signin" to="/login">Sign in</Link>}
          </div>
        </header>

        <main>
          <Suspense fallback={<div className="empty">Loading doctor workspace…</div>}>
            <Routes>
              <Route path="/" element={<ProtectedRoute><BookAppointment /></ProtectedRoute>} />
              <Route path="/appointments" element={<ProtectedRoute><MyAppointments /></ProtectedRoute>} />
              <Route path="/doctor" element={<ProtectedRoute><DoctorPanel /></ProtectedRoute>} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </main>

        <footer>© 2026 MediSlot Clinic · Better care, simply booked</footer>
      </div>
    </BrowserRouter>
  );
}

export default function App() {
  return <AuthProvider><Shell /></AuthProvider>;
}