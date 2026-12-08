import useForm from "./useForm";

function StudentForm() {
  const { formData, handleChange, resetForm } = useForm();

  return (
    <>
      <h2>Student Registration</h2>

      <input
        name="name"
        placeholder="Enter Student Name"
        value={formData.name}
        onChange={handleChange}
      />

      <br /><br />

      <input
        name="email"
        placeholder="Enter Student Email"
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

export default StudentForm;