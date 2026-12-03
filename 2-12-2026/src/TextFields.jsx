import React, { useState } from "react";

function TextFields() {
  const [name, setName] = useState("");

  return (
    <div>
      <h2>Text Field Example</h2>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <h3>Your Name: {name}</h3>
    </div>
  );
}

export default TextFields;