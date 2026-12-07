import { useState } from "react";

function DynamicForm() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    department: "",
    gender: "",
    skills: [],
    address: ""
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Handle all input fields
  const handleChange = (e) => {

    const { name, value, checked } = e.target;

    if (name === "skills") {
      setForm(prev => ({
        ...prev,
        skills: checked
          ? [...prev.skills, value]
          : prev.skills.filter(skill => skill !== value)
      }));
    } else {
      setForm(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  // Form validation
  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Enter a valid email";
    }

    if (!form.department) {
      newErrors.department = "Select department";
    }

    if (!form.gender) {
      newErrors.gender = "Select gender";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true);
      console.log("Form Data:", form);
    } else {
      setSubmitted(false);
    }
  };

  return (
    <div>
      <h1>Employee Registration Form</h1>

      <form onSubmit={handleSubmit}>

        <h3>Name</h3>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Enter name"
        />
        <p>{errors.name}</p>

        <h3>Email</h3>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Enter email"
        />
        <p>{errors.email}</p>

        <h3>Department</h3>
        <select
          name="department"
          value={form.department}
          onChange={handleChange}
        >
          <option value="">Select Department</option>
          <option value="IT">IT</option>
          <option value="HR">HR</option>
          <option value="Finance">Finance</option>
        </select>
        <p>{errors.department}</p>

        <h3>Gender</h3>

        <label>
          <input
            type="radio"
            name="gender"
            value="Male"
            checked={form.gender === "Male"}
            onChange={handleChange}
          />
          Male
        </label>

        <label>
          <input
            type="radio"
            name="gender"
            value="Female"
            checked={form.gender === "Female"}
            onChange={handleChange}
          />
          Female
        </label>

        <p>{errors.gender}</p>

        <h3>Skills</h3>

        <label>
          <input
            type="checkbox"
            name="skills"
            value="React"
            checked={form.skills.includes("React")}
            onChange={handleChange}
          />
          React
        </label>

        <label>
          <input
            type="checkbox"
            name="skills"
            value="JavaScript"
            checked={form.skills.includes("JavaScript")}
            onChange={handleChange}
          />
          JavaScript
        </label>

        <h3>Address</h3>

        <textarea
          name="address"
          value={form.address}
          onChange={handleChange}
          placeholder="Enter address"
        />

        <br /><br />

        <button type="submit">
          Register
        </button>

      </form>

      {submitted && (
        <div>
          <h2>Registration Successful!</h2>
          <p>Name: {form.name}</p>
          <p>Email: {form.email}</p>
          <p>Department: {form.department}</p>
          <p>Gender: {form.gender}</p>
          <p>Skills: {form.skills.join(", ")}</p>
          <p>Address: {form.address}</p>
        </div>
      )}

    </div>
  );
}

export default DynamicForm;