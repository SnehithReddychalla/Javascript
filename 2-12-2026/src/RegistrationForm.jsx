import React, { useState } from "react";

function RegistrationForm() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    gender: "",
    department: "",
    address: ""
  });

  const [skills, setSkills] = useState([]);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
    setSubmitted(false);
  };

  const handleSkills = (e) => {
    const { value, checked } = e.target;

    if (checked) {
      setSkills([...skills, value]);
    } else {
      setSkills(skills.filter(skill => skill !== value));
    }

    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let newErrors = {};

    if (!form.name.trim())
      newErrors.name = "Name is required";

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "Enter valid email";

    if (form.password.length < 6)
      newErrors.password = "Minimum 6 characters required";

    if (!form.gender)
      newErrors.gender = "Select gender";

    if (!form.department)
      newErrors.department = "Select department";

    if (skills.length === 0)
      newErrors.skills = "Select at least one skill";

    if (!form.address.trim())
      newErrors.address = "Address is required";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true);
    } else {
      setSubmitted(false);
    }
  };

  return (
    <div>
      <h2>Registration Form</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={form.name}
          onChange={handleChange}
        />
        <p style={{color:"red"}}>{errors.name}</p>

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={form.email}
          onChange={handleChange}
        />
        <p style={{color:"red"}}>{errors.email}</p>

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={form.password}
          onChange={handleChange}
        />
        <p style={{color:"red"}}>{errors.password}</p>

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

        <p style={{color:"red"}}>{errors.gender}</p>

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

        <p style={{color:"red"}}>{errors.department}</p>

        <h3>Skills</h3>

        {["HTML", "CSS", "JavaScript", "React"].map(skill => (
          <label key={skill}>
            <input
              type="checkbox"
              value={skill}
              checked={skills.includes(skill)}
              onChange={handleSkills}
            />
            {skill}
          </label>
        ))}

        <p style={{color:"red"}}>{errors.skills}</p>

        <h3>Address</h3>

        <textarea
          name="address"
          placeholder="Enter Address"
          value={form.address}
          onChange={handleChange}
        />

        <p style={{color:"red"}}>{errors.address}</p>

        <button type="submit">Register</button>

      </form>

      {submitted && (
        <div>
          <h2>Registration Successful!</h2>
          <p>Name: {form.name}</p>
          <p>Email: {form.email}</p>
          <p>Gender: {form.gender}</p>
          <p>Department: {form.department}</p>
          <p>Skills: {skills.join(", ")}</p>
          <p>Address: {form.address}</p>
        </div>
      )}

    </div>
  );
}

export default RegistrationForm;