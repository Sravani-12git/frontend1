// src/pages/Attendance.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import {
  Search,
  Bell,
  Settings,
  Calendar,
  Filter,
  Download,
  ChevronDown,
  UserCheck,
  UserX,
  Clock,
  AlertTriangle,
  CheckCircle,
  Eye,
  TrendingUp,
  TrendingDown,
} from "lucide-react";
import "./Attendance.css";

function Attendance() {
  const [students, setStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [selectedDepartment, setSelectedDepartment] = useState("All");
  const [selectedYear, setSelectedYear] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [departments, setDepartments] = useState([]);
  const [years, setYears] = useState([]);
  const [stats, setStats] = useState({
    totalStudents: 0,
    avgAttendance: 0,
    highAttendance: 0,
    lowAttendance: 0,
    criticalCount: 0,
  });

  useEffect(() => {
    fetchStudents();
  }, []);

  useEffect(() => {
    filterAndSortStudents();
  }, [students, selectedDepartment, selectedYear, searchTerm]);

  const fetchStudents = async () => {
    try {
      const response = await axios.get("http://127.0.0.1:8000/students");
      const data = response.data;
      setStudents(data);

      const uniqueDepts = ["All", ...new Set(data.map((s) => s.department))];
      setDepartments(uniqueDepts);

      const uniqueYears = ["All", ...new Set(data.map((s) => `Year ${Math.ceil(s.semester / 2)}`))];
      setYears(uniqueYears);
    } catch (error) {
      console.log(error);
    }
  };

  const filterAndSortStudents = () => {
    let filtered = [...students];

    if (selectedDepartment !== "All") {
      filtered = filtered.filter((s) => s.department === selectedDepartment);
    }

    if (selectedYear !== "All") {
      const yearNum = parseInt(selectedYear.split(" ")[1]);
      filtered = filtered.filter((s) => Math.ceil(s.semester / 2) === yearNum);
    }

    if (searchTerm) {
      filtered = filtered.filter(
        (s) =>
          s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          s.roll_no.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    filtered.sort((a, b) => Number(a.attendance) - Number(b.attendance));

    setFilteredStudents(filtered);
    calculateStats(filtered);
  };

  const calculateStats = (filtered) => {
    const total = filtered.length;
    if (total === 0) {
      setStats({
        totalStudents: 0,
        avgAttendance: 0,
        highAttendance: 0,
        lowAttendance: 0,
        criticalCount: 0,
      });
      return;
    }

    const avgAttendance = filtered.reduce((sum, s) => sum + Number(s.attendance), 0) / total;
    const highAttendance = filtered.filter((s) => Number(s.attendance) >= 75).length;
    const lowAttendance = filtered.filter((s) => Number(s.attendance) >= 60 && Number(s.attendance) < 75).length;
    const criticalCount = filtered.filter((s) => Number(s.attendance) < 60).length;

    setStats({
      totalStudents: total,
      avgAttendance: avgAttendance.toFixed(1),
      highAttendance,
      lowAttendance,
      criticalCount,
    });
  };

  const getAttendanceColor = (attendance) => {
    if (attendance >= 75) return "high";
    if (attendance >= 60) return "medium";
    return "low";
  };

  const getInitials = (name) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const StatCard = ({ title, value, subtitle, icon: Icon, color }) => (
    <div className={`stat-card ${color}`}>
      <div className="stat-card-icon">
        <Icon size={24} />
      </div>
      <div className="stat-card-info">
        <h3>{value}</h3>
        <p>{title}</p>
        {subtitle && <span>{subtitle}</span>}
      </div>
    </div>
  );

  return (
    <div className="attendance-container">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="logo">
          <h2>AcadSys</h2>
          <span>STUDENT INFORMATION</span>
        </div>
        <ul className="menu">
          <li>
            <Link to="/dashboard">Dashboard</Link>
          </li>
          <li>
            <Link to="/students">Students</Link>
          </li>
          <li>
            <Link to="/marks">Marks</Link>
          </li>
          <li className="active">
            <Link to="/attendance">Attendance</Link>
          </li>
          <li>
            <Link to="/reports">Reports</Link>
          </li>
          
        </ul>
      </aside>

      {/* MAIN CONTENT */}
      <main className="attendance-main">
        {/* TOPBAR */}
        <div className="topbar">
          <div className="search-box">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search Students..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="top-icons">
            <Settings size={18} />
            <Bell size={18} />
            <div className="profile">
              <div className="avatar">DR</div>
              <div>
                <h4>Admin</h4>
                <span>Student Manager</span>
              </div>
            </div>
          </div>
        </div>

        {/* HEADER */}
        <div className="page-header">
          <h1>Student Attendance</h1>
          <p>Track and monitor student attendance across all departments</p>
        </div>

        {/* STATS CARDS */}
        <div className="stats-grid">
          <StatCard
            title="TOTAL STUDENTS"
            value={stats.totalStudents}
            subtitle="In selected filter"
            icon={UserCheck}
            color="primary"
          />
          <StatCard
            title="AVG. ATTENDANCE"
            value={`${stats.avgAttendance}%`}
            subtitle="Overall"
            icon={Calendar}
            color="info"
          />
          <StatCard
            title="GOOD STANDING"
            value={stats.highAttendance}
            subtitle="≥ 75% attendance"
            icon={CheckCircle}
            color="success"
          />
          <StatCard
            title="NEEDS FOLLOW-UP"
            value={stats.criticalCount}
            subtitle="Below 60% attendance"
            icon={AlertTriangle}
            color="danger"
          />
        </div>

        {/* FILTERS */}
        <div className="filters-section">
          <div className="filters-row">
            <div className="filter-group">
              <label>Department</label>
              <div className="filter-select">
                <select
                  value={selectedDepartment}
                  onChange={(e) => setSelectedDepartment(e.target.value)}
                >
                  {departments.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
                <ChevronDown size={16} />
              </div>
            </div>

            <div className="filter-group">
              <label>Year</label>
              <div className="filter-select">
                <select
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(e.target.value)}
                >
                  {years.map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
                <ChevronDown size={16} />
              </div>
            </div>

            <div className="filter-group">
              <label>Sort By</label>
              <div className="filter-select">
                <select>
                  <option>Lowest Attendance First</option>
                  <option>Highest Attendance First</option>
                  <option>Name A-Z</option>
                  <option>Name Z-A</option>
                </select>
                <ChevronDown size={16} />
              </div>
            </div>

            <button className="export-btn">
              <Download size={18} />
              Export Report
            </button>
          </div>
        </div>

        {/* STUDENTS TABLE */}
        <div className="table-section">
          <div className="section-header">
            <div>
              <h2>Student Attendance Records</h2>
              <p>Complete list of students with attendance percentage</p>
            </div>
            <div className="section-badge">
              {filteredStudents.length} Students Found
            </div>
          </div>

          <div className="table-container">
            <table className="attendance-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Student Name</th>
                  <th>Roll No</th>
                  <th>Department</th>
                  <th>Year</th>
                  <th>Semester</th>
                  <th>Attendance %</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.length > 0 ? (
                  filteredStudents.map((student, index) => {
                    const attendance = Number(student.attendance);
                    const attendanceColor = getAttendanceColor(attendance);
                    
                    return (
                      <tr key={student.id}>
                        <td>{index + 1}</td>
                        <td className="student-cell">
                          <div className="student-avatar" style={{ background: `hsl(${student.id * 40 % 360}, 70%, 55%)` }}>
                            {getInitials(student.name)}
                          </div>
                          <div className="student-info">
                            <strong>{student.name}</strong>
                          </div>
                        </td>
                        <td>{student.roll_no}</td>
                        <td>{student.department}</td>
                        <td>Year {Math.ceil(student.semester / 2)}</td>
                        <td>{student.semester}</td>
                        <td className="attendance-cell">
                          <div className="attendance-progress">
                            <div 
                              className={`attendance-progress-fill ${attendanceColor}`}
                              style={{ width: `${attendance}%` }}
                            ></div>
                            <span className="attendance-percentage">{attendance}%</span>
                          </div>
                        </td>
                        <td>
                          <span className={`status-badge ${attendanceColor}`}>
                            {attendance >= 75 ? "Good" : attendance >= 60 ? "Warning" : "Critical"}
                          </span>
                        </td>
                        <td>
                          <button className="view-btn">
                            <Eye size={16} />
                            View
                          </button>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan="9" className="no-data">
                      No students found matching the criteria
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* ATTENDANCE DISTRIBUTION */}
        <div className="distribution-section">
          <div className="section-header">
            <h2>Attendance Distribution</h2>
            <p>Breakdown of students by attendance range</p>
          </div>
          <div className="distribution-cards">
            <div className="dist-card good">
              <div className="dist-icon">
                <CheckCircle size={32} />
              </div>
              <div className="dist-info">
                <h3>{stats.highAttendance}</h3>
                <p>Students ≥ 75%</p>
                <span>Good Standing</span>
              </div>
            </div>
            <div className="dist-card warning">
              <div className="dist-icon">
                <Clock size={32} />
              </div>
              <div className="dist-info">
                <h3>{stats.lowAttendance}</h3>
                <p>Students 60-74%</p>
                <span>Needs Improvement</span>
              </div>
            </div>
            <div className="dist-card critical">
              <div className="dist-icon">
                <AlertTriangle size={32} />
              </div>
              <div className="dist-info">
                <h3>{stats.criticalCount}</h3>
                <p>Students Below 60%</p>
                <span>Urgent Follow-up</span>
              </div>
            </div>
          </div>
        </div>

        {/* DEPARTMENT SUMMARY */}
        <div className="dept-summary-section">
          <div className="section-header">
            <h2>Department-wise Attendance</h2>
            <p>Average attendance by department</p>
          </div>
          <div className="dept-summary-grid">
            {departments.filter(d => d !== "All").map((dept) => {
              const deptStudents = students.filter((s) => s.department === dept);
              const avgAttendance = deptStudents.length
                ? (deptStudents.reduce((sum, s) => sum + Number(s.attendance), 0) / deptStudents.length).toFixed(1)
                : 0;
              const lowCount = deptStudents.filter((s) => Number(s.attendance) < 60).length;
              
              let deptColor = "good";
              if (avgAttendance < 60) deptColor = "critical";
              else if (avgAttendance < 75) deptColor = "warning";
              
              return (
                <div key={dept} className={`dept-card ${deptColor}`}>
                  <div className="dept-card-header">
                    <h4>{dept}</h4>
                    <span>{deptStudents.length} students</span>
                  </div>
                  <div className="dept-card-stats">
                    <div>
                      <span className="dept-avg">{avgAttendance}%</span>
                      <span className="dept-label">Avg Attendance</span>
                    </div>
                    <div>
                      <span className="dept-low">{lowCount}</span>
                      <span className="dept-label">Below 60%</span>
                    </div>
                  </div>
                  <div className="dept-progress">
                    <div className="dept-progress-fill" style={{ width: `${avgAttendance}%` }}></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}

export default Attendance;