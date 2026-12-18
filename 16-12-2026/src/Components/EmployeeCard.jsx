function EmployeeCard(props) {
  return (
    <div>
      <h2>{props.name}</h2>
      <p>Role: {props.role}</p>
      <p>Salary: ₹{props.salary}</p>
    </div>
  );
}

export default EmployeeCard;