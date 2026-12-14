function EmployeeForm({ employee, onSave, onClose }) {

  const [form, setForm] = React.useState({
    name: employee?.name || "",
    email: employee?.email || "",
    department: employee?.department || ""
  });

  const [error, setError] = React.useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setForm({
      ...form,
      [name]: value
    });
  }

  function handleFocus(event) {
    console.log(event.target.name + " focused");
  }

  function handleBlur(event) {
    console.log(event.target.name + " lost focus");
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.department) {
      setError("Please fill all fields");
      return;
    }

    onSave(form);
  }

  return (
    <div>

      <h2>{employee ? "Edit Employee" : "Add Employee"}</h2>

      <form onSubmit={handleSubmit}>

        <input
          name="name"
          placeholder="Employee Name"
          value={form.name}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
        />

        <br /><br />

        <input
          name="email"
          type="email"
          placeholder="Employee Email"
          value={form.email}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
        />

        <br /><br />

        <select
          name="department"
          value={form.department}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
        >
          <option value="">Select Department</option>
          <option value="IT">IT</option>
          <option value="HR">HR</option>
          <option value="Finance">Finance</option>
          <option value="Sales">Sales</option>
        </select>

        <br /><br />

        {error && <p style={{ color: "red" }}>{error}</p>}

        <button type="submit">
          Save Employee
        </button>

        <button type="button" onClick={onClose}>
          Cancel
        </button>

      </form>

    </div>
  );
}

export default EmployeeForm;