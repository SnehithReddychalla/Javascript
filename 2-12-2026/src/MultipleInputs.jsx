import React, { useState } from "react";

function MultipleInputs() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div>
      <h2>Multiple Input Fields</h2>

      <input
        type="text"
        name="name"
        placeholder="Enter Name"
        value={form.name}
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="email"
        name="email"
        placeholder="Enter Email"
        value={form.email}
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="text"
        name="phone"
        placeholder="Enter Phone"
        value={form.phone}
        onChange={handleChange}
      />

      <h3>Form Details:</h3>
      <p>Name: {form.name}</p>
      <p>Email: {form.email}</p>
      <p>Phone: {form.phone}</p>

    </div>
  );
}

export default MultipleInputs;