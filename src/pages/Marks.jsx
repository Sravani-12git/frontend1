// src/pages/Marks.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  TrendingUp,
  TrendingDown,
  Award,
  Users,
  GraduationCap,
  AlertTriangle,
  CheckCircle,
  XCircle,
} from "lucide-react";
import "./Marks.css";

function Marks() {
  const [students, setStudents] = useState([]);
  const [selectedDepartment, setSelectedDepartment] = useState("All");
  const [departments, setDepartments] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [stats, setStats] = useState({
    avgScore: 0,
    passRate: 0,
    topperRate: 0,
    highestCgpa: 0,
    above75Percent: 0,
    failedCount: 0,
    gradeDistribution: [],
  });

  useEffect(() => {
    fetchStudents();
  }, []);

  useEffect(() => {
    filterStudentsByDepartment();
  }, [selectedDepartment, students]);

  const fetchStudents = async () => {
    try {
      const response = await axios.get("http://127.0.0.1:8000/students");
      const data = response.data;
      setStudents(data);

      // Extract unique departments
      const uniqueDepts = ["All", ...new Set(data.map((s) => s.department))];
      setDepartments(uniqueDepts);
    } catch (error) {
      console.log(error);
    }
  };

  const filterStudentsByDepartment = () => {
    if (selectedDepartment === "All") {
      setFilteredStudents(students);
      calculateStats(students);
    } else {
      const filtered = students.filter(
        (student) => student.department === selectedDepartment
      );
      setFilteredStudents(filtered);
      calculateStats(filtered);
    }
  };

  const calculateStats = (studentsList) => {
    if (studentsList.length === 0) {
      setStats({
        avgScore: 0,
        passRate: 0,
        topperRate: 0,
        highestCgpa: 0,
        above75Percent: 0,
        failedCount: 0,
        gradeDistribution: [],
      });
      return;
    }

    // Calculate average CGPA (converted to percentage)
    const totalCgpa = studentsList.reduce((sum, s) => sum + Number(s.cgpa), 0);
    const avgCgpa = totalCgpa / studentsList.length;
    const avgScore = (avgCgpa / 10) * 100;

    // Pass rate (CGPA >= 5.0 or 50%)
    const passedCount = studentsList.filter((s) => Number(s.cgpa) >= 5.0).length;
    const passRate = (passedCount / studentsList.length) * 100;

    // Topper rate (CGPA >= 8.5 or 85%)
    const topperCount = studentsList.filter((s) => Number(s.cgpa) >= 8.5).length;
    const topperRate = (topperCount / studentsList.length) * 100;

    // Highest CGPA
    const highestCgpa = Math.max(...studentsList.map((s) => Number(s.cgpa)));

    // Students with CGPA above 75% (7.5 CGPA)
    const above75Count = studentsList.filter((s) => Number(s.cgpa) >= 7.5).length;
    const above75Percent = (above75Count / studentsList.length) * 100;

    // Failed students (CGPA < 5.0)
    const failedCount = studentsList.filter((s) => Number(s.cgpa) < 5.0).length;

    // Grade distribution
    const grades = {
      "O (>90)": 0,
      "A (80-89)": 0,
      "B (70-79)": 0,
      "C (60-69)": 0,
      "D (50-59)": 0,
      "F (<50)": 0,
    };

    studentsList.forEach((student) => {
      const cgpa = Number(student.cgpa);
      if (cgpa >= 9.0) grades["O (>90)"]++;
      else if (cgpa >= 8.0) grades["A (80-89)"]++;
      else if (cgpa >= 7.0) grades["B (70-79)"]++;
      else if (cgpa >= 6.0) grades["C (60-69)"]++;
      else if (cgpa >= 5.0) grades["D (50-59)"]++;
      else grades["F (<50)"]++;
    });

    const gradeDistribution = Object.keys(grades).map((key) => ({
      grade: key,
      count: grades[key],
      percentage: ((grades[key] / studentsList.length) * 100).toFixed(1),
    }));

    setStats({
      avgScore: avgScore.toFixed(1),
      passRate: passRate.toFixed(1),
      topperRate: topperRate.toFixed(1),
      highestCgpa: highestCgpa.toFixed(2),
      above75Percent: above75Percent.toFixed(1),
      failedCount: failedCount,
      gradeDistribution,
    });
  };

  const COLORS = ["#10b981", "#3b82f6", "#8b5cf6", "#f59e0b", "#ef4444", "#dc2626"];

  const StatCard = ({ title, value, subtitle, icon: Icon, color, trend }) => (
    <div className="stat-card">
      <div className="stat-card-header">
        <div className={`stat-icon ${color}`}>
          <Icon size={24} />
        </div>
        {trend && <span className="stat-trend">{trend}</span>}
      </div>
      <h3 className="stat-value">{value}</h3>
      <p className="stat-title">{title}</p>
      {subtitle && <span className="stat-subtitle">{subtitle}</span>}
    </div>
  );

  return (
    <div className="marks-container">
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
          <li className="active">
            <Link to="/marks">Marks</Link>
          </li>
          <li>
            <Link to="/attendance">Attendance</Link>
          </li>
          <li>
            <Link to="/reports">Reports</Link>
          </li>
         
        </ul>
      </aside>

      {/* MAIN CONTENT */}
      <main className="marks-main">
        {/* Header */}
        <div className="marks-header">
          <div>
            <h1>Marks & Performance</h1>
            <p>Subject-wise averages, grade distribution, and exam-level analytics across the institution.</p>
          </div>
        </div>

        {/* Department Filter */}
        <div className="filter-section">
          <div className="filter-container">
            <label>Department:</label>
            <select
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
              className="department-select"
            >
              {departments.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>
          <div className="exam-badge">
            <span>Exam: End-Term</span>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="stats-grid">
          <StatCard
            title="AVG. SCORE"
            value={`${stats.avgScore}%`}
            subtitle="Across all subjects"
            icon={TrendingUp}
            color="primary"
          />
          <StatCard
            title="PASS RATE"
            value={`${stats.passRate}%`}
            subtitle="≥ 40% considered pass"
            icon={CheckCircle}
            color="success"
          />
          <StatCard
            title="ABOVE 75%"
            value={`${stats.above75Percent}%`}
            subtitle="Students with CGPA > 7.5"
            icon={Award}
            color="warning"
          />
          <StatCard
            title="HIGHEST CGPA"
            value={stats.highestCgpa}
            subtitle="Out of 10"
            icon={GraduationCap}
            color="info"
          />
        </div>

        {/* Additional Stats */}
        <div className="additional-stats">
          <div className="info-card">
            <div className="info-card-content">
              <Users size={32} className="info-icon" />
              <div>
                <h4>Total Students</h4>
                <p>{filteredStudents.length}</p>
              </div>
            </div>
          </div>
          <div className="info-card">
            <div className="info-card-content">
              <Award size={32} className="info-icon" />
              <div>
                <h4>Topper Rate</h4>
                <p>{stats.topperRate}%</p>
                <small>(≥ 85% scorer share)</small>
              </div>
            </div>
          </div>
          <div className="info-card danger">
            <div className="info-card-content">
              <AlertTriangle size={32} className="info-icon" />
              <div>
                <h4>Failed Students</h4>
                <p>{stats.failedCount}</p>
                <small>CGPA below 5.0</small>
              </div>
            </div>
          </div>
        </div>

        {/* Grade Distribution Chart */}
        <div className="grade-distribution-section">
          <div className="section-header">
            <h2>Grade Distribution</h2>
            <p>Institutional aggregate</p>
          </div>
          <div className="grade-content">
            <div className="grade-chart">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={stats.gradeDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="count"
                    label={({ grade, percentage }) => `${grade}\n${percentage}%`}
                    labelLine={true}
                  >
                    {stats.gradeDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grade-legend">
              {stats.gradeDistribution.map((grade, index) => (
                <div key={index} className="legend-item">
                  <div
                    className="legend-color"
                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                  ></div>
                  <span className="legend-grade">{grade.grade}</span>
                  <span className="legend-count">{grade.count} students</span>
                  <span className="legend-percentage">({grade.percentage}%)</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Department Performance Table */}
        <div className="performance-table-section">
          <div className="section-header">
            <h2>Department Performance</h2>
            <p>Average CGPA and student distribution by department</p>
          </div>
          <div className="table-container">
            <table className="performance-table">
              <thead>
                <tr>
                  <th>Department</th>
                  <th>Students</th>
                  <th>Avg CGPA</th>
                  <th>Above 75%</th>
                  <th>Pass Rate</th>
                  <th>Failed</th>
                </tr>
              </thead>
              <tbody>
                {departments
                  .filter((dept) => dept !== "All")
                  .map((dept) => {
                    const deptStudents = students.filter((s) => s.department === dept);
                    const avgDeptCgpa = deptStudents.length
                      ? (
                          deptStudents.reduce((sum, s) => sum + Number(s.cgpa), 0) /
                          deptStudents.length
                        ).toFixed(2)
                      : 0;
                    const above75 = deptStudents.filter((s) => Number(s.cgpa) >= 7.5).length;
                    const above75Percent = deptStudents.length
                      ? ((above75 / deptStudents.length) * 100).toFixed(1)
                      : 0;
                    const passed = deptStudents.filter((s) => Number(s.cgpa) >= 5.0).length;
                    const passRate = deptStudents.length
                      ? ((passed / deptStudents.length) * 100).toFixed(1)
                      : 0;
                    const failed = deptStudents.filter((s) => Number(s.cgpa) < 5.0).length;

                    return (
                      <tr key={dept}>
                        <td className="dept-name">{dept}</td>
                        <td>{deptStudents.length}</td>
                        <td>
                          <span className="cgpa-badge">{avgDeptCgpa}</span>
                        </td>
                        <td>
                          <div className="progress-bar">
                            <div
                              className="progress-fill"
                              style={{ width: `${above75Percent}%` }}
                            ></div>
                            <span className="progress-text">{above75Percent}%</span>
                          </div>
                        </td>
                        <td>
                          <div className="progress-bar">
                            <div
                              className="progress-fill success"
                              style={{ width: `${passRate}%` }}
                            ></div>
                            <span className="progress-text">{passRate}%</span>
                          </div>
                        </td>
                        <td>
                          <span className="failed-count">{failed}</span>
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Performers */}
        <div className="top-performers-section">
          <div className="section-header">
            <h2>Top Performers</h2>
            <p>Students with highest CGPA in {selectedDepartment}</p>
          </div>
          <div className="performers-grid">
            {filteredStudents
              .sort((a, b) => Number(b.cgpa) - Number(a.cgpa))
              .slice(0, 5)
              .map((student, index) => (
                <div key={student.id} className="performer-card">
                  <div className="performer-rank">#{index + 1}</div>
                  <div className="performer-info">
                    <h4>{student.name}</h4>
                    <p>{student.department} | Semester {student.semester}</p>
                    <div className="performer-stats">
                      <span className="cgpa">{student.cgpa} CGPA</span>
                      <span className="attendance">{student.attendance}% Attendance</span>
                    </div>
                  </div>
                  {index === 0 && <div className="crown">👑</div>}
                </div>
              ))}
            {filteredStudents.length === 0 && (
              <div className="no-data">No students found</div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default Marks;