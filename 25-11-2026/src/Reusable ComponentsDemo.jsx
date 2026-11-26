import React from "react";

// Reusable Button Component
function Button({ text, color }) {
  return (
    <button
      style={{
        backgroundColor: color,
        color: "white",
        padding: "8px 15px",
        border: "none",
        borderRadius: "5px",
        margin: "5px",
        cursor: "pointer",
      }}
    >
      {text}
    </button>
  );
}

// Reusable Card Component
function Card({ children }) {
  return (
    <div
      style={{
        border: "1px solid gray",
        borderRadius: "10px",
        padding: "15px",
        margin: "10px",
        width: "250px",
      }}
    >
      {children}
    </div>
  );
}

// Header Component
function Header({ title }) {
  return <h1>{title}</h1>;
}

// Employee Card Component
function EmployeeCard({ employee }) {
  return (
    <Card>
      <h3>{employee.name}</h3>
      <p>Role: {employee.role}</p>
      <p>Department: {employee.department}</p>

      <Button text="View" color="green" />
      <Button text="Delete" color="red" />
    </Card>
  );
}

// Employee List Component
function EmployeeList({ employees }) {
  return (
    <div>
      <h2>Employee List</h2>

      {employees.map((employee) => (
        <EmployeeCard
          key={employee.id}
          employee={employee}
        />
      ))}
    </div>
  );
}

// Main Component
export default function ReusableComponentsDemo() {
  const employees = [
    {
      id: 1,
      name: "Ravi",
      role: "Frontend Developer",
      department: "IT",
    },
    {
      id: 2,
      name: "Suresh",
      role: "Backend Developer",
      department: "IT",
    },
    {
      id: 3,
      name: "Priya",
      role: "HR Manager",
      department: "HR",
    },
  ];

  return (
    <div>
      <Header title="Employee Management System" />

      <EmployeeList employees={employees} />
    </div>
  );
}