import React from "react";

function EmployeeCard({ employee }) {

  console.log("Employee Card Rendered:", employee.name);

  return (
    <div>
      <h3>{employee.name}</h3>
      <p>{employee.email}</p>
    </div>
  );
}

export default React.memo(EmployeeCard);