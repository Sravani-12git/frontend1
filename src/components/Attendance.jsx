function Attendance() {
  const attendance = [
    {
      id: 1,
      name: "Rahul",
      percentage: 80,
    },
    {
      id: 2,
      name: "Anjali",
      percentage: 92,
    },
  ];

  return (
    <div className="card">
      <h2>Attendance</h2>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Attendance %</th>
          </tr>
        </thead>

        <tbody>
          {attendance.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.percentage}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Attendance;