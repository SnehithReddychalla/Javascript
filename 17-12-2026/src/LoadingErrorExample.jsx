import React, { useState, useEffect } from "react";

function LoadingErrorExample() {

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    fetch("https://jsonplaceholder.typicode.com/users")

      .then((response) => {

        if (!response.ok) {
          throw new Error("Something went wrong!");
        }

        return response.json();
      })

      .then((data) => {
        setUsers(data);
        setLoading(false);
      })

      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });

  }, []);

  // Loading condition
  if (loading) {
    return <h2>Loading employees...</h2>;
  }

  // Error condition
  if (error) {
    return <h2>Error: {error}</h2>;
  }

  return (
    <div>
      <h2>Employee Dashboard</h2>

      {users.map((user) => (
        <div key={user.id}>
          <h3>{user.name}</h3>
          <p>{user.email}</p>
          <hr />
        </div>
      ))}

    </div>
  );
}

export default LoadingErrorExample;