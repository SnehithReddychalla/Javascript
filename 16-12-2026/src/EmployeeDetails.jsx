function EmployeeDetails() {
  const employeeName = "Rahul";
  const employeeRole = "Frontend Developer";
  const salary = 35000;

  return (
    <div>
      <h1>Employee Details</h1>

      <h2>{employeeName}</h2>

      <p>Role: {employeeRole}</p>

      <p>Salary: ₹{salary}</p>
    </div>
  );
}

export default EmployeeDetails;