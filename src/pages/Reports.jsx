// src/pages/Reports.jsx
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
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import "./Reports.css";

function Reports() {
  const [students, setStudents] = useState([]);
  const [selectedDepartment, setSelectedDepartment] = useState("");
  const [departments, setDepartments] = useState([]);
  const [deptStats, setDeptStats] = useState(null);

  useEffect(() => {
    fetchStudents();
  }, []);

  useEffect(() => {
    if (selectedDepartment && students.length > 0) {
      calculateDepartmentStats();
    }
  }, [selectedDepartment, students]);

  const fetchStudents = async () => {
    try {
      const response = await axios.get("http://127.0.0.1:8000/students");
      const data = response.data;
      setStudents(data);
      const uniqueDepts = [...new Set(data.map((s) => s.department))];
      setDepartments(uniqueDepts);
      if (uniqueDepts.length > 0) {
        setSelectedDepartment(uniqueDepts[0]);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const calculateDepartmentStats = () => {
    const deptStudents = students.filter((s) => s.department === selectedDepartment);
    
    if (deptStudents.length === 0) {
      setDeptStats(null);
      return;
    }

    const avgCgpa = deptStudents.reduce((sum, s) => sum + Number(s.cgpa), 0) / deptStudents.length;
    const avgAttendance = deptStudents.reduce((sum, s) => sum + Number(s.attendance), 0) / deptStudents.length;
    const atRiskCount = deptStudents.filter((s) => Number(s.attendance) < 75 || Number(s.cgpa) < 7.0).length;
    const topPerformer = deptStudents.reduce((top, current) => 
      Number(current.cgpa) > Number(top.cgpa) ? current : top, deptStudents[0]);
    
    const gradeDistribution = [
      { name: "O (>90)", value: 0, color: "#10b981" },
      { name: "A (80-89)", value: 0, color: "#3b82f6" },
      { name: "B (70-79)", value: 0, color: "#8b5cf6" },
      { name: "C (60-69)", value: 0, color: "#f59e0b" },
      { name: "D (50-59)", value: 0, color: "#ef4444" },
      { name: "F (<50)", value: 0, color: "#dc2626" },
    ];
    
    deptStudents.forEach((student) => {
      const cgpa = Number(student.cgpa);
      if (cgpa >= 9.0) gradeDistribution[0].value++;
      else if (cgpa >= 8.0) gradeDistribution[1].value++;
      else if (cgpa >= 7.0) gradeDistribution[2].value++;
      else if (cgpa >= 6.0) gradeDistribution[3].value++;
      else if (cgpa >= 5.0) gradeDistribution[4].value++;
      else gradeDistribution[5].value++;
    });

    const subjectAverages = {
      "Computer Science": [
        { subject: "CS301", avgScore: 82.5 },
        { subject: "CS302", avgScore: 78.3 },
        { subject: "CS303", avgScore: 85.2 },
        { subject: "CS304", avgScore: 76.8 },
        { subject: "CS305", avgScore: 81.5 },
      ],
      "Electronics": [
        { subject: "EC301", avgScore: 75.5 },
        { subject: "EC302", avgScore: 72.3 },
        { subject: "EC303", avgScore: 78.2 },
        { subject: "EC304", avgScore: 70.8 },
        { subject: "EC305", avgScore: 74.5 },
      ],
      "Mechanical": [
        { subject: "ME301", avgScore: 71.5 },
        { subject: "ME302", avgScore: 68.3 },
        { subject: "ME303", avgScore: 73.2 },
        { subject: "ME304", avgScore: 69.8 },
        { subject: "ME305", avgScore: 72.5 },
      ],
      "Civil": [
        { subject: "CE301", avgScore: 69.5 },
        { subject: "CE302", avgScore: 65.3 },
        { subject: "CE303", avgScore: 71.2 },
        { subject: "CE304", avgScore: 67.8 },
        { subject: "CE305", avgScore: 70.5 },
      ],
      "Information Technology": [
        { subject: "IT301", avgScore: 84.5 },
        { subject: "IT302", avgScore: 80.3 },
        { subject: "IT303", avgScore: 86.2 },
        { subject: "IT304", avgScore: 79.8 },
        { subject: "IT305", avgScore: 83.5 },
      ],
    };

    const defaultSubjects = [
      { subject: "SUB301", avgScore: 75.0 },
      { subject: "SUB302", avgScore: 72.5 },
      { subject: "SUB303", avgScore: 78.0 },
      { subject: "SUB304", avgScore: 70.0 },
      { subject: "SUB305", avgScore: 74.5 },
    ];

    setDeptStats({
      name: selectedDepartment,
      totalStudents: deptStudents.length,
      avgCgpa: avgCgpa.toFixed(2),
      avgAttendance: avgAttendance.toFixed(1),
      atRiskCount,
      topPerformer,
      gradeDistribution,
      subjectAverages: subjectAverages[selectedDepartment] || defaultSubjects,
    });
  };

  const COLORS = ["#10b981", "#3b82f6", "#8b5cf6", "#f59e0b", "#ef4444", "#dc2626"];
  const getInitials = (name) => name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);

  return (
    <div className="reports-container">
      {/* SIDEBAR */}
      <div className="sidebar">
        <div className="logo">
          <h2>AcadSys</h2>
          <span>STUDENT INFORMATION</span>
        </div>
        <ul className="menu">
          <li><Link to="/dashboard">Dashboard</Link></li>
          <li><Link to="/students">Students</Link></li>
          <li><Link to="/marks">Marks</Link></li>
          <li><Link to="/attendance">Attendance</Link></li>
          <li className="active"><Link to="/reports">Reports</Link></li>
          
        </ul>
      </div>

      {/* MAIN CONTENT */}
      <div className="reports-main">
        {/* Page Header */}
        <div className="page-header">
          <h1>Department Reports</h1>
          <p>Comprehensive analytics and performance metrics by department</p>
        </div>

        {/* Department Selector */}
        <div className="dept-selector">
          <label>DEPARTMENT</label>
          <select value={selectedDepartment} onChange={(e) => setSelectedDepartment(e.target.value)}>
            {departments.map((dept) => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </select>
        </div>

        {deptStats && (
          <>
            {/* Department Overview Card */}
            <div className="dept-overview-card">
              <div className="dept-info">
                <h2>{deptStats.name}</h2>
                <span className="dept-stats">{deptStats.totalStudents} students · {deptStats.atRiskCount} at-risk</span>
              </div>
              <div className="dept-metrics">
                <div className="metric">
                  <div className="metric-label">AVG CGPA</div>
                  <div className="metric-value">{deptStats.avgCgpa}</div>
                </div>
                <div className="metric">
                  <div className="metric-label">ATTENDANCE</div>
                  <div className="metric-value">{deptStats.avgAttendance}%</div>
                </div>
              </div>
            </div>

            {/* Top Performer */}
            <div className="top-performer-card">
              <div className="top-performer-avatar" style={{ background: `linear-gradient(135deg, #f59e0b, #ef4444)` }}>
                {getInitials(deptStats.topPerformer.name)}
              </div>
              <div className="top-performer-info">
                <div className="top-performer-label">TOP PERFORMER</div>
                <div className="top-performer-cgpa">{deptStats.topPerformer.cgpa}</div>
                <div className="top-performer-name">{deptStats.topPerformer.name}</div>
              </div>
            </div>

            {/* Grade Distribution */}
            <div className="chart-card">
              <h3>Grade Distribution</h3>
              <div className="grade-chart-container">
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={deptStats.gradeDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                      label={({ name, percent }) => `${name}\n${(percent * 100).toFixed(0)}%`}
                      labelLine={true}
                    >
                      {deptStats.gradeDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Subject-wise Average */}
            <div className="chart-card">
              <h3>SUBJECT-WISE AVERAGE (END-TERM)</h3>
              <ResponsiveContainer width="100%" height={350}>
                <BarChart data={deptStats.subjectAverages} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="subject" />
                  <YAxis domain={[0, 100]} />
                  <Tooltip />
                  <Bar dataKey="avgScore" name="Average Score (%)" fill="#3b82f6" radius={[8, 8, 0, 0]}>
                    {deptStats.subjectAverages.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.avgScore >= 80 ? "#10b981" : entry.avgScore >= 60 ? "#3b82f6" : "#ef4444"} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </>
        )}

        {!deptStats && selectedDepartment && (
          <div className="no-data">No data available for this department</div>
        )}
      </div>
    </div>
  );
}

export default Reports;