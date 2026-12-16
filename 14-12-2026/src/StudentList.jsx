import React from "react";

function StudentList() {

  const students = [
    { id: 101, name: "Ravi", marks: 85 },
    { id: 102, name: "Kiran", marks: 90 },
    { id: 103, name: "Sneha", marks: 78 },
    { id: 104, name: "Priya", marks: 95 },
    { id: 105, name: "Arjun", marks: 88 }
  ];

  return (
    <div>
      <h2>Student Details</h2>

      {students.map((student) => (
        <div key={student.id}>
          <h3>{student.name}</h3>
          <p>Student ID: {student.id}</p>
          <p>Marks: {student.marks}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default StudentList;