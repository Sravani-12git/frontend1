// src/pages/Students.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./Students.css";

function Students() {
  const [showForm, setShowForm] = useState(false);

  const [student, setStudent] = useState({
    name: "",
    rollNo: "",
    department: "",
    semester: "",
    cgpa: "",
    attendance: "",
  });

  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8000/students"
      );
      setStudents(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
  };

  const addStudent = async () => {
    try {
      if (
        !student.name ||
        !student.rollNo ||
        !student.department ||
        !student.semester ||
        !student.cgpa ||
        !student.attendance
      ) {
        alert("All Fields Required");
        return;
      }

      await axios.post(
        "http://127.0.0.1:8000/students",
        {
          name: student.name,
          roll_no: student.rollNo,
          department: student.department,
          semester: Number(student.semester),
          cgpa: Number(student.cgpa),
          attendance: Number(student.attendance),
        }
      );

      await fetchStudents();

      setStudent({
        name: "",
        rollNo: "",
        department: "",
        semester: "",
        cgpa: "",
        attendance: "",
      });

      setShowForm(false);
      alert("Student Added Successfully");
    } catch (error) {
      console.log(error);
      if (error.response) {
        alert(error.response.data.detail);
      } else {
        alert("Error Adding Student");
      }
    }
  };

  const deleteStudent = async (id) => {
    try {
      await axios.delete(
        `http://127.0.0.1:8000/students/${id}`
      );
      await fetchStudents();
      alert("Student Deleted Successfully");
    } catch (error) {
      console.log(error);
      alert("Delete Failed");
    }
  };

  return (
    <div className="students-container">
      {/* SIDEBAR */}
      <div className="sidebar">
        <div className="logo">
          <h2>AcadSys</h2>
          <span>STUDENT INFORMATION</span>
        </div>

        <ul className="menu">
          <li>
            <Link to="/dashboard">Dashboard</Link>
          </li>
          <li className="active">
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

      {/* MAIN CONTENT */}
      <div className="students-main">
        <div className="top-section">
          <h1>Students</h1>
          <button className="add-btn" onClick={() => setShowForm(true)}>
            Add Student
          </button>
        </div>

        {showForm && (
          <div className="form-box">
            <input
              type="text"
              name="name"
              placeholder="Student Name"
              value={student.name}
              onChange={handleChange}
            />
            <input
              type="text"
              name="rollNo"
              placeholder="Roll Number"
              value={student.rollNo}
              onChange={handleChange}
            />
            <input
              type="text"
              name="department"
              placeholder="Department"
              value={student.department}
              onChange={handleChange}
            />
            <input
              type="number"
              name="semester"
              placeholder="Semester"
              value={student.semester}
              onChange={handleChange}
            />
            <input
              type="number"
              step="0.01"
              name="cgpa"
              placeholder="CGPA"
              value={student.cgpa}
              onChange={handleChange}
            />
            <input
              type="number"
              name="attendance"
              placeholder="Attendance"
              value={student.attendance}
              onChange={handleChange}
            />
            <button onClick={addStudent}>Save Student</button>
            <button 
              onClick={() => setShowForm(false)} 
              style={{ backgroundColor: "#6b7280", marginTop: "0" }}
            >
              Cancel
            </button>
          </div>
        )}

        <div className="table-box">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Roll No</th>
                <th>Department</th>
                <th>Semester</th>
                <th>CGPA</th>
                <th>Attendance</th>
                <th>Action</th>
              </tr>
            </thead>
           <tbody>
  {students.map((s, index) => (
    <tr key={s.id}>
      <td>{index + 1}</td>
      <td>{s.name}</td>
      <td>{s.roll_no}</td>
      <td>{s.department}</td>
      <td>{s.semester}</td>
      <td>{s.cgpa}</td>
      <td>{s.attendance}%</td>
      <td>
        <button
          className="delete-btn"
          onClick={() => deleteStudent(s.id)}
        >
          Delete
        </button>
      </td>
    </tr>
  ))}
</tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Students;