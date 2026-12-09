import React, { useState } from "react";

function StudentForm({ onAddStudent }) {
  const [student, setStudent] = useState({
    studentId: "",
    studentName: "",
    department: ""
  });

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (onAddStudent) {
      onAddStudent(student);
    }

    alert("Student Saved Successfully");
    setStudent({
      studentId: "",
      studentName: "",
      department: ""
    });
  };

  return (
    <div className="container">
      <h2>Add Student</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="number"
          name="studentId"
          placeholder="Student ID"
          value={student.studentId}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="studentName"
          placeholder="Student Name"
          value={student.studentName}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="department"
          placeholder="Department"
          value={student.department}
          onChange={handleChange}
          required
        />

        <button type="submit">
          Save Student
        </button>
      </form>
    </div>
  );
}

export default StudentForm;