import { useState } from "react";

// Child component 1: Add employee
function AddEmployee({ onAdd }) {
  const [name, setName] = useState("");

  function handleAdd() {
    if (name.trim() === "") {
      alert("Please enter employee name");
      return;
    }

    onAdd(name);
    setName("");
  }

  return (
    <div>
      <h3>Add Employee</h3>

      <input
        type="text"
        placeholder="Enter employee name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={handleAdd}>Add Employee</button>
    </div>
  );
}

// Child component 2: Display employees
function EmployeeList({ employees, onDelete }) {
  return (
    <div>
      <h3>Employee List</h3>

      {employees.length === 0 ? (
        <p>No employees available</p>
      ) : (
        <ul>
          {employees.map((employee) => (
            <li key={employee.id}>
              {employee.name}
              <button onClick={() => onDelete(employee.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// Child component 3: Display total employees
function EmployeeCount({ employees }) {
  return (
    <h3>Total Employees: {employees.length}</h3>
  );
}

// Parent component: Shared state
export default function SharedStateDemo() {
  const [employees, setEmployees] = useState([
    { id: 1, name: "Ravi" },
    { id: 2, name: "Suresh" },
  ]);

  // Add employee to shared state
  function addEmployee(name) {
    const newEmployee = {
      id: Date.now(),
      name: name,
    };

    setEmployees((prevEmployees) => [
      ...prevEmployees,
      newEmployee,
    ]);
  }

  // Delete employee from shared state
  function deleteEmployee(id) {
    setEmployees((prevEmployees) =>
      prevEmployees.filter((employee) => employee.id !== id)
    );
  }

  return (
    <div>
      <h1>Shared State Communication</h1>

      <AddEmployee onAdd={addEmployee} />

      <EmployeeCount employees={employees} />

      <EmployeeList
        employees={employees}
        onDelete={deleteEmployee}
      />
    </div>
  );
}