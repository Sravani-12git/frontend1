// src/components/Sidebar.jsx

import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="sidebar">

      <h2>Student Info</h2>

      <Link to="/dashboard">Dashboard</Link>

      <Link to="/students">Students</Link>

      <Link to="/attendance">Attendance</Link>

      <Link to="/reports">Reports</Link>

      <Link to="/login">Logout</Link>

    </div>
  );
}