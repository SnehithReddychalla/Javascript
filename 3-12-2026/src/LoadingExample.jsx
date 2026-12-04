import React, { useState, useEffect } from "react";

// Loading HOC
function withLoading(Component) {
  return function EnhancedComponent({ loading, ...props }) {
    if (loading) {
      return <h2>Loading... Please wait</h2>;
    }

    return <Component {...props} />;
  };
}

// Employee Component
function EmployeeList({ employees }) {
  return (
    <div>
      <h2>Employee List</h2>

      {employees.map((emp) => (
        <p key={emp.id}>{emp.name}</p>
      ))}
    </div>
  );
}

// Apply HOC
const EmployeeWithLoading = withLoading(EmployeeList);

// Main Example Component
function LoadingExample() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setEmployees(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div>
      <h1>Loading HOC Example</h1>

      <EmployeeWithLoading
        loading={loading}
        employees={employees}
      />
    </div>
  );
}

export default LoadingExample;