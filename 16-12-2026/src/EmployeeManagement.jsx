import React, { useState } from "react";

function EmployeeManagement() {

  // STATE
  const [employees, setEmployees] = useState([
    { id: 1, name: "Rahul", role: "Developer" },
    { id: 2, name: "Priya", role: "Tester" },
    { id: 3, name: "Arun", role: "Designer" }
  ]);

  const [name, setName] = useState("");
  const [role, setRole] = useState("");

  // ADD EMPLOYEE
  const addEmployee = () => {
    if (!name.trim() || !role.trim()) {
      alert("Please enter all details");
      return;
    }

    const newEmployee = {
      id: Date.now(),
      name,
      role
    };

    setEmployees([...employees, newEmployee]);
    setName("");
    setRole("");
  };

  // DELETE EMPLOYEE
  const deleteEmployee = (id) => {
    setEmployees(
      employees.filter((emp) => emp.id !== id)
    );
  };

  // CHILD COMPONENT (PROPS)
  function EmployeeCard({ employee, onDelete }) {
    return (
      <div style={{
        border: "1px solid gray",
        padding: "12px",
        margin: "10px",
        borderRadius: "8px"
      }}>
        <h3>{employee.name}</h3>
        <p>Role: {employee.role}</p>

        <button onClick={() => onDelete(employee.id)}>
          Delete
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>

      <h1>Employee Management System</h1>

      <input
        placeholder="Employee Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="Employee Role"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      />

      <br /><br />

      <button onClick={addEmployee}>
        Add Employee
      </button>

      <h2>Total Employees: {employees.length}</h2>

      {/* CONDITIONAL RENDERING */}
      {employees.length === 0 ? (
        <h3>No Employees Found!</h3>
      ) : (

        /* LIST RENDERING */
        employees.map((employee) => (
          <EmployeeCard
            key={employee.id}
            employee={employee}
            onDelete={deleteEmployee}
          />
        ))

      )}

    </div>
  );
}

export default EmployeeManagement;