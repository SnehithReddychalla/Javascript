import useForm from "./useForm";

function EmployeeForm() {
  const { formData, handleChange, resetForm } = useForm();

  return (
    <>
      <h2>Employee Registration</h2>

      <input
        name="name"
        placeholder="Enter Employee Name"
        value={formData.name}
        onChange={handleChange}
      />

      <br /><br />

      <input
        name="email"
        placeholder="Enter Email"
        value={formData.email}
        onChange={handleChange}
      />

      <br /><br />

      <button onClick={() => alert(formData.name)}>
        Submit
      </button>

      <button onClick={resetForm}>Reset</button>
    </>
  );
}

export default EmployeeForm;