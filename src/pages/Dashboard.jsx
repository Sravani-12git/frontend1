// src/pages/Dashboard.jsx
import "./Dashboard.css";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
} from "recharts";
import {
  Search,
  Bell,
  Settings,
  Users,
  GraduationCap,
  Calendar,
  AlertTriangle,
  PieChart,
  TrendingUp,
} from "lucide-react";

export default function Dashboard() {
  const [students, setStudents] = useState([]);
  const [totalStudents, setTotalStudents] = useState(0);
  const [avgCgpa, setAvgCgpa] = useState(0);
  const [avgAttendance, setAvgAttendance] = useState(0);
  const [riskStudents, setRiskStudents] = useState(0);
  const [chartData, setChartData] = useState([]);
  const [gradeDistribution, setGradeDistribution] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await axios.get("http://127.0.0.1:8000/students");
      const data = response.data;
      setStudents(data);
      setTotalStudents(data.length);

      const cgpaTotal = data.reduce((sum, student) => sum + Number(student.cgpa), 0);
      const attendanceTotal = data.reduce((sum, student) => sum + Number(student.attendance), 0);
      const riskCount = data.filter((student) => Number(student.attendance) < 75).length;

      setAvgCgpa(data.length ? (cgpaTotal / data.length).toFixed(2) : 0);
      setAvgAttendance(data.length ? (attendanceTotal / data.length).toFixed(2) : 0);
      setRiskStudents(riskCount);

      // Prepare chart data (last 5 days mock data - replace with actual data from API)
      const mockChartData = [
        { name: "Nov 7", attendance: 82 },
        { name: "Nov 14", attendance: 85 },
        { name: "Nov 21", attendance: 79 },
        { name: "Nov 28", attendance: 83 },
        { name: "Dec 5", attendance: 81 },
      ];
      setChartData(mockChartData);

      // Calculate grade distribution based on CGPA
      const grades = {
        "0 (>90)": 0,
        "A (80-89)": 0,
        "B (70-79)": 0,
        "C (60-69)": 0,
        "D (50-59)": 0,
        "F (<50)": 0,
      };

      data.forEach((student) => {
        const cgpa = Number(student.cgpa);
        if (cgpa >= 9.0) {
          grades["0 (>90)"]++;
        } else if (cgpa >= 8.0) {
          grades["A (80-89)"]++;
        } else if (cgpa >= 7.0) {
          grades["B (70-79)"]++;
        } else if (cgpa >= 6.0) {
          grades["C (60-69)"]++;
        } else if (cgpa >= 5.0) {
          grades["D (50-59)"]++;
        } else {
          grades["F (<50)"]++;
        }
      });

      const gradeData = Object.keys(grades).map((key) => ({
        grade: key,
        count: grades[key],
        percentage: ((grades[key] / data.length) * 100).toFixed(1),
      }));
      setGradeDistribution(gradeData);
    } catch (error) {
      console.log(error);
    }
  };

  // Get unique departments
  const uniqueDepartments = [...new Set(students.map((student) => student.department))];

  // Calculate present students (attendance >= 75%)
  const presentStudents = students.filter((s) => Number(s.attendance) >= 75).length;
  const absentStudents = students.filter((s) => Number(s.attendance) < 75).length;

  // Custom tooltip for grade distribution
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip">
          <p className="tooltip-label">{label}</p>
          <p className="tooltip-count">Students: {payload[0].value}</p>
          <p className="tooltip-percentage">
            Percentage: {gradeDistribution.find((g) => g.grade === label)?.percentage}%
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="dashboard-container">
      {/* SIDEBAR */}
      <div className="sidebar">
        <div className="logo">
          <h2>AcadSys</h2>
          <span>STUDENT INFORMATION</span>
        </div>
        <ul className="menu">
          <li className="active">
            <Link to="/dashboard">Dashboard</Link>
          </li>
          <li>
            <Link to="/students">Students</Link>
          </li>
          <li>
            <Link to="/marks">Marks</Link>
          </li>
          <li>
            <Link to="/attendance">Attendance</Link>
          </li>
          <li>
            <Link to="/reports">Reports</Link>
          </li>
          
        </ul>
      </div>

      {/* MAIN */}
      <div className="main-content">
        <div className="topbar">
          <div className="search-box">
            <Search size={18} />
            <input type="text" placeholder="Search Students" />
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
          <h1>Academic Dashboard</h1>
          <p>Real-time Student Analytics</p>
        </div>

        {/* STATS */}
        <div className="stats-grid">
          <div className="card">
            <Users className="card-icon" />
            <h5>TOTAL STUDENTS</h5>
            <h2>{totalStudents}</h2>
            <p>Registered Students</p>
          </div>
          <div className="card">
            <GraduationCap className="card-icon green" />
            <h5>AVG CGPA</h5>
            <h2>{avgCgpa}</h2>
            <p>Overall Academic Score</p>
          </div>
          <div className="card">
            <Calendar className="card-icon blue" />
            <h5>AVG ATTENDANCE</h5>
            <h2>{avgAttendance}%</h2>
            <p>Overall Attendance</p>
          </div>
          <div className="card">
            <AlertTriangle className="card-icon red" />
            <h5>AT RISK STUDENTS</h5>
            <h2>{riskStudents}</h2>
            <p>Attendance Below 75%</p>
          </div>
        </div>

        {/* MIDDLE SECTION - Attendance Trend & Today's Attendance */}
        <div className="middle-section">
          {/* Attendance Graph */}
          <div className="chart-card">
            <h3>Attendance Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Line type="monotone" dataKey="attendance" stroke="#0ea5e9" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Attendance Circle */}
          <div className="attendance-card">
            <h3>Today's Attendance</h3>
            <p>Live snapshot across all students</p>
            <div className="circle-container">
              <div
                className="circle-progress"
                style={{
                  background: `conic-gradient(#0ea5e9 ${avgAttendance * 3.6}deg, #e5e7eb 0deg)`,
                }}
              >
                <div className="circle-inner">
                  <h1>{avgAttendance}%</h1>
                  <span>TODAY'S ATTENDANCE</span>
                </div>
              </div>
            </div>
            <div className="attendance-grid">
              <div className="attendance-box">
                <h2>{presentStudents}</h2>
                <span>PRESENT</span>
              </div>
              <div className="attendance-box">
                <h2>{absentStudents}</h2>
                <span>ABSENT</span>
              </div>
            </div>
          </div>
        </div>

        {/* GRADE DISTRIBUTION SECTION */}
        <div className="grade-section">
          <div className="grade-card">
            <div className="grade-header">
              <div>
                <h3>Grade Distribution</h3>
                <p>End-term marks, all subjects</p>
              </div>
              <TrendingUp className="grade-icon" />
            </div>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={gradeDistribution} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="grade" />
                <YAxis domain={[0, 100]} label={{ value: "Students", angle: -90, position: "insideLeft" }} />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Bar dataKey="count" fill="#3b82f6" name="Number of Students" radius={[8, 8, 0, 0]}>
                  {gradeDistribution.map((entry, index) => {
                    let color = "#3b82f6";
                    if (entry.grade.includes("0 (>90)")) color = "#10b981";
                    else if (entry.grade.includes("A")) color = "#3b82f6";
                    else if (entry.grade.includes("B")) color = "#8b5cf6";
                    else if (entry.grade.includes("C")) color = "#f59e0b";
                    else if (entry.grade.includes("D")) color = "#ef4444";
                    else if (entry.grade.includes("F")) color = "#dc2626";
                    return <Bar key={index} dataKey="count" fill={color} radius={[8, 8, 0, 0]} />;
                  })}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            <div className="grade-stats">
              {gradeDistribution.map((grade, index) => (
                <div key={index} className="grade-stat-item">
                  <div className="grade-color" style={{ background: 
                    grade.grade.includes("0 (>90)") ? "#10b981" :
                    grade.grade.includes("A") ? "#3b82f6" :
                    grade.grade.includes("B") ? "#8b5cf6" :
                    grade.grade.includes("C") ? "#f59e0b" :
                    grade.grade.includes("D") ? "#ef4444" : "#dc2626"
                  }}></div>
                  <span className="grade-name">{grade.grade}</span>
                  <span className="grade-count">{grade.count} students</span>
                  <span className="grade-percentage">({grade.percentage}%)</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* LOWER SECTION */}
        <div className="bottom-section">
          <div className="department-card">
            <h3>Department Overview</h3>
            {uniqueDepartments.map((dept) => {
              const deptStudents = students.filter((student) => student.department === dept);
              const avgDeptAttendance =
                deptStudents.length > 0
                  ? (deptStudents.reduce((sum, s) => sum + Number(s.attendance), 0) / deptStudents.length).toFixed(1)
                  : 0;
              const avgDeptCgpa =
                deptStudents.length > 0
                  ? (deptStudents.reduce((sum, s) => sum + Number(s.cgpa), 0) / deptStudents.length).toFixed(2)
                  : 0;
              return (
                <div key={dept}>
                  <div className="dept">
                    <span>{dept}</span>
                    <span>{avgDeptAttendance}% | CGPA: {avgDeptCgpa}</span>
                  </div>
                  <div className="progress">
                    <div className="fill" style={{ width: `${avgDeptAttendance}%` }}></div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="activity-card">
            <h3>Recent Students</h3>
            {students.slice(-5).reverse().map((student) => (
              <div key={student.id} className="activity">
                <div className="activity-info">
                  <strong>{student.name}</strong>
                  <span className="activity-dept">{student.department}</span>
                </div>
                <div className="activity-stats">
                  <span className={`attendance-badge ${Number(student.attendance) >= 75 ? "present" : "absent"}`}>
                    {student.attendance}%
                  </span>
                  <span className="cgpa-badge">CGPA: {student.cgpa}</span>
                </div>
              </div>
            ))}
            {students.length === 0 && <div className="activity">No students found</div>}
          </div>
        </div>
      </div>
    </div>
  );
}