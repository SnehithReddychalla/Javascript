import React, { useState } from "react";

function RadioButtons() {

  const [gender, setGender] = useState("");

  return (
    <div>
      <h2>Radio Buttons Example</h2>

      <label>
        <input
          type="radio"
          name="gender"
          value="Male"
          onChange={(e) => setGender(e.target.value)}
        />
        Male
      </label>

      <br />

      <label>
        <input
          type="radio"
          name="gender"
          value="Female"
          onChange={(e) => setGender(e.target.value)}
        />
        Female
      </label>

      <br />

      <label>
        <input
          type="radio"
          name="gender"
          value="Other"
          onChange={(e) => setGender(e.target.value)}
        />
        Other
      </label>

      <h3>Selected Gender: {gender}</h3>

    </div>
  );
}

export default RadioButtons;