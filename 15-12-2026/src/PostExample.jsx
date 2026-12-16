import React, { useState } from "react";

function PostExample() {

  const [name, setName] = useState("");

  const addEmployee = async () => {

    const response = await fetch(
      "https://jsonplaceholder.typicode.com/users",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: name,
          email: "employee@gmail.com"
        })
      }
    );

    const data = await response.json();

    console.log("Employee Added:", data);
    alert("Employee added successfully!");
  };

  return (
    <div>
      <h2>Add Employee</h2>

      <input
        type="text"
        placeholder="Enter employee name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={addEmployee}>
        Add Employee
      </button>
    </div>
  );
}

export default PostExample;