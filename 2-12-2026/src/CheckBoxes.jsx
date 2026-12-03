import React, { useState } from "react";

function Checkboxes() {

  const [skills, setSkills] = useState([]);

  const handleChange = (e) => {
    const { value, checked } = e.target;

    if (checked) {
      setSkills([...skills, value]);
    } else {
      setSkills(skills.filter((skill) => skill !== value));
    }
  };

  return (
    <div>
      <h2>Checkbox Example</h2>

      <label>
        <input type="checkbox" value="HTML" onChange={handleChange} />
        HTML
      </label>

      <br />

      <label>
        <input type="checkbox" value="CSS" onChange={handleChange} />
        CSS
      </label>

      <br />

      <label>
        <input type="checkbox" value="JavaScript" onChange={handleChange} />
        JavaScript
      </label>

      <br />

      <label>
        <input type="checkbox" value="React" onChange={handleChange} />
        React
      </label>

      <h3>Selected Skills:</h3>
      <p>{skills.join(", ")}</p>

    </div>
  );
}

export default Checkboxes;