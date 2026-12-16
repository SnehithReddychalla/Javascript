function EmployeeCard({ name, role, salary }) {
  return (
    <div>
      <h3>{name}</h3>
      <p>Role: {role}</p>
      <p>Salary: ₹{salary}</p>
      <hr />
    </div>
  );
}

export default EmployeeCard;