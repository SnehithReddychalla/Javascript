import React, { useState } from "react";

function FormValidation() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (name === "" || email === "") {
      setError("All fields are required");
      setSuccess("");
    }
    else if (!email.includes("@")) {
      setError("Enter a valid email");
      setSuccess("");
    }
    else {
      setError("");
      setSuccess("Form submitted successfully!");
    }
  };

  return (
    <div>
      <h2>Form Validation</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <br /><br />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <br /><br />

        <button type="submit">Submit</button>

      </form>

      <p style={{ color: "red" }}>{error}</p>
      <p style={{ color: "green" }}>{success}</p>

    </div>
  );
}

export default FormValidation;