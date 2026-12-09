import React, { memo } from "react";

const Employee = memo(function Employee({ name, department }) {

  console.log("Employee Component Rendered");

  return (
    <div>
      <h2>Employee Details</h2>

      <p>Name: {name}</p>
      <p>Department: {department}</p>
    </div>
  );

});

export default Employee;