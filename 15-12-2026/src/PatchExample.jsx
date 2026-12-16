import React from "react";

function PatchExample() {

  const updateSalary = async () => {

    const response = await fetch(
      "https://jsonplaceholder.typicode.com/users/1",
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          salary: 50000
        })
      }
    );

    const data = await response.json();

    console.log("Updated Salary:", data);
  };

  return (
    <div>
      <h2>Update Employee Salary</h2>

      <button onClick={updateSalary}>
        Update Salary
      </button>
    </div>
  );
}

export default PatchExample;