import React from "react";

function DeleteExample() {

  const deleteEmployee = async () => {

    const response = await fetch(
      "https://jsonplaceholder.typicode.com/users/1",
      {
        method: "DELETE"
      }
    );

    if (response.ok) {
      console.log("Employee deleted successfully");
    }
  };

  return (
    <div>
      <h2>Delete Employee</h2>

      <button onClick={deleteEmployee}>
        Delete Employee
      </button>
    </div>
  );
}

export default DeleteExample;