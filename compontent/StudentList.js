import React from "react";

function StudentList({ students = [] }) {
  return (
    <div className="container">
      <h2>Student List</h2>

      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Department</th>
          </tr>
        </thead>

        <tbody>
          {students.map((s, index) => (
            <tr key={s.studentId || index}>
              <td>{s.studentId}</td>
              <td>{s.studentName}</td>
              <td>{s.department}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentList;