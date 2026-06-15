import axios from "axios";
import { useState } from "react";

function StudentForm() {

    const [student, setStudent] = useState({
        name: "",
        department: "",
        semester: "",
        email: "",
        marks: ""
    });

    const handleChange = (e) => {

        setStudent({
            ...student,
            [e.target.name]: e.target.value
        });
    };

    const addStudent = async () => {
  try {
    await axios.post(
      "http://127.0.0.1:8000/students",
      {
        name,
        roll_no,
        department,
        semester: Number(semester),
        cgpa: Number(cgpa),
        attendance: Number(attendance)
      }
    );

    alert("Student Added Successfully");

  } catch (error) {
    console.log(error);
    alert("Error Adding Student");
  }
};

    return (
        <div className="card">

            <h2>Add Student</h2>

            <input
                type="text"
                name="name"
                placeholder="Name"
                onChange={handleChange}
            />

            <input
                type="text"
                name="department"
                placeholder="Department"
                onChange={handleChange}
            />

            <input
                type="text"
                name="semester"
                placeholder="Semester"
                onChange={handleChange}
            />

            <input
                type="email"
                name="email"
                placeholder="Email"
                onChange={handleChange}
            />

            <input
                type="number"
                name="marks"
                placeholder="Marks"
                onChange={handleChange}
            />

            <button onClick={addStudent}>
                Add Student
            </button>

        </div>
    );
}

export default StudentForm;