import React, { useState } from "react";

function Dropdown() {

  const [department, setDepartment] = useState("");

  return (
    <div>
      <h2>Dropdown Example</h2>

      <select
        value={department}
        onChange={(e) => setDepartment(e.target.value)}
      >
        <option value="">Select Department</option>
        <option value="IT">IT</option>
        <option value="HR">HR</option>
        <option value="Finance">Finance</option>
        <option value="Sales">Sales</option>
      </select>

      <h3>Selected Department: {department}</h3>

    </div>
  );
}

export default Dropdown;