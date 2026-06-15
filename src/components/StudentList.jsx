import axios from "axios";

function StudentList({ students, fetchStudents }) {

    const deleteStudent = async (id) => {

        try {

            await axios.delete(
                `http://127.0.0.1:5000/students/${id}`
            );

            alert("Student Deleted Successfully");

            fetchStudents();

        } catch (error) {

            console.log(error);

            alert("Delete Failed");
        }
    };

    return (

        <div className="card">

            <h2>Student Report Card</h2>

            <table>

                <thead>

                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Department</th>
                        <th>Semester</th>
                        <th>Email</th>
                        <th>Marks</th>
                        <th>Result</th>
                        <th>Action</th>
                    </tr>

                </thead>

                <tbody>

                    {students.map((student) => {

                        const marks = Number(student.marks);

                        return (

                            <tr key={student.id}>

                                <td>{student.id}</td>

                                <td>{student.name}</td>

                                <td>{student.department}</td>

                                <td>{student.semester}</td>

                                <td>{student.email}</td>

                                <td>{student.marks}</td>

                                <td>
                                    {marks >= 35
                                        ? "Pass"
                                        : "Fail"}
                                </td>

                                <td>

                                    <button
                                        onClick={() =>
                                            deleteStudent(student.id)
                                        }
                                        style={{
                                            backgroundColor: "red",
                                            color: "white",
                                            border: "none",
                                            padding: "8px 15px",
                                            cursor: "pointer",
                                            borderRadius: "5px"
                                        }}
                                    >
                                        Delete
                                    </button>

                                </td>

                            </tr>

                        );
                    })}

                </tbody>

            </table>

        </div>
    );
}

export default StudentList;