import React from "react";

const EmployeeCard = React.memo(function EmployeeCard({ name, onDelete }) {
  console.log(name, "rendered");

  return (
    <div>
      <h3>{name}</h3>
      <button onClick={onDelete}>Delete</button>
    </div>
  );
});

export default EmployeeCard;