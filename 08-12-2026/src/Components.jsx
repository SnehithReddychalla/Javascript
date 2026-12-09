import React, { memo } from "react";

export const Employee = memo(({ name }) => {
  console.log("Employee rendered");

  return <h2>Employee: {name}</h2>;
});

export const Department = memo(({ department }) => {
  console.log("Department rendered");

  return <h2>Department: {department}</h2>;
});

export const Salary = memo(({ salary }) => {
  console.log("Salary rendered");

  return <h2>Salary: ₹{salary}</h2>;
});