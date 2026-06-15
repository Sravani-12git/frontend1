function Marks() {
  const marks = [
    {
      id: 1,
      name: "Rahul",
      subject: "Maths",
      marks: 45,
    },
    {
      id: 2,
      name: "Anjali",
      subject: "Maths",
      marks: 90,
    },
  ];

  return (
    <div className="card">
      <h2>Academic Performance</h2>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Subject</th>
            <th>Marks</th>
          </tr>
        </thead>

        <tbody>
          {marks.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.subject}</td>
              <td>{student.marks}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Marks;