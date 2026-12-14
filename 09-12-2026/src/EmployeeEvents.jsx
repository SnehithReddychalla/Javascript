import { useState } from "react";

function EmployeeEvents() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");
  const [message, setMessage] = useState("");

  // Click Event
  function handleClick() {
    setName("");
    setEmail("");
    setDepartment("");
    setMessage("");
    alert("Form Cleared!");
  }

  // Change Event
  function handleChange(event) {
    const { name, value } = event.target;

    if (name === "employeeName") {
      setName(value);
    } else if (name === "employeeEmail") {
      setEmail(value);
    } else if (name === "department") {
      setDepartment(value);
    }
  }

  // Submit Event
  function handleSubmit(event) {
    event.preventDefault();

    if (!name || !email || !department) {
      setMessage("Please fill all fields!");
      return;
    }

    setMessage("Employee Registered Successfully!");

    console.log({
      name,
      email,
      department
    });
  }

  // Focus Event
  function handleFocus(event) {
    console.log(event.target.name + " is focused");
  }

  // Blur Event
  function handleBlur(event) {
    console.log(event.target.name + " lost focus");
  }

  return (
    <div style={{
      width: "350px",
      margin: "30px auto",
      padding: "20px",
      border: "1px solid gray",
      borderRadius: "10px"
    }}>

      <h2>Employee Registration</h2>

      <form onSubmit={handleSubmit}>

        {/* Name Input */}
        <label>Employee Name</label>

        <input
          type="text"
          name="employeeName"
          placeholder="Enter your name"
          value={name}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          required
        />

        <br /><br />

        {/* Email Input */}
        <label>Email</label>

        <input
          type="email"
          name="employeeEmail"
          placeholder="Enter your email"
          value={email}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          required
        />

        <br /><br />

        {/* Department Dropdown */}
        <label>Department</label>

        <select
          name="department"
          value={department}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          required
        >
          <option value="">Select Department</option>
          <option value="IT">IT</option>
          <option value="HR">HR</option>
          <option value="Finance">Finance</option>
          <option value="Sales">Sales</option>
        </select>

        <br /><br />

        {/* Submit Button */}
        <button type="submit">
          Register
        </button>

        {/* Click Button */}
        <button type="button" onClick={handleClick}>
          Clear
        </button>

      </form>

      <h3>{message}</h3>

      <hr />

      <h3>Employee Details</h3>

      <p>Name: {name}</p>
      <p>Email: {email}</p>
      <p>Department: {department}</p>

    </div>
  );
}

export default EmployeeEvents;