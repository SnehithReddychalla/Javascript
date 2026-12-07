import { useState } from "react";
import Button from "./Button";

function EmployeeForm({ onAddEmployee }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    salary: ""
  });

  const [error, setError] = useState("");

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!formData.name.trim()) {
      setError("Name is required");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError("Enter a valid email");
      return;
    }

    if (Number(formData.salary) <= 0 || !formData.salary) {
      setError("Salary must be greater than zero");
      return;
    }

    setError("");

    onAddEmployee({
      id: Date.now(),
      name: formData.name.trim(),
      email: formData.email,
      salary: Number(formData.salary)
    });

    setFormData({
      name: "",
      email: "",
      salary: ""
    });
  }

  return (
    <div>
      <h2>Add Employee</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Enter name"
          value={formData.name}
          onChange={handleChange}
        />

        <br /><br />

        <input
          name="email"
          placeholder="Enter email"
          value={formData.email}
          onChange={handleChange}
        />

        <br /><br />

        <input
          name="salary"
          type="number"
          placeholder="Enter salary"
          value={formData.salary}
          onChange={handleChange}
        />

        <br /><br />

        {error && <p>{error}</p>}

        <Button type="submit">
          Add Employee
        </Button>
      </form>
    </div>
  );
}

export default EmployeeForm;