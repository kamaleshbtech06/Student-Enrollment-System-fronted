import React, { useState } from "react";

function EnrollmentForm() {
  const [enrollment, setEnrollment] = useState({
    studentId: "",
    courseId: ""
  });

  const handleChange = (e) => {
    setEnrollment({
      ...enrollment,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(enrollment);

    alert("Enrollment Saved");
    setEnrollment({
      studentId: "",
      courseId: ""
    });
  };

  return (
    <div className="container">
      <h2>Student Enrollment</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="number"
          name="studentId"
          placeholder="Student ID"
          value={enrollment.studentId}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="courseId"
          placeholder="Course ID"
          value={enrollment.courseId}
          onChange={handleChange}
          required
        />

        <button type="submit">
          Enroll Student
        </button>
      </form>
    </div>
  );
}

export default EnrollmentForm;