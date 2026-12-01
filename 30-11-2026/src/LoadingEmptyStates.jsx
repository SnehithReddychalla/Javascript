import { useState, useEffect } from "react";

function LoadingEmptyStates() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }

        return response.json();
      })
      .then((data) => {
        setEmployees(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <h1>Loading and Empty States</h1>

      {loading && <h2>Loading employees...</h2>}

      {error && <h2>Error: {error}</h2>}

      {!loading && !error && employees.length === 0 && (
        <h2>No employees available</h2>
      )}

      {!loading && !error && employees.length > 0 && (
        <div>
          <h2>Employee List</h2>

          {employees.map((employee) => (
            <p key={employee.id}>
              {employee.id}. {employee.name}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}

export default LoadingEmptyStates