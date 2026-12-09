import React, { useState } from "react";
import StudentForm from "./StudentForm";
import EnrollmentForm from "./EnrollmentForm";
import StudentList from "./StudentList";

function Home() {
  const [students, setStudents] = useState([
    {
      studentId: 101,
      studentName: "Kamalesh",
      department: "AI&DS"
    },
    {
      studentId: 102,
      studentName: "Siva",
      department: "CSE"
    }
  ]);

  const handleAddStudent = (newStudent) => {
    setStudents((prevStudents) => [...prevStudents, newStudent]);
  };

  return (
    <>
      <StudentForm onAddStudent={handleAddStudent} />
      <EnrollmentForm />
      <StudentList students={students} />
    </>
  );
}

export default Home;