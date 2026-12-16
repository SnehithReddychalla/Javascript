import React from "react";

function PutExample() {

  const updateEmployee = async () => {

    const response = await fetch(
      "https://jsonplaceholder.typicode.com/users/1",
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: "John Updated",
          email: "john@gmail.com",
          username: "john123"
        })
      }
    );

    const data = await response.json();

    console.log("Updated Employee:", data);
  };

  return (
    <div>
      <h2>Update Employee</h2>

      <button onClick={updateEmployee}>
        Update Employee
      </button>
    </div>
  );
}

export default PutExample;